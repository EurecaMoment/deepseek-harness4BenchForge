[English](README.md)

# @cordisjs/plugin-timer

对于Cordis来说,这是一个置时刻服务.

## 使用

```ts
import { Context } from 'cordis'
import Timer from '@cordisjs/plugin-timer'

const root = new Context()
await root.plugin(Timer)

const dispose = root.timeout(() => {
  root.logger.info('done')
}, 1000)

dispose()
```

在当前的纤维上注册了计时器手柄,所以当创建它们的插件丢弃时,它们会自动清除.

## 应用程序

| 应用程序 | 描述 |
| --- | --- |
| `ctx.timeout(callback, delay)` | 跑一次,然后把一个废弃物回来. |
| `ctx.timeout(delay)` | 在`delay`之后,返回一个答应. |
| `ctx.interval(callback, delay)` | 再次运行,然后返回一个处理器. |
| `ctx.interval(delay)` | 返回每次间隔的异步代代码器. |
| `ctx.throttle(callback, delay, noTrailing?)` | 用`.dispose()`来返回一个缩函数. |
| `ctx.debounce(callback, delay)` | 用`.dispose()`返回一个解除的函数. |

`ctx.setTimeout()`和 `ctx.setInterval()`保持为 `ctx.timeout()` 和 `ctx.interval()`的废旧姓氏.

同时的`next()`调用一个按要求顺序完成的间隔代码器,每次代一个.从代器返回或扔进代器会解决每次待定阅读;丢弃所有纤维会拒绝每次待待定阅讀.没有待定阅览的代是丢弃的.

推进和退缩包装不管回调类型如何都会返回`void`.打电话给`.dispose()`或取消所有纤维,会取消工作等待,使后来的通话变得无动.`noTrailing`抑制延迟的推进通话,同时保留领先通话,直到取消.
