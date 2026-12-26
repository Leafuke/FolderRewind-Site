---
sidebar_position: 2
title: "MineBackup-Mod 游戏内备份与还原"
description: "用聊天指令备份当前世界，选择项目和还原点，设置定时提醒，切换分支或上传备份，并配置模组专用服务器还原后的重启脚本。"
reviewed_baseline: "1.11.5-api3.28"
---

# MineBackup-Mod 游戏内备份与还原

MineBackup-Mod 让你直接在 Minecraft Java 版的聊天框里保存进度和回档。游戏会在备份前保存世界，房主电脑或专用服务器上的备份软件会把文件写到你选择的位置。

<span id="它和其他组件如何分工" />
<span id="支持范围" />
<span id="安装前置" />

## 安装到托管世界的实例

FolderRewind 1.11.5 的 Java 联动需要 **MineBackup-Mod 4.0.2 或更新版**。优先在 [Modrinth](https://modrinth.com/mod/minebackup/versions) 按加载器和游戏版本筛选 4.1.0。下表每个区间对应一份独立的 JAR。

| 加载器 | 4.1.0 的 Minecraft 版本 |
| --- | --- |
| Fabric | 1.21–1.21.1、1.21.2–1.21.4、1.21.5–1.21.8、1.21.11、26.1–26.1.2、26.2、26.3、26.4.x |
| NeoForge | 1.21–1.21.1、1.21.2–1.21.4、1.21.5–1.21.8、26.1–26.1.2 |
| Forge | 1.20–1.20.1 |

例如，Fabric 1.21.4 选 `minebackup-fabric-1.21.2-1.21.4-4.1.0.jar` 和对应的 Fabric API。**Forge 1.20.2–1.20.4** 已停止维护，请保留 [GitHub 历史版 4.0.2](https://github.com/Leafuke/MineBackup-Mod/releases/tag/v4.0.2) 的 Forge 构建（[声明的版本区间](https://github.com/Leafuke/MineBackup-Mod/blob/v4.0.2/Forge/Forge-1.20/gradle.properties)），先在测试世界验证。不要为安装新版模组降级世界。

1. Windows 用户先在 FolderRewind 中使用「Minecraft 入门预设」，再为正在玩的世界创建项目。想在聊天中按日期回档，请选「版本备份」。文件夹副本项目会更新保存的副本。也可以使用第一代 MineBackup，在首次设置向导中选择存档并安装 KnotLink。让备份软件在托管世界的机器上保持运行。[FolderRewind 快速开始](./quick-start.md) · [一代游戏绑定指南](../minebackup-v1/knotlink-integration.md) · [下载 MineBackup](https://github.com/Leafuke/MineBackup/releases)
2. 下载对应的模组 JAR。单机或开放局域网时，把它放进房主游戏实例的 `mods` 目录。专用服使用服务端的 `mods` 目录。Fabric 同时安装匹配的 Fabric API。Spigot 或 Paper 使用 MineBackupPlugin。[模组下载](https://modrinth.com/mod/minebackup/versions) · [Spigot/Paper 指南](./minebackup-plugin.md)
3. 进入世界后执行 `/mb status`。查看项目名和来源目录，确认它们对应你刚打开的存档。有浏览权限的访客也能用原版客户端查看聊天备份列表。在访客客户端安装模组后，可以打开设置、查看带日期和备注的指令补全，并在房主还原后自动重连 LAN。

升级前先结束待处理的还原和重进，关闭实例，保留配置并移走旧 JAR。每个实例只放一份匹配的模组。同一个世界只交给一套备份软件。若 `status` 匹配了错误的世界，先退出世界，核对两端路径后再绑定。

<span id="游戏内命令" />
<span id="热备份流程" />

## 备份当前世界并选定项目

例如，出发去末地前输入 `/mb backup 准备打末影龙`。从模组 4.0.1 起，未固定项目时会跳过已确认离线的实例。只有一个在线项目匹配当前世界时，备份会直接开始。有多个项目时，聊天会列出软件、项目和备份范围。点击想用的项目，模组就会带上原备注继续备份。聊天选项有效两分钟。如果提示权限不足，请房主或管理员选定项目后再执行备份。

版本备份成功后，运行 `/mb list backups`，按日期和备注找记录。把鼠标移到条目上可以看到归档名称。若文件没有变化，就沿用上次的还原点。文件夹副本则在桌面端选择[打开副本](./hot-backup.md)检查。

本次选择对当前世界会话中的所有玩家有效。希望下次开服也使用同一项目时，执行 `/mb status`，用列表给出的候选键执行 `/mb status fix <候选键>`。要临时改选，用 `/mb status select <候选键>`。如果固定项目离线，可以启动对应的备份软件，或用 `/mb status ask` 解除固定并重新匹配。定时备份遇到多个匹配项目时会等到下个计划时间，服主可以提前固定项目。[完整指令速查](https://github.com/Leafuke/MineBackup-Mod/blob/v4.0.2/README-zh.md#指令参考)

### 核对任务结果

用 `/mb status` 检查连接和绑定，云任务用聊天中的「查询任务」或 `/mb cloud status <后端域> <任务编号>`。若已切换项目，请保留原任务编号，在原备份软件中核对。还原结果未知时保持世界关闭，切勿重复提交。

<span id="热还原流程" />

## 从聊天列表还原世界 {/* #restore-world */}

1. 先用测试存档试一次。完成备份后在世界里放一个方块，再执行 `/mb list backups`。找到放方块之前的记录，点击该行的「还原」。专用服首次还原前，请先配置下文的启动脚本。
2. 默认有 10 秒倒计时。选错了就输入 `/mb stop` 取消，想立即开始可用 `/mb confirm`。提交后，模组保存并关闭世界，让备份软件恢复选中的版本。
3. 单机或 LAN 房主会在备份软件允许重开世界后重新进入。回到刚才的位置，检查方块是否已恢复到备份时的状态。专用服玩家请等服务器重新启动后再加入。

## 设置自动备份或提醒

输入 `/mb auto start 30 backup`，当前世界就会每 30 分钟自动备份。想自己决定动手的时机，可以用 `/mb auto start 30 remind`。到点后，在线玩家会看到提醒，有备份权限的玩家可以点击「立即备份」。用 `/mb auto status` 查看下次执行时间，用 `/mb auto stop` 停止计划。计划保存在存档目录外，回档后继续生效。

装有模组的客户端可以用 `/mbconfig` 打开设置。房主在「常规 → 当前世界自动化」调整计划，在「常规 → 联动状态」查看或改选项目。服主可在 `config/minebackup.properties` 中设置 `automation.joinStatusNotification.mode`。默认的 `ALWAYS` 会在玩家加入时显示计划状态。选择 `ENABLED_ONLY` 可只在启用备份或提醒时显示，`NEVER` 可关闭入服通知。手动修改文件后请重开世界或重启服务器。

单机和 LAN 房主可以直接使用管理指令。专服默认需要 OP 等级 2。Fabric 1.21.11、Fabric 26.x 及 NeoForge 26.1 也支持按指令权限节点授权。改选项目同时需要浏览和目标还原权限，上传和拉取云历史可以分别授权。玩家可用 `/mb help` 查看自己的可用指令。

## 通过备份备注找回进度

例如，准备改建村庄时，先运行 `/mb backup 改建村庄前`，等游戏报告备份完成。在 `/mb list backups` 打开的当前分支列表中核对备注和时间。支持命令补全的客户端也可以在输入 `/mb restore` 或 `/mb cloud upload` 时按备注筛选。确定要还原时，请先读确认消息，核对将被替换的世界，再确认还原。

## 浏览分支与使用云备份

在支持分支的 FolderRewind 版本项目中，`/mb list backups` 默认显示活动分支。想查看另一个分支的进度时，可以在列表里切换浏览范围，其他玩家看到的列表不受影响。如果点击那个分支的一条记录进行还原，确认框会指出要覆盖的世界和将保留的活动分支。

要继续在另一个分支上玩，先执行 `/mb checkout` 查看分支，再用 `/mb checkout <分支名>` 预览。核对分支名、目标版本和未备份改动的安全快照提示，再点击确认。世界会保存、关闭并按所选分支重开。

先在备份软件中配置云存储。用 `/mb cloud upload` 选择要上传的版本。要查看其他设备已发布的历史，执行 `/mb cloud sync-history`。点击聊天中的「查询任务」可查看同步进度和结果，悬停可查看完整查询命令，服务端控制台会直接显示这条命令。

用 4.1.0 连接 FolderRewind 1.11.5 并启用[还原前自动下载](../cloud-recovery.md)后，可以从 `/mb list backups` 或 `/mb restore` 补全中选择可下载的版本。桌面端先下载并校验依赖，准备完成后才请求保存和退出。若版本不可选，请先在桌面端下载并核实完整性。

<span id="专用服务端-sidecar-还原" />

## 配置专用服还原后的重启 {/* #server-restore */}

在服务端打开 `config/minebackup.properties`，填写平时启动这个服务器所用的脚本。例如，Windows 服务器的启动脚本位于工作目录下的 `run.bat`，可以这样设置：

```properties
dedicatedRestore.mode=SIDECAR
dedicatedRestore.restartScript=run.bat
```

Linux 或 macOS 可以填写 `run.sh`。也可以指定绝对路径。留空时，工作目录中须恰有一个可识别的脚本。Windows 会查找 `start.bat`、`start.cmd`、`run.bat`、`run.cmd`，Linux 和 macOS 会查找 `start.sh`、`run.sh`。重启服务器使配置生效，并关闭托管面板的「进程退出即重启」，以免服务器在备份软件写入世界时抢先启动。

使用 `/mb restore` 还原当前世界时，模组会检查脚本并保存世界。内置的辅助进程 Sidecar 确认可以接手后，模组才会停服。Sidecar 等待原进程退出并连续三次确认文件已释放。备份软件确认磁盘结果并允许重开后，Sidecar 最多启动一次脚本。专服切换分支也使用这个脚本。

<span id="常见边界" />

如果看到 `UNCERTAIN`，请保持服务器离线，在备份软件里按原任务编号检查还原或回滚结果，确认世界可以打开后再启动。看到 `RESTART_STARTED` 时，脚本已经启动，玩家可以在新服务端日志显示启动完成后加入。[排查连接与还原问题](./troubleshooting.md)

## 开发版预览 · MineBackup-Mod 4.2.0 {/* #preview-420 */}

以下是开发中的指令，前面的 4.1.0 和 4.0.2 安装步骤无需使用它们。正式版用户可从备份软件的历史中管理重要版本。

### 保护重要备份（4.2.0 起）

升级整合包前，用 `/mb backup-important 升级前` 创建受保护的备份。也可以在 `/mb list backups` 里找到已有版本，点击「保护」。命令行可用 `/mb protect <备份>` 或 `/mb unprotect <备份>`。解除保护需要再次确认，之后该版本可能被自动清理。保护标记无法证明归档完整。文件夹副本项目没有可保护的历史版本。

普通备份权限不包含保护管理。使用原生权限节点时，创建受保护备份需要 `backup` 和 `protect`，在列表中修改保护需要 `browse` 和 `protect`。房主和管理员沿用原有规则。

开发版还可用 `/mb task <后端域> <任务编号>` 查询当前绑定项目和来源中有权查看的任务。

开发版倒计时在开始和剩余 5、3、2、1 秒时提醒。旧消息中的按钮只控制原任务。

## 相关文档

[热备份](./hot-backup.md) · [热还原与玩家保留](./hot-restore.md) · [Death Rewind 死亡回溯](./death-rewind.md) · [Just Enough Accidents 险兆备份](./just-enough-accidents.md)
