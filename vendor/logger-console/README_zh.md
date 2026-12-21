[English](README.md)

# @cordisjs/plugin-logger-console

为内置的Cordis登录器服务的控制台出口商.

## 使用

```ts
import { Context } from 'cordis'
import ConsoleLogger from '@cordisjs/plugin-logger-console'

const root = new Context()
await root.plugin(ConsoleLogger, {
  showDiff: true,
  levels: {
    default: 2,
    hmr: 3,
  },
})

root.logger('app').info('started')
```

## 设置

| 领域 | 描述 |
| --- | --- |
| `colors` | 支持颜色水平,或`false`,以禁用颜色. |
| `maxLength` | 在切割之前的最大染线长度. |
| `levels` | 每个记录员的最低水平地图. |
| `showDiff` | 显示从前的消息以后的时间. |
| `showTime` | 时间标签模板. |
| `label` | 标签宽度,边缘和对齐选项. |

节点输入使用`node:util.inspect`为`%o`和`%O`;浏览器输入
通过日志参数到`console`.
