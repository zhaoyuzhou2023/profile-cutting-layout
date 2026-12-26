# 型材下料排料工具

一个完全离线运行的 Windows 桌面小工具：把铝型材的下料需求自动排到整根原料上，尽量减少浪费，同时生成切割清单、DXF 图纸和报价单。

由「省事儿工作室」整理发布，MIT 协议开源，免费使用。

## 功能

- **一维套裁优化**：降序最佳适配 + 整根消除 + 随机重启取最优方案，按规格分开排料
- **计入锯缝**：可设置锯缝宽度，支持「每段计 1 刀」或「每根首件不计刀」两种计刀方式
- **余料库**：排料后自动把较长余料入库，下次需求优先复用余料，数据保存在本机
- **可视化**：排料汇总、彩色排料示意图、切割清单
- **导出**：切割清单 CSV、DXF 图纸（合并 / 按规格 / 分根 ZIP）、打印或导出 PDF、报价单 CSV
- **自动报价**：按净料长 × 单价 × 分档损耗率计算物料费，叠加加工费、人工费、管理费、利润和税率
- **批量录入**：支持 Excel 导入，也可载入示例或参考案例
- **完全离线**：不联网、不上传数据，Excel 解析组件已内嵌

## 下载与运行

支持 Windows 10 / 11 64 位，无需 .NET、无需安装运行库。三个版本任选其一，**点下面的链接即可下载**（国内网络建议点「国内镜像」，直连 GitHub 可用的网络点「官方直链」）：

| 版本 | 下载 | 说明 |
| --- | --- | --- |
| 安装版 | [国内镜像](https://gh-proxy.com/https://github.com/zhaoyuzhou2023/profile-cutting-layout/releases/download/v1.0.0/_Win11_1.0.0_setup.exe) · [官方直链](https://github.com/zhaoyuzhou2023/profile-cutting-layout/releases/download/v1.0.0/_Win11_1.0.0_setup.exe) | 带安装向导，可选安装目录，自动生成桌面和开始菜单快捷方式，可在「设置 → 应用」中卸载 |
| 便携版 | [国内镜像](https://gh-proxy.com/https://github.com/zhaoyuzhou2023/profile-cutting-layout/releases/download/v1.0.0/_Win11_1.0.0_.exe) · [官方直链](https://github.com/zhaoyuzhou2023/profile-cutting-layout/releases/download/v1.0.0/_Win11_1.0.0_.exe) | 单文件，双击直接运行，不写注册表、不留安装痕迹（每次启动自动解压到临时目录，首次稍慢几秒） |
| 绿色版 | [国内镜像](https://gh-proxy.com/https://github.com/zhaoyuzhou2023/profile-cutting-layout/releases/download/v1.0.0/_Win11_1.0.0_.zip) · [官方直链](https://github.com/zhaoyuzhou2023/profile-cutting-layout/releases/download/v1.0.0/_Win11_1.0.0_.zip) | 解压出文件夹，运行里面的 `ProfileCutPlanner.exe`，启动最快 |

也可以直接到 [Releases 页面](https://github.com/zhaoyuzhou2023/profile-cutting-layout/releases) 下载。注：上传时文件名里的中文被 GitHub 接口去掉了，下载保存的名字可能是 `_Win11_1.0.0_setup.exe` 这类短名，文件内容完全一样，可自行改名后使用。

三个版本共用同一份本机数据，余料库内容不会因换版本而丢失。

首次运行若出现 Windows SmartScreen 提示，点「更多信息 → 仍要运行」即可（程序未做代码签名）。

## 快速上手

1. **参数设置**：填原料整根长度（如 6000 mm）、锯缝宽度、计刀方式、余料复用下限。
2. **下料需求**：逐行填写「型材规格 / 单件长度（mm）/ 数量（根）」，或点「导入 Excel 文件」。
   - Excel 第一张工作表，需含【规格 / 长度 / 数量】三列（列名含「规格、长度、数量」等关键字即可自动识别表头；无表头时按前三列读取）
   - 相同规格和长度会自动合并数量，无效行跳过
3. **报价参数**：填写各规格单价（元/m）、连接件/攻丝孔/螺栓单价与每件用量、人工、管理费、利润、税率、余料损耗分档。参数可随时改，改完重新排料即按新口径计算。
4. 点「开始排料」，结果区依次给出：排料汇总 → 排料示意图 → 切割清单 → 报价汇总。

## 导出文件

点导出按钮时会弹出系统保存对话框，默认位置是「下载」文件夹，可自行改名和选目录：

- **导出 CSV 清单**：切割清单，Excel 可直接打开（带 UTF-8 BOM）
- **导出 DXF 图纸**：可选合并为一个 DXF、每规格一个文件、或每根料一个文件打包成 ZIP
- **打印 / 导出 PDF**：调用系统打印对话框，选「Microsoft Print to PDF」即可存成 PDF
- **导出报价单**：报价明细 CSV

## 报价口径

- 物料费 = 净料长 × 对应规格单价 × (1 + 损耗率)；可回收余料本身不计入客户成本
- 损耗率分两档：余料 ≥ 300 mm 与 < 300 mm 分别设置
- 加工费 = 连接件 + 攻丝孔 + 螺栓（按单价 × 每件用量）
- 在物料费与加工费、人工费基础上叠加管理费、利润率，最后计税

## 余料库

每次排料后，长度 ≥ 300 mm 的余料自动入库；下次导入新需求时按规格匹配、长度从大到小优先用余料填充，没用上整根料的再进入正常排料流程。库存、累计消耗、二次利用率、本轮消耗与新增都有统计，可导出 CSV 或清空。数据保存在本机应用数据中，关闭程序不丢。

## 从源码构建

需要 Node.js 22 及 npm：

```bash
npm install
npm run start     # 本地运行
npm run dist      # 生成三种发布包到 dist/
```

国内网络可设置镜像加速：

```bash
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
ELECTRON_BUILDER_BINARIES_MIRROR=https://registry.npmmirror.com/-/binary/electron-builder-binaries/
npm install --registry=https://registry.npmmirror.com
```

已知构建注意点：建议在纯英文路径下构建（例如 `C:\Users\Public\xxx`）。若项目位于含中文或被沙箱钩子监控的目录，rcedit 写入 exe 版本信息与图标时可能报 `Unable to commit changes`；换到纯英文路径，或删除 `dist/win-unpacked` 下已有的 exe 后重新执行 `npm run dist` 即可。

### 目录结构

```
main.js              Electron 主进程（窗口、下载、导航限制）
preload.js           预加载脚本
app/index.html       工具全部界面与算法（单文件）
app/vendor/          内嵌的 SheetJS，供离线 Excel 导入
assets/              应用图标
package.json         依赖与 electron-builder 打包配置
LICENSE              MIT 协议
```

## 常见问题

- **双击没反应 / 一闪而过**：若从某些开发终端启动，环境里存在 `ELECTRON_RUN_AS_NODE=1` 会让 Electron 以 Node 模式静默退出；直接双击或从资源管理器启动即可。
- **便携版启动慢**：单文件需要自解压，通常几秒，绿色版 ZIP 无此开销。
- **Excel 导入报错**：确认表格至少有三列有效数据，且长度为大于 0 的数字、数量为整数。
- **数据在哪**：本机应用数据目录，卸载安装版时默认保留（不会连余料库一起删掉）。

## 许可证

MIT License，Copyright (c) 2026 省事儿工作室。详见 `LICENSE`。
