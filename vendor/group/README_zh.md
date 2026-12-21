[English](README.md)

# @cordisjs/plugin-group

编辑器组插件用于嵌入Cordis输入.

## 使用

```yaml
- id: tools
  name: '@cordisjs/plugin-group'
  group: true
  config:
    - id: logger
      name: '@cordisjs/plugin-logger-console'
```

组始终被认为是自动启动的,但禁用组输入
嵌入式输入识别器使用`:`分离器,
例如`tools:logger`.

包装重新出口了 `Group` 实施
`@cordisjs/plugin-loader` 作为其默认插件.
