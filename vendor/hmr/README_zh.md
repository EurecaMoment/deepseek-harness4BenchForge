[English](README.md)

# @cordisjs/plugin-hmr

热组件替换载体管理的Cordis插件.

HMR插件查看源文件,追踪Node的模块图表,清除受影响
模块缓存,并且只重新加载了依赖变化的插件输入
框架级依赖性变化回归到
`loader.exit()` 让主机重新启动.

在打开之前,模块手表将其现有的基目录加нони化
所以本地后端得到一个文件系统拼写,即使在
Windows提供了一个8.3的名.

## 要求

- `@cordisjs/plugin-loader`
- `@cordisjs/plugin-timer`
- 运行时间将Node的内部模块加载器暴露出来.
  充电器服务没有内部模块充电器.

## 使用

```yaml
- id: timer
  name: '@cordisjs/plugin-timer'
- id: hmr
  name: '@cordisjs/plugin-hmr'
  config:
    root:
      - src
    ignored:
      - '**/node_modules'
      - '**/.*'
    debounce: 100
```

## 设置

| 领域 | 描述 |
| --- | --- |
| `base` | 从`ctx.baseUrl`中解决的可选基目录. |
| `root` | 卡达的根源需要观察,`['.']`的默认. |
| `ignored` | 计时和重装分析中除外的皮卡马奇图案. |
| `debounce` | 在处理变化之前需要等数毫秒. |

## 事件

| 事件 | 描述 |
| --- | --- |
| `hmr/change` | 发出用于不通过插件重新加载或配置重新加载处理的更改文件. |
| `hmr/reload` | 在重新加载一个或多个插件后发行. |
