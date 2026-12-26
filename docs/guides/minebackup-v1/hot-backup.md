---
sidebar_position: 12
title: "在游戏中备份和还原"
description: "核对游戏绑定、热键和世界保存状态，在测试世界验证热备份、释放文件、还原和安全重开，并检查未完成的操作。"
reviewed_baseline: "minebackup-1.17.0"
---

# 在游戏中备份和还原

使用 MineBackup 1.17.0、KnotLinkService 和支持 Minecraft 联动 v3 的 MineBackup-Mod。先按[一代版本与绑定设置](./knotlink-integration.md)确认组合，用 `/mb status` 核对世界。这里只演练已绑定的 Java 世界。基岩版或缺少联动组件时，先退出世界或停服，再做[普通还原](./first-restore.md)。

<span id="默认热键" />

<span id="热备份流程" />

## 确认一次热备份 {/* #shortcuts */}

默认桌面热键 `Ctrl + Alt + S` 请求备份活动世界。也可以在模组中运行 `/mb backup 测试`。游戏先保存世界，主程序捕获文件后返回结果。用历史记录里的时间、备注和文件名确认归档；日志若提示降级，应检查世界绑定后重新测试。

<span id="热还原流程" />

<span id="使用前提与限制" />

<span id="第一次演练" />

## 在测试世界演练还原 {/* #restore */}

创建一份带备注的备份，在测试世界放一个方块。用模组的备份列表选回刚才的存档；默认桌面热键 `Ctrl + Alt + Z` 请求还原最近的备份。游戏保存并退出，主程序等待世界释放后还原。收到允许重开的结果后，再进入世界核对方块状态。专用服务器需要配置重启脚本，结果不明时先检查回执和日志，暂停自动重启。

游戏指令和取消倒计时见[从聊天还原](../minecraft/minebackup-mod.md#restore-world)。专服还原前先检查[重启脚本](../minecraft/minebackup-mod.md#server-restore)，关闭管理面板的自动重启。
