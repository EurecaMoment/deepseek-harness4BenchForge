[English](README.md)

# @cordisjs/plugin-loader

运行时间插件加载器为Cordis.该加载器拥有`EntryTree`,进口插件
模块名称,应用它们的配置,并保持运行插件图表
与输入更新进行同步.

## 使用

```ts
import { Context } from 'cordis'
import Loader from '@cordisjs/plugin-loader'

const root = new Context()
await root.plugin(Loader, { baseUrl: import.meta.url })

const id = await root.loader.create({
  name: './plugins/example',
  config: { enabled: true },
})

await root.loader.await()
root.loader.update(id, { config: { enabled: false } })
```

## 进入的选择

| 领域 | 描述 |
| --- | --- |
| `id` | 解决,更新和删除输入的稳定ID. |
| `name` | 载体进口的模块规格. |
| `config` | 配置转移到插件中. |
| `group` | 标记该条目为一个群体,其`config`是儿童条目列表. |
| `disabled` | 阻止入口,防止它开始. |
| `inject` | 增加本条目所需的服务或拦截配置. |

## 应用程序

| 应用程序 | 描述 |
| --- | --- |
| `loader.create(options, parent?, position?)` | 添加并开始一个输入. |
| `loader.update(id, options, parent?, position?)` | 更新,移动,重新启动一个输入. |
| `loader.remove(id)` | 停止和删除一个条目. |
| `loader.resolve(id)` | 通过ID来解决一个输入,包括嵌入式`a:b`ID. |
| `loader.resolve(id).moduleNamespace` | 在出口正常化之前的原油进口结果;HMR在成功重新加载后更新. |
| `loader.resolveGroup(id)` | 解决根组或嵌套组. |
| `loader.await()` | 等待入口进口和纤维重新充电. |
| `loader.locate(fiber?)` | 返回有光纤的载体输入身份证. |

对于文件支持的树木,使用`@cordisjs/plugin-include`.

## 模块分辨率

没有 Node 模块内部,Loader 在包含配置文件的最接近的包域中解决裸体规范,包装进口和自引用.相对规范直接使用配置URL,`cordis:`构建绕过文件系统解析度.包括`node:`组建和绝对URL在内的其他规范,在该范围中初始化一个被忽视的`.cordis/resolve.mjs`辅助器,以保持本地ESM进口条件.

如果没有范围,或者编写辅助文件失败,Loader 使用其原始的进口后退.这种后退不会产生自身的诊断;仅为项目的依赖性可能不存在,而导致的进口错误可以命名Loader模块而不是配置项目.未能进口书面辅助程序将在没有这种后退的情况下传播给调用者.

启动结果被缓存为解决器模块的使用寿命,包括失败的写和拒绝的辅助器进口.修复文件系统不会重新尝试启动已经缓存的范围.同时通过相同包的文件系统别名进行启动可能会争夺临时辅助器文件并导致写失败.

节点模块内部由可用的API分类,包括节点24.024.11所使用的v1 API.

## 波动性配置

`Entry.update`严格比较原始输入选项;当只有`config`在不变的背景下在活跃纤维上改变时,`config/diff.ts`中的纯 `equalExceptVolatile`函数使用Schemastery元数据来比较原生配置.它无需执行表达式,验证器或`internal/config`,忽略固定对象路径上的挥发性字段. 对象节点使用其声明的默认值为零值或缺值,包括没有波动字段的对象;相等默认值跳过更新.其他普通值,母表达式和未知的字段保留原始比较.循环方案背面使用原始比比较.输入通过实际插件方案;非Schemastery方案比较原始.文本变化,其他选项变化和悬而未决的纤维使用普通更新. 只有可波动的变化保留了原始纤维配置以后激活,然后`_commitVolatile`通过纤维的`internal/config`和方案分析它,在每一个普通有效值仍然匹配时将新值提交到运行引用中,并将`loader/volatile-update`发射到拥有纤维的改变路径. 一个改变的普通有效值使用了普通重组,并有一个调试日志命名了输入;因为严格的比较以身份处理除了URL,Date和RegExp之外的类实例,一个普通的字段,其转换在每个解析度上构建了一个新实例,总是会重新重组.一个无效的候选人被记录下来,并不会改变运行引用. 一个投`loader/volatile-update`听器被记录下来,并不会失败更新;值已经承诺.Group/Include保留儿童发送,程序化纤维更新保存保存和`noSave`;`simplify`被调用与其方案接收器,因此保存的配置包含纯值.

## 更新完成

加入更新等待`loader/patch-context`,Fiber更新布和禁入处置. 组合context/config在重新启动之前更新需要的绑定. 组和包含更新显示完成他们的子更新; 文件持久性通过包含`flush()`完成.

## 树突变报告

`EntryTree.commit(change)` 通过 变异的变异, `EntryTree` 选择和组成员变更后同步的方法; 文件驱动  `EntryGroup` 没有报道和解. `legacy` 意思是创造; 缺失 `options` 更新中,有两者, `from` 根据该树的移动,在该树内进行了前一个组命名;进入另一个树将输入和其组成员的注册转移,将移除到源树和创建到目的地树的报告,并且在目的地树已经持有ID时被拒绝. Explicit Fiber 保存报告其简化配置.文件驱动的和解,家长拆除和Loader 删除不会产生虚假的自删除报告.内存树实现无操作; 包含日志报告并将其与文件编辑协调. Explicit entry id 可能包含 `:` 其他 `resolve()` 无法通过嵌套路径来解决这些条目,因为 `:` 树的路径.
