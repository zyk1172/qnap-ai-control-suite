export const toolTitles = Object.freeze({
  nas_health: "检查连接",
  nas_status_snapshot: "查看 NAS 状态",
  nas_capabilities: "查看可用功能",
  nas_discovery: "检测 NAS 环境",
  nas_qnap_probe: "导出 NAS 探测结果",
  nas_system_info: "查看系统信息",
  nas_system_resources: "查看资源用量",
  nas_system_sockets: "查看网络连接",
  nas_system_ntp: "查看时间服务器",
  nas_process_list: "查看进程",
  nas_process_action: "向进程发送信号",
  nas_service_list: "查看系统服务",
  nas_service_action: "管理系统服务",
  nas_system_thermal: "查看硬件温度",
  nas_power: "管理 NAS 电源",
  nas_exec: "执行命令",
  nas_shell: "执行 Shell 脚本",
  nas_audit_tail: "读取审计日志",
  nas_system_overview: "查看系统信息",
  nas_processes: "查看进程",
  nas_command_run: "执行命令",
  nas_file_list: "列出目录内容",
  nas_file_stat: "查看文件属性",
  nas_file_read: "读取文件字节",
  nas_file_read_text: "读文本文件",
  nas_file_read_lines: "按行读文件",
  nas_file_grep: "搜索文件内容",
  nas_file_write: "写入文本文件",
  nas_file_write_binary: "写入二进制文件",
  nas_file_append: "追加文件内容",
  nas_file_manage: "管理文件",
  nas_file_tree: "复制或同步目录",
  nas_file_search: "搜索文件名",
  nas_file_tail: "读取文件末尾",
  nas_file_du: "统计目录大小",
  nas_file_checksum: "计算文件校验值",
  nas_docker_info: "查看 Docker 信息",
  nas_docker_containers: "查看容器",
  nas_docker_images: "查看镜像",
  nas_docker_health: "检查容器健康",
  nas_docker_compose_projects: "查看 Compose 项目",
  nas_docker_command: "执行 Docker 命令",
  nas_docker_inspect: "查看容器或镜像详情",
  nas_docker_logs: "读取容器日志",
  nas_docker_action: "管理容器",
  nas_docker_run: "创建并启动容器",
  nas_docker_create: "创建容器",
  nas_docker_remove: "删除容器",
  nas_docker_exec: "在容器中执行命令",
  nas_docker_pull: "拉取镜像",
  nas_docker_image_remove: "删除镜像",
  nas_docker_network: "管理 Docker 网络",
  nas_docker_volume: "管理 Docker 卷",
  nas_docker_compose: "执行 Compose 命令",
  nas_docker_stats: "查看容器用量",
  nas_docker_reconstruct: "生成容器重建配置",
  nas_job_start: "提交任务",
  nas_job_list: "查看任务列表",
  nas_job_get: "查看任务状态",
  nas_job_logs: "读取任务日志",
  nas_job_cancel: "取消任务",
  nas_qpkg_list: "查看 QPKG 应用",
  nas_qpkg_manage: "管理 QPKG 应用",
  nas_qpkg_action: "管理 QPKG 应用",
  nas_storage_overview: "查看存储状态",
  nas_disks: "查看硬盘",
  nas_disk_io: "查看磁盘读写",
  nas_disk_smart: "查看 SMART 信息",
  nas_disk_smart_test: "提交 SMART 自检",
  nas_raid: "查看 RAID 状态",
  nas_raid_manage: "管理 RAID 检查",
  nas_storage_pool: "查看 ZFS 存储池",
  nas_volume: "查看挂载卷",
  nas_snapshots: "查看快照",
  nas_snapshot_backend: "查看快照支持",
  nas_snapshot_manage: "管理快照",
  nas_network_info: "查看网络状态",
  nas_network_interfaces: "查看网口",
  nas_network_routes: "查看路由",
  nas_network_ipv6_routes: "查看 IPv6 路由",
  nas_network_ipv6_neighbors: "查看 IPv6 邻居",
  nas_network_dns: "查看 DNS 设置",
  nas_network_manage: "修改网络设置",
  nas_virtual_switches: "查看虚拟交换网络",
  nas_users: "查看用户",
  nas_user_manage: "管理用户",
  nas_groups: "查看用户组",
  nas_group_manage: "管理用户组",
  nas_share_list: "查看共享文件夹",
  nas_smb_status: "查看 SMB 状态",
  nas_share_manage: "管理共享文件夹",
  nas_nfs_exports: "查看 NFS 共享",
  nas_acl_get: "查看访问控制列表",
  nas_acl_set: "修改访问控制列表",
  nas_log_sources: "查看日志来源",
  nas_log_tail: "读取 NAS 日志",
  nas_qnap_ecosystem: "查看 QNAP 功能",
  nas_vm_action: "管理虚拟机",
  nas_hbs_action: "管理备份任务",
  nas_iscsi_action: "管理 iSCSI",
  nas_certificate_inspect: "查看证书信息",
  nas_certificate_action: "管理证书",
  nas_virtual_switch_action: "管理虚拟交换机",
  nas_system_config_action: "管理系统设置",
  nas_firmware_action: "管理固件",
  nas_notification_action: "管理通知",
  nas_storage_manager_action: "管理 QTS 存储",
  nas_ups: "查看 UPS 状态",
  nas_vm_list: "查看虚拟机列表",
  nas_vm_info: "查看虚拟机详情",
  nas_vm_manage: "管理虚拟机",
  nas_hbs_jobs: "查看备份任务",
  nas_hbs_job_info: "查看备份进度",
  nas_hbs_job_manage: "管理备份任务",
  nas_hbs_logs: "读取备份日志",
  nas_storage_manager_inventory: "查看存储池和卷",
  nas_virtual_switch_manage: "管理虚拟交换机",
  nas_system_settings_manage: "修改系统设置",
  nas_firmware_manage: "管理固件",
  nas_notification_manage: "管理通知"
});

const lifecycle = { start: "启动", stop: "停止", restart: "重启", enable: "启用", disable: "停用" };
const qpkgActions = {
  ...withObject(lifecycle, " QPKG"),
  add: "添加 QPKG", remove: "卸载 QPKG", status: "查看 QPKG 状态",
  download: "下载 QPKG", cancel: "取消 QPKG 下载",
  install_file: "从文件安装 QPKG", install_url: "从网址安装 QPKG",
  update_all: "更新全部 QPKG", clean: "清理 QPKG"
};
const vmActions = {
  start: "启动虚拟机", stop: "停止虚拟机", restart: "重启虚拟机", force_stop: "强制停止虚拟机",
  snapshot: "创建虚拟机快照", clone: "克隆虚拟机", list: "列出虚拟机", info: "查看虚拟机"
};
const backupActions = { run: "运行备份任务", stop: "停止备份任务", job_list: "列出备份任务", job_status: "查看备份状态", logs: "读取备份日志" };
const firmwareActions = { info: "查看固件", check: "检查固件更新", download: "下载固件", install: "安装固件" };
const switchActions = { list: "列出", info: "查看", create: "创建", delete: "删除", configure: "配置", vlan: "设置 VLAN", bond: "设置链路聚合", bridge: "设置网桥" };
const settingsActions = { info: "查看系统设置", hostname: "设置主机名", timezone: "设置时区", ntp: "设置时间服务器", service: "配置系统服务" };
const notificationActions = { list: "列出通知", history: "查看通知历史", test: "测试通知", configure: "配置通知" };
const subcommandLabels = {
  ...lifecycle, rm: "删除", rmi: "删除镜像", prune: "清理", ls: "列出", inspect: "查看",
  pull: "拉取镜像", run: "创建并启动", create: "创建", exec: "执行命令",
  logs: "读取日志", stats: "查看用量", ps: "查看容器", images: "查看镜像",
  up: "启动", down: "停止并清除资源", build: "构建镜像",
  kill: "强制停止", pause: "暂停", unpause: "恢复"
};
const actionLabels = {
  nas_power: { reboot: "重启 NAS", shutdown: "关闭 NAS" },
  nas_process_action: { TERM: "终止进程", KILL: "强制结束进程", HUP: "向进程发送 HUP", INT: "中断进程", STOP: "暂停进程", CONT: "恢复进程" },
  nas_service_action: withObject({ ...lifecycle, reload: "重载" }, "系统服务"),
  nas_qpkg_manage: qpkgActions,
  nas_qpkg_action: qpkgActions,
  nas_file_manage: {
    mkdir: "创建目录", touch: "创建文件或更新文件时间", copy: "复制路径", move: "移动路径",
    rename: "重命名路径", delete: "删除路径", chmod: "修改文件权限", chown: "修改文件属主",
    truncate: "截断文件", symlink: "创建符号链接", hardlink: "创建硬链接", archive: "打包归档", extract: "解包归档"
  },
  nas_file_tree: { copy_tree: "复制目录", sync_tree: "同步目录" },
  nas_raid_manage: { scrub_start: "启动 RAID 检查", scrub_stop: "停止 RAID 检查" },
  nas_snapshot_manage: { create: "创建快照", delete: "删除快照", clone: "克隆快照", restore: "从快照恢复" },
  nas_network_manage: { set_mtu: "设置 MTU", set_state: "切换网口状态", address_add: "添加地址", address_delete: "删除地址", route_add: "添加路由", route_delete: "删除路由" },
  nas_user_manage: { create: "创建用户", update: "修改用户", delete: "删除用户", password: "修改密码", enable: "启用用户", disable: "停用用户" },
  nas_group_manage: { create: "创建用户组", update: "修改用户组", delete: "删除用户组", member_add: "添加组成员", member_remove: "移除组成员" },
  nas_share_manage: { create: "创建共享", delete: "删除共享", rename: "重命名共享", set_path: "修改共享路径", quota: "设置共享配额", hidden: "设置共享可见性", recycle_bin: "设置共享回收站", nfs_export: "配置 NFS 共享" },
  nas_vm_action: vmActions,
  nas_vm_manage: vmActions,
  nas_hbs_action: backupActions,
  nas_hbs_job_manage: backupActions,
  nas_virtual_switch_action: withObject(switchActions, "虚拟交换机"),
  nas_virtual_switch_manage: withObject(switchActions, "虚拟交换机"),
  nas_system_config_action: settingsActions,
  nas_system_settings_manage: settingsActions,
  nas_firmware_action: firmwareActions,
  nas_firmware_manage: firmwareActions,
  nas_notification_action: notificationActions,
  nas_notification_manage: notificationActions,
  nas_certificate_action: { list: "列出证书", current: "查看当前证书", expiry: "查看证书有效期", issuer: "查看证书颁发者", subject: "查看证书主体", san: "查看证书备用名称", import: "导入证书", replace: "替换证书" },
  nas_iscsi_action: { targets: "查看 iSCSI 目标", luns: "查看 LUN", mapping: "查看 LUN 映射", status: "查看 iSCSI 状态", snapshots: "查看 iSCSI 快照", online: "上线 iSCSI 目标", offline: "下线 iSCSI 目标", expand: "扩展 LUN", clone: "克隆 LUN" },
  nas_storage_manager_action: { pools: "查看存储池", volumes: "查看存储卷", snapshots: "查看存储快照", create: "创建存储资源", delete: "删除存储资源", expand: "扩容存储", restore: "恢复存储", schedule: "设置存储计划" },
  nas_docker_action: {
    ...withObject(lifecycle, "容器"), rm: "删除容器", prune: "清理容器", ls: "列出容器",
    inspect: "查看容器详情", logs: "读取容器日志", stats: "查看容器用量",
    kill: "强制停止容器", pause: "暂停容器", unpause: "恢复容器", rename: "重命名容器", update: "更新容器配置"
  },
  nas_docker_network: { create: "创建 Docker 网络", rm: "删除 Docker 网络", ls: "列出 Docker 网络", inspect: "查看 Docker 网络", prune: "清理 Docker 网络", connect: "连接 Docker 网络", disconnect: "断开 Docker 网络" },
  nas_docker_volume: { create: "创建 Docker 卷", rm: "删除 Docker 卷", ls: "列出 Docker 卷", inspect: "查看 Docker 卷", prune: "清理 Docker 卷" },
  nas_docker_compose: withObject(subcommandLabels, "（Compose）"),
  nas_docker_command: withObject(subcommandLabels, "（Docker）")
};

const dockerGroups = {
  container: "nas_docker_action", compose: "nas_docker_compose", network: "nas_docker_network", volume: "nas_docker_volume"
};

function withObject(actions, object) {
  return Object.fromEntries(Object.entries(actions).map(([action, verb]) => [action, verb + object]));
}

export function operationLabel(name, args = {}) {
  // Only use known labels here. Free-form arguments may contain credentials.
  let key = args.action;
  let actionTool = name;
  switch (name) {
    case "nas_process_action": key = args.signal; break;
    case "nas_docker_command":
      if (Object.hasOwn(dockerGroups, args.subcommand)) {
        actionTool = dockerGroups[args.subcommand];
        key = args.args?.[0];
      } else {
        key = args.subcommand;
      }
      break;
    case "nas_docker_action": key = args.action && args.name ? args.action : args.args?.[0]; break;
    case "nas_docker_network":
    case "nas_docker_volume":
    case "nas_docker_compose": key = args.args?.[0]; break;
  }
  const actions = actionLabels[actionTool];
  let label = actions && typeof key === "string" && Object.hasOwn(actions, key) ? actions[key] : toolTitles[actionTool] || name;
  if (name === "nas_file_manage" && key === "delete" && args.recursive) label = "递归删除路径";
  if (name === "nas_file_tree" && key === "sync_tree" && args.delete_extraneous) label = "同步目录并删除多余文件";
  return args.dry_run || (name === "nas_job_start" && args.command?.dry_run) ? `预演：${label}` : label;
}
