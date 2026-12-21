[English](README.md)

# 卡尔迪斯

Cordis 是一个需要明确的应用程序的TypeScript插件框架
依赖性注射,范围服务,生命周期管理清洁,和可选
基于配置驱动的加载.核心包装以`cordis`为标签;
在本存储库中的官方包装中添加一个加载器,配置文件包括HMR,
控制器记录,计时器和项目架构.

## 安装

```sh
yarn add cordis
```

存储库在当前的节点版本上测试,
机架需要 Node 22 或更新版本.

## 快速开始

```ts
import { Context, Service } from 'cordis'

declare module 'cordis' {
  interface Context {
    counter: Counter
  }

  interface Events {
    'app/ready'(message: string): void
  }
}

class Counter extends Service {
  value = 0

  constructor(ctx: Context) {
    super(ctx, 'counter')
  }

  next() {
    return ++this.value
  }
}

const greeter = Object.assign((ctx: Context) => {
  ctx.on('app/ready', (message) => {
    ctx.logger.info('%s #%d', message, ctx.counter.next())
  })
}, {
  inject: ['counter'],
})

const root = new Context()
await root.plugin(Counter)
await root.plugin(greeter)

root.emit('app/ready', 'started')
await root.fiber.dispose()
```

重要部分是:

- `new Context()` 产生根依赖容器.
- `ctx.plugin()`启动插件并返回一个 `Fiber`.
- 在插件运行之前,`inject`告诉Cordis哪些服务必须存在.
- 当他们拥有光纤时,效果,活动听众和服务都会被删除
  没有任何问题.

## 文件

- [教程:建立一个插件](../../docs/tutorials/build-a-plugin.md)
- [指南:插件生命周期](../../docs/guides/plugin-lifecycle.md)
- [指南:载体配置](../../docs/guides/loader-config.md)
- [API参考](../../docs/api/core.md)

## 包装

| 包装 | 目的 |
| --- | --- |
| `cordis` | 核心文本,插件注册表,纤维生命周期,事件,服务和登记器. |
| `create-cordis` | 互动项目架子. |
| `@cordisjs/plugin-loader` | 运行时间插件树和装载器服务. |
| `@cordisjs/plugin-include` | YAML/JSON 配置文件包括支持加载器. |
| `@cordisjs/plugin-group` | 嵌入式插件组合用于加载器配置. |
| `@cordisjs/plugin-hmr` | 热组件替换载机管理插件. |
| `@cordisjs/plugin-logger-console` | 控制台出口器的内置记录器. |
| `@cordisjs/plugin-timer` | 处置意识的时间,间隔,气,和脱离助手. |
| `@cordisjs/utils` | 在Cordis包中使用的共享工具. |

## 发展

```sh
yarn install
yarn build
yarn test
yarn lint
```

单机机使用雅库莫构建和测试所有包装.
文件使用`cordis`的公共API;加载器示例也使用
`@cordisjs/plugin-loader` 其他 `@cordisjs/plugin-include` 现在,我们要去.

## 波动性配置

方案可以返回`Volatile<T>`引用,其值通过`.get()`读取.Cordis出口消费类型;加载器在运行引用中只进行挥发性变化,而不重新启动,并通过`loader/volatile-update`通知拥有者.直动`fiber.update()`保留了现有的更新布和默认重新启动.

## 配置访问

`fiber.rawConfig`读取或保留原始输入以后激活.分配它不会验证,更新运行实例或启动重新启动.注册表包装器通过相同的定制纤维进行原始写字,更新和重启. `fiber.resolveConfig(candidate)`评估纤维的配置和方案,而不发布结果;这些所使用的任何服务必须已经可用. `fiber.effectiveConfig`返回被激活过的对象或保存实例的最新成功更新,而不会重新解析.被拒绝或取代的更新不会取代它.波动性更新保留其参考.它在激活之前未定义,并且在卸载后仍然可读,因此需要运行实例的消费者也会检查纤维状态.

使用 `fiber.update()` 预计将会发生一个普通的配置变化,并等待其结果完成. `internal/config(fiber, next)` 布解决候选人, `internal/commit` 要求坚持,除非 `noSave` 设置,并 `internal/update(config, next)` 保存实例或等待重新启动 `next()` 运行对象只将挥发性值提交给运行对体时,载体将原始输入保持单独.

## 生命周期的完成

服务提供商保留其实现,直到依赖纤维完成卸载.取代激活的错误会记录,而不会失败替代状态.一个处置实例无法访问其释放的注射.一个失败的纤维需要明确的`update()`恢复,包括其依赖性发生变化后.
