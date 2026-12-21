[English](README.md)

# @cordisjs/plugin-include

包含插件读取YAML或JSON
文件将其转换为载体输入,并在文件的更新时写回
它们是可写的.

## 使用

```ts
import { Context } from 'cordis'
import Loader from '@cordisjs/plugin-loader'
import Include from '@cordisjs/plugin-include'

const root = new Context()
await root.plugin(Loader, { baseUrl: import.meta.url })
await root.plugin(Include, {
  path: './cordis.yml',
  initial: [],
  enableLogs: true,
})
```

例如`cordis.yml`:

```yaml
- id: timer
  name: '@cordisjs/plugin-timer'
- id: app
  name: ./plugins/app
  config:
    message: hello
```

## 设置

| 领域 | 描述 |
| --- | --- |
| `path` | 从`ctx.baseUrl`中解决了YAML或JSON文件路径. |
| `initial` | 在文件缺失时编写的输入列表. |
| `patches` | 在读取文件后应用了运行时间补丁. |
| `enableLogs` | 允许加载器应用,重新加载和卸载日志. |

补丁可以插入输入或覆盖具有匹配`id`的输入的字段.

## 补丁组合和持久性

`applyEntryPatches(data, patches, warn)` 使用上游算法和安装一样.它即使没有补丁,也可以克隆文件输入,并且在索引之前可以克隆输入列表,因此后来的补丁可以在不改变输入列的同时解决插入的行列.  `parseEntryYaml(content)` 其他 `stringifyEntryYaml(value, options)` 阅读和写 包含为配置工具的YAML方言, `entryYamlErrorPosition(error)` 检测到一个解析错误. `stringifyEntryYaml` 嵌入式输入表达式保持字面上,直到其所有者Loader输入评估它们.

树突变通过`commit(change)`到达并进入日志.在写入之前,包含将它们与最新的文件合并;文件编辑在相同的领域中赢得冲突并产生诊断. 补丁所有的字段和插入的输入更新了原始包含补丁而不是包含的文件.不有效的,丢失或仅阅读的文件在内存中留下未保存的变化.

`flush()`等待此,包括未完成的文件操作和树调整,重新尝试未完成的写作,如果未保存的更改仍然被拒绝.成功的持久清除了以前的错误. `refresh()` 再阅读文件并暴露出相同的完成结果. `stop()`做了最后一次尝试,即使拒绝,也会停止儿童输入;普通的纤维处理仍然含有清洁错误.文件写使用原子改名,对临时目的地锁进行限制的重试.

包含为匿名插入的行生成的ID被写入了其自己的配置的补丁对象中.当母树从文件中重新创建该配置时,例如在母包含写完后,这些ID再次生成,并重新启动插入的列;给插入的排列出了明确的ID,其中他们的实例状态是重要的.
