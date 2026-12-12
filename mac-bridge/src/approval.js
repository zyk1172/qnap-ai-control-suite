import { request, retryRequest } from "./client.js";
import { approvalRequestTimeoutMs } from "./config.js";
import { ElicitResultSchema } from "@modelcontextprotocol/sdk/types.js";

export const unsupportedApprovalMessage = "此操作需要确认，当前 MCP 客户端不支持交互审批。";

export class ApprovalFlowError extends Error {
  constructor(code, message, ticket = {}, extra = {}) {
    super(message);
    this.name = "ApprovalFlowError";
    this.code = code;
    this.isApprovalFlowError = true;
    this.details = { ...ticket, ...extra, approval_status: code, message };
  }
}

export function isApprovalRequired(error) {
  return error?.code === "approval_required" && Boolean(error?.details?.approval_id) && Boolean(error?.requestSpec);
}

export async function handleApprovalRequired({ server, error, signal, label, onApproved }) {
  const ticket = normalizeTicket(error.details);
  if (!supportsFormElicitation(server)) {
    throw new ApprovalFlowError("approval_interaction_unavailable", unsupportedApprovalMessage, ticket);
  }

  let decision;
  try {
    decision = await requestUserApproval(server, ticket, signal, label);
  } catch (approvalError) {
    if (approvalError instanceof ApprovalFlowError) throw approvalError;
    throw new ApprovalFlowError("approval_interaction_failed", "未能获得确认，操作未执行。", ticket);
  }

  let decisionResult;
  try {
    decisionResult = await request(
      "POST",
      `/v1/approvals/${encodeURIComponent(ticket.approval_id)}/decision`,
      { decision }
    );
  } catch (decisionError) {
    throw new ApprovalFlowError(
      decisionError?.code || "approval_decision_failed",
      "未能记录审批结果，操作未执行。",
      ticket,
      { upstream_code: decisionError?.code }
    );
  }

  const expectedState = decision === "approve" ? "approved" : "denied";
  if (decisionResult?.state !== expectedState) {
    throw new ApprovalFlowError(
      "approval_decision_unconfirmed",
      "NAS 未确认审批结果，操作未执行。",
      { ...ticket, state: decisionResult?.state },
      { upstream_code: "unexpected_approval_state" }
    );
  }

  if (decision === "deny") {
    throw new ApprovalFlowError("approval_denied", "已拒绝，操作未执行。", { ...ticket, state: "denied" });
  }

  try {
    onApproved?.();
    // This is the only automatic retry in the approval flow. The prepared
    // request preserves the exact method, path, serialized body, request ID,
    // idempotency key, and timeout policy from the initial attempt.
    return await retryRequest(error.requestSpec, ticket.approval_id);
  } catch (retryError) {
    throw new ApprovalFlowError(
      retryError?.code || "approval_retry_failed",
      retryMessage(retryError?.code),
      { ...ticket, state: stateFor(retryError?.code) },
      { upstream_code: retryError?.code }
    );
  }
}

export async function requestUserApproval(server, ticket, signal, label) {
  if (!supportsFormElicitation(server)) {
    throw new ApprovalFlowError("approval_interaction_unavailable", unsupportedApprovalMessage, ticket);
  }
  const timeout = approvalTimeoutForTicket(ticket);
  const params = {
    mode: "form",
    message: approvalMessage(ticket, label),
    // The decision field is optional on purpose. A client such as Hermes may
    // return action=accept with content={}, which means approve once for this
    // simple two-choice approval request.
    requestedSchema: {
      type: "object",
      properties: {
        decision: {
          type: "string",
          title: "审批决定",
          description: "approve 表示允许一次，deny 表示拒绝。",
          enum: ["approve", "deny"]
        }
      }
    }
  };
  const options = { timeout, maxTotalTimeout: timeout, signal };
  const result = isBareFormElicitation(server)
    ? await server.server.request({ method: "elicitation/create", params: { message: params.message, requestedSchema: params.requestedSchema } }, ElicitResultSchema, options)
    : await server.server.elicitInput(params, options);
  return decisionFromResult(result, ticket);
}

export function approvalTimeoutForTicket(ticket, now = Date.now()) {
  const configured = approvalRequestTimeoutMs();
  const expiresAt = Date.parse(ticket?.expires_at || "");
  if (!Number.isFinite(expiresAt)) return configured;
  return Math.max(1, Math.min(configured, expiresAt - now));
}

export function supportsFormElicitation(server) {
  const protocol = server?.server;
  const capabilities = protocol?.getClientCapabilities?.();
  const elicitation = capabilities?.elicitation;
  if (typeof protocol?.elicitInput !== "function" || !elicitation || typeof elicitation !== "object" || Array.isArray(elicitation)) return false;
  // MCP 2025 compatibility: a bare elicitation object means form support.
  if (Object.keys(elicitation).length === 0) return true;
  return elicitation.form !== undefined;
}

function isBareFormElicitation(server) {
  const elicitation = server?.server?.getClientCapabilities?.()?.elicitation;
  return Boolean(elicitation && typeof elicitation === "object" && !Array.isArray(elicitation) && Object.keys(elicitation).length === 0);
}

export function decisionFromResult(result, ticket) {
  const action = result?.action;
  if (action === "decline" || action === "cancel") return "deny";
  if (action !== "accept") {
    throw new ApprovalFlowError("approval_invalid_response", "客户端返回的审批结果无效，操作未执行。", ticket);
  }
  const content = result?.content;
  if (!content || (typeof content === "object" && Object.keys(content).length === 0)) return "approve";
  const explicit = typeof content?.decision === "string" ? content.decision.toLowerCase() : undefined;
  if (explicit === "deny" || explicit === "denied") return "deny";
  if (explicit === "approve" || explicit === "approved") return "approve";
  if (typeof content?.approved === "boolean") return content.approved ? "approve" : "deny";
  // action=accept is itself an explicit user acceptance. This also keeps
  // compatibility with clients that return extra, non-decision content.
  return "approve";
}

function normalizeTicket(value = {}) {
  return {
    approval_id: value.approval_id,
    request_id: value.request_id,
    operation: value.operation,
    risk: value.risk,
    target: value.target,
    summary: value.summary,
    state: value.state,
    created_at: value.created_at,
    expires_at: value.expires_at
  };
}

function approvalMessage(ticket, label) {
  const lines = [
    `确认${label || "执行 NAS 操作"}？`,
    `操作标识：${ticket.operation || "未知"}`,
    `目标：${ticket.target || "未指定"}`,
    `风险：${{ sensitive: "敏感", write: "写入", read: "读取" }[ticket.risk] || "未知"}`
  ];
  if (ticket.summary) lines.push(`摘要：${ticket.summary}`);
  if (ticket.expires_at) lines.push(`有效期至：${ticket.expires_at}`);
  lines.push("允许后仅执行本次请求。");
  return lines.join("\n");
}

function retryMessage(code) {
  switch (code) {
    case "approval_expired": return "审批已过期，请重新发起操作。";
    case "approval_used": return "审批已使用，操作未重试。";
    case "approval_mismatch": return "审批与原请求不符，操作未重试。";
    case "approval_not_approved": return "审批未通过，操作未执行。";
    case "approval_denied": return "已拒绝，操作未执行。";
    default: return "审批后的请求未能完成，请先检查 NAS 状态。";
  }
}

function stateFor(code) {
  if (code === "approval_expired") return "expired";
  if (code === "approval_used") return "used";
  if (code === "approval_denied") return "denied";
  return undefined;
}
