[English](README.md)

# 销售包装

该目录包含了Cordis框架及其基础库的源代购副本.它们被复制到本单元库中,而不是依赖于npm,因此该带完全拥有其框架层 (可听取,可补丁,固定).

所有自动包都使用**`@deepseek-ai`范围** (`cordis` → `@deepseek-ai/cordis`, `@cordisjs/plugin-<x>`→ `@deepseek-ai/cordis-plugin-<x>`).表表记录上游版本和源承诺;每个包表带有其Harness发布版本和发布元数据.自动包的引用使用`workspace:~`.因此本地构建解决工作空间包,并允许在同一小版本内更新补丁. 在每一个包目录中保存MIT `LICENSE`文件.

文件包括明示表,本地修改日志和更新**现有售货包的程序. docs/cookbook/adding-a-vendored-package.md  ](../docs/cookbook/adding-a-vendored-package.md) 现在,我们要去.

## 显然

| 目录 | npm名称 | 上游名称 | 版本 | 上游回报 | 承诺 |
|---|---|---|---|---|---|
| `cosmokit/` | `@deepseek-ai/cosmokit` | `cosmokit` | 1.8.1 | https://github.com/shigma/cosmokit | `02e691c5aa7f37f6e0b1cee7ee8f4a21c2e34507` |
| `schemastery/` | `@deepseek-ai/schemastery` | `schemastery` | 3.18.0 | https://github.com/shigma/schemastery (`packages/core`) | `cf0b7e5481d0e31d10cdc30bc45c09366c332f27` |
| `cordis/` | `@deepseek-ai/cordis` | `cordis` | 4.0.0-rc.12 | https://github.com/cordiverse/cordis (`packages/core`) | `01b396240ce47cf2779c40af9bc445bb748fe112` |
| `loader/` | `@deepseek-ai/cordis-plugin-loader` | `@cordisjs/plugin-loader` | 1.0.0-rc.8 | https://github.com/cordiverse/cordis (`packages/loader`) | `0b96d9fd517b998e44e2209560c9e5f0671ce933` |
| `include/` | `@deepseek-ai/cordis-plugin-include` | `@cordisjs/plugin-include` | 1.1.1 | https://github.com/cordiverse/cordis (`packages/include`) | `0b96d9fd517b998e44e2209560c9e5f0671ce933` |
| `group/` | `@deepseek-ai/cordis-plugin-group` | `@cordisjs/plugin-group` | 1.0.0 | https://github.com/cordiverse/cordis (`packages/group`) | `01b396240ce47cf2779c40af9bc445bb748fe112` |
| `timer/` | `@deepseek-ai/cordis-plugin-timer` | `@cordisjs/plugin-timer` | 1.1.4 | https://github.com/cordiverse/cordis (`packages/timer`) | `01b396240ce47cf2779c40af9bc445bb748fe112` |
| `hmr/` | `@deepseek-ai/cordis-plugin-hmr` | `@cordisjs/plugin-hmr` | 1.0.15 | https://github.com/cordiverse/cordis (`packages/hmr`) | `ed8a7755c26a27a72064a21dea036ad1d1d6833c` |
| `logger-console/` | `@deepseek-ai/cordis-plugin-logger-console` | `@cordisjs/plugin-logger-console` | 1.0.0 | https://github.com/cordiverse/cordis (`packages/logger-console`) | `01b396240ce47cf2779c40af9bc445bb748fe112` |

供应包的第三方依赖性保持在npm:`@standard-schema/spec`,`js-yaml` ,`chokidar`,`picomatch`,`@babel/code-frame` ,`supports-color`,`node-addon-require-builtin`.

故意**未**供应 (未经本套件验证使用):`reggol`,`@cordisjs/utils` ,`@cordisjs/element`和`@cordisjs/unyaml` (仅为dev-time YAML进口).

## 地方修改

保持此日志完整必须列出每一个从上游的偏差.每一个输入都有稳定的ID:删除一个输入,当它的偏差不再存在,永远不要重新编号或重复使用ID.下一个新的输入是V29.

- 号 `hmr/src/index.ts` **: 删除了 `./locales/en-US.yml` 现在, `./locales/zh-CN.yml` 进口, `.i18n({...})` 电话 `Config` 计划,以及 `src/locales/` 理由:这些进口需要运行时的YAML加载 ( `@cordisjs/unyaml` ) 我们不是供应商; i18n文本只局部化配置描述.
- **V2 ·所有`package.json`文件**:用于Harness版本的重建,包含范围名称,发布版本,发布元数据,精确的捆绑运行时间和`lib/types/**/*.d.ts` / `.d.ts.map`档案输入,适用的源出口和向`lib/types`指向的声明元数据.销售集中的引用使用`workspace:~`.HMR宣布`esbuild`作为其进口的`BuildFailure`类型的直接开发依赖,Loader要求`node-addon-require-builtin@^0.1.4`与发布的应用运行时间匹配.
- **V3 ·所有`tsconfig.json`文件**:再生以扩大 repo-root `tsconfig.base.json`,发出TypeScript中介文件到`lib/types`并声明项目引用.
- **V4 · 销售类型字体源内部规格**:改变本地相关性  imports/exports 从上游规格形状到明确的 `.ts` 为了重新编写TypeScript,发射JS到  `.js` 虽然声明保持明确,NodeNext-safe  `.ts` 具体说明,包括 `loader/src/config/isolate.ts` 使用 `declare module './entry.ts'` 核心的上游源已经使用了明确的 `.ts` 仅使用类型依赖性 `import type` 或在线 `type` 修改器,使ESM输出不保留已删除的接口.
- **V5 · `schemastery/tsdown.config.ts`和 `logger-console/tsdown.config.ts`**:我们的,不是上游文件 每包的构建形状覆盖 (双 ESM+CJS输出;单独的 node/browser输入) 用于 repo-root tsdown build.它们阅读了`lib/types`下发射的JS,然后在`lib/`中写出运行时间输入.就像再生的 tsconfigs一样,它们不是上游同步表面的一部分.
- **V6 · `cordis/src/fiber.ts`生命周期硬化**:在本地关闭三个重新进入的处置空白.一个效果的所有者名单包装在装机体运行之前注册,因此从内部装机开始的卸载等待装机和每次收集的清洁;同步装机故障将包装删除,并将收集的清洗重新滚动. 随着Cordis内部效果组合加入已经运行的清洁,而重复的公共清除者呼叫保留上游单次射击结果.在所有者是`UNLOADING`期间,效果创建被拒绝 (而`PENDING`和`LOADING`仍然是合法的),防止清洁时间登记逃脱卸载快照. 儿童纤维在`internal/plugin`发布前注册并收到其父母拥有的处置器,在激活之前解决该通知添加的依赖性声明,在等待期间附加的排水效应,并且每个观察员的拆除通知失败,因此一次回调不能使同行挨饿或中断所有权清理.
- **V7 · JSDoc丰富化**:添加 `@param` 现在, `@returns` 标签和合同文档 (处置语义,布否决权,保释条件,错误案例) 在公共插件作者表面上 `Context` (类,静态,  `isolate()` 单独的范围从来没有回到注射视图, `Context` 接口特性 incl.  `[Context.root]` ),模块重出口,共享公用事业助手, `EventsService` 现在 `Fiber` 现在 `ValidationError` 及其的路上援助者. `RegistryService` 现在 `ReflectService` 现在 `Service` 截取的元数据成员 `LoggerService` 他们的 `declare module './context.ts'` 电路上线评论 `reflect.ts` 已出口 `locate()` 文件文件包含: `loader/src/{index,internal,config/entry,config/group,config/isolate,config/tree,config/utils}.ts` 包括入口所有权,树木突变方法,以及 `!!js` 水上流 `EventsService.dispatch()` 省略了"退除"注释:  DSH 编写回调,以独立包含每个观察员失败,而输入的发送方法并没有提供.时刻器保留其本地类和辅助员总结;其 README是本地文档,因为上游包没有任何.Cosmokit和Schemastery将其出口的辅助员,类型和名区添加总结,对其出口者进行记录控制台和配置名区,而HMR则将其构建失败记录器添加到其在 `hmr/src/error.ts` 动机:网站API参考生成器将这些文件和硬错误转载给无证成员. 升级后退出此条目.
- **V9 · `hmr/src/index.ts`模块观测器准备和原生路径**: realpath现有观测库,在报告准备之前分类框架模块和连接听者,并使用可нони和配置拼写来比较配置路径.这在Windows短名路径和文件系统称中保留了 Node模块缓存身份. 主观监视器使用`ignoreInitial: true`,因此启动阅读不会触发另一个更新;精确的配置文件补丁监视由`packages/boot/hmr/src/watch-config.ts`拥有.包含变更听器记录拒绝的`Include.refresh()`而不是不处理拒绝;拒绝报告未保存的运行时间变化,而Include保持其运行树.由 `packages/boot/hmr/tests/watch-config.spec.ts`和`scripts/cordis-vendor-hmr-include.spec.ts`覆盖.
- **V10 · 销售节点兼容的TypScript**: 标记了被删除的进口 `cordis` 现在 `loader` 现在 `include` 现在 `hmr` 其他 `schemastery` 因此,Node的原始TypeScript转换不要求类型作为运行时间出口.Schemastery的源使用ESM默认出口,其包声明 `type: module` 条件出口选择 `.mjs` 进口和 `.cjs` 没有它们,模块接主机的同时进口达到CJS条目,并且可以与ESMCosmokit的要求竞争 ( `ERR_REQUIRE_ESM_RACE_CONDITION` )
- **V11 ·包括补丁和YAML出口**:  `include/src/index.ts` 出口 `applyPatches` 作为 `applyEntryPatches` 现在, `dsh --dump-config` 采用安装器使用的算法编写入口. `parseEntryYaml` 现在 `stringifyEntryYaml` 其他 `entryYamlErrorPosition` 超过 `!!js` 姆语,和 `_read()` 分析 `parseEntryYaml` 所以每一个 DSH 包含方言YAML的读者和编写者使用包含的解析器;  `stringifyEntryYaml` 总是用 `noRefs` 包含的作者保留了上流的选项. `packages/boot/app-boot/tests/config-reload.spec.ts` 现在 `scripts/cordis-entry-commit.spec.ts` 其他 `scripts/cordis-entry-yaml.spec.ts` 现在,我们要去.
- **V14 · 包含持久性结果**:`include/src/index.ts`保留未保存日志更改的错误.`flush()`在未保存的变更期间再次尝试写和拒绝;`stop()`返回相同的结果并总是停止儿童树;后续成功的冲洗清除了以前的错误;未保存的`refresh()`也可以拒绝,而运行时间变更仍然未保存. 专用补丁更改路线到母语包括,所以需要它们的呼叫者必须清理该母语也.构造商忽略上游的`ctx.hmr.watch(this.filename, () => this.refresh())`注册,因为没有HMR提供商暴露`watch()`;两个通过扫描其`filename`的载荷器输入来找到每个包含,并拨打`refresh()`.普通纤维撕裂保持其错误控制.由`scripts/cordis-include-journal.spec.ts`和`packages/host/directory-picker-auto/tests/loader-composition.spec.ts`覆盖.
- **V15 · 配置访问通过核心,载体,包含和HMR**:rc.11核心拥有原料`Fiber.config`,`internal/config(fiber, next)`和`internal/commit`并等待`internal/update(config, next)`. 根纤维候选分辨率仍然可用,没有插件方案.本地`rawConfig` ,`resolveConfig(candidate)` 和`effectiveConfig`接入器保留DSH API消费者. 纤维缓存传递到激活或成功更新的对象保持实例;候选分辨率是纯的,失败或取代的更新不能取代缓存,而挥发性更新保留引用.加载器只解决输入根,并排除Group/Include树载体,因此嵌入式`!!js`表达式等待自己的注射. 包含保留了其树载体标记和公共补丁出口,HMR通过配件传输原始配置.由`scripts/cordis-config-access.spec.ts`,`scripts/cordis-core-lifecycle.spec.ts`和boot/HMR套件覆盖.
- **V16 · `cordis/package.json`发布`src`**:将`src`添加到`files`列表中,加入其他八个自动售出的包.Cordis在其出口中宣布`"./src/*": "./src/*"`,因此没有`src`的球发布出口地图指向缺失文件;发布变更判断也读取`files`决定是否差异达到有效载荷,而只有发布的路径是构建输出的包没有跟踪路径.
- **V17 · `@deepseek-ai`复苏镜**:每一个自动化表 `name`,在自动化集中的每一个内部依赖性输入,以及每一个到达它们的模块规范符都使用了表表 `npm name`列中的范围名称.目录名称,版本号码和依赖范围没有变化,并没有任何上游运行时间识别符被更名为  `Symbol.for('schemastery')`和Schemastery的`vendor:`元数据字段保持上游值. 在同步后再使用`pnpm run rescope-vendor --apply`;表中的两个名称列是对消费者进行重新映射的地图,在 [docs/rescope.md](../docs/rescope.md).
- **V22 · 在`cosmokit`,`schemastery` ,`cordis`和`loader`**中波动的配置:Cosmokit提供不可变的引用和框架所有的提交;`deepEqual`将两个引用视为平等,将严格的比较扩展到数组中,将每个数组插槽与被视为未定义的洞进行比较,保守地处理周期,通过正常化的href比较URL,并严格模式下比较其他不透明的身份对象. Schemastery添加了`.volatile()`,optional/default推理,没有急于惰的方案扩展的放置验证 (一个惰的内部在构建时被验证一次),无甲数据连续节点兼容性,连续的甲数据,参考意识的简化,未支持的挥发性值被报告为`ValidationError`及其路径,以及`.default()`接受原始输入类型`Partial<S>`因为一个挥发性字段使输出类型携带参考. 载体保存路径采用其模式接收器 (`unparse.call`) 调用`simplify`,这是无绑定`this`调用的独立解决方案.Cordis不改变纤维生命周期而出口消费者类型. Loader严格在 `Entry.update`中比较原始选项;对于一个活跃纤维的仅配置变化,它称之为 `equalExceptVolatile`的纯 `config/diff.ts`函数,它将标准方案缩小到Schemastery的`Schema`类型 (`loader`的一个新的仅类型的 `@deepseek-ai/schemastery`依赖性) 并且使用方案元数据不执行配置或验证,反复跳过固定的挥发性路径. 缺失或无效的对象节点使用其声明的默认进行比较,包括没有挥发性后代的节点;方案后台保留原始比较. 输入通过其实际的方案并保留普通的文本和自定义更新生命周期. 对于只变动的变化,`Entry._commitVolatile`采用了正规纤维`entry.fiber.ctx.fiber` (`Entry.fiber`持有注册包装),通过`Fiber.resolveConfig()`重新解析原始配置,比较普通有效值,提交引用,并发出在`loader/src/index.ts`中声明的实例本地`loader/volatile-update`;改变的普通有效值回到普通重置值,并在原始配置保持在下一次激活期间记录一个无效的候选人. Cosmokit提供了参考编译和提交,`simplify`与其方案接收器调用.包 READMEs记录了这些补充;方案测试在`scripts/volatile-config.spec.ts`,载荷器运行时间和实文件测试在 `scripts/loader-volatile-update.spec.ts`中,以及HMR模块套件中的代码替代测试.
- **V23 · `loader/src/config/entry.ts`模块身份**:在插件出口正常化之前保留每个输入的原始进口结果为 `moduleNamespace`. HMR 与 Node 的缓存模块名字空间相匹配,并在成功重新加载后更新它. `EntryTree.import()`保留其现有的参数和返回值; `loader/README.md` 记录添加字段.
- **V24 · `timer/locale/{en,zh}.json`显示元数据**:设置插件库的当地英语和中文标题和描述. `timer/package.json`出口并发布这些本地资源.
- **V25 ·载体生命周期调整**:在组合context/config更新之前,Loader在本地更新依赖性,从而防止对老旧的隔离绑定进行激活;禁入更新等待处置.失败的纤维需要在纠正其输入或依赖性后明确更新.Core保留V6中的硬化效果;rc.11拥有依赖性拆除命令和取代激活处理.
- **V26 · `loader/src/config/tree.ts`交叉树移动**:背口 [cordiverse/cordis#271](https://github.com/cordiverse/cordis/pull/271),并后 `v4.0.0-rc.11`. 当 `EntryTree.update()`移动进入另一个树的组时,该集团的入口和同一个树成员将其商店注册转移到目标树,当目标树已经持有其中一个身份证时,该移动被拒绝之前.源树会被删除,目标树会被创建,而没有 `legacy`或 `from` 在 rc.11 中,输入保持在源树中注册,目标收到一个更新的 `legacy`,因此包含期刊写出一个部分行,并调整目标文件创建第二条输入.当自动装载器包含上游修正时,退出此输入.由 `scripts/cordis-include-journal.spec.ts`覆盖.
- **V27 · `loader/src/config/tree.ts` 含有 `:` 的明确ID**: `ensureId()`接受包含 `EntryTree.sep`的明确ID;向上流拒绝它们.来自 `@deepseek-ai/dsh-creation-recommendations` 所生成的捆绑组以 `<package name>:` 为序列ID,安装的个人资料已经包含了此类行. `resolve()`仍然在 `:` 上分开ID,因此这些输入不能通过嵌套路来解决.由 `scripts/cordis-entry-commit.spec.ts` 和 `packages/experimental/creation-recommendations/tests/loader-composition.spec.ts`覆盖.
- **V28 · 核心 rc.12 兼容性在加载器和包含中**:  `loader/src/index.ts` 声明 `[Service.metadata]` 通过  `[Service.resolveIntercept]` 记录下来 `ctx[Context.root]` 其他 `include/src/index.ts` 记录 `ctx[Context.root]` 这些线条与 `v4.0.0-rc.12` 输入时,将此输入撤回,当Loader和Include与该输入时.

### 解决器适应

与Cordis `v4.0.0-rc.11`中的解决器源相关:

- **Web构建进口:** `loader/src/resolve.ts`使用 Node构建模块的默认进口来支持Web shell的浏览器外部化. shell提供了自己的模块加载器.
- **包装范围缓存密钥:**  `loader/src/resolve.ts` 通过  `path.resolve()` 在找到包域之前. 一个根配置和一个嵌入式配置在同一包中,因此共享相同的缓存解决方案承诺和辅助文件写. 覆盖 `scripts/cordis-loader-resolve.spec.ts` 现在,我们要去.

## 同步程序

为了从上游更新出售的包:

1. 在公开表中列出的上游存储库中,查看释放标签或承诺同步,并注意其完整的承诺 SHA.
2. 复制包装的`src/` (如果更改,则复制`bin.js`,`README.md`和`LICENSE`) 在销售目录中.
3. 重新应用上述本地修改 (或放弃它们,如果上游使它们不必要无论如何更新日志).
4. 更新版本,并提交在表表中的哈希.
5. 运行`pnpm install && pnpm run test && pnpm run build`在 repo根上.
