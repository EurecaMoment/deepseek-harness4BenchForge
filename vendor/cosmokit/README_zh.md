[English](README.md)

# 子

[![Codecov](https://img.shields.io/codecov/c/github/shigma/cosmokit?style=flat-square)](https://codecov.io/gh/shigma/cosmokit)
[![npm](https://img.shields.io/npm/v/cosmokit?style=flat-square)](https://www.npmjs.com/package/cosmokit)

一系列常见的公用品.

## 使用

### Node.js

```sh
npm install cosmokit
```

```ts
import cosmokit from 'cosmokit'
```

### 迪诺

```ts
import cosmokit from 'npm:cosmokit@latest'
```

## 配置引用

`Volatile<T>`将`get()`暴露于不可变的数据快照中.`createVolatile()`复制并结验证数据;框架所有的`updateVolatile()` 将候选快照转移到现有引用中.框架所有的 `volatileEntries()`通过简单的配置容器列出引用和它们的路径,停止在快照和不透明的对象上.共享符号协议识别了 ESM/CJS拷贝中的引用. 插件消费者从Cordis进口类型并保留引用,而不是在操作之间缓存值.

`deepEqual()`将两个挥发性引用视为平等,不论它们的快照如何.严格的比较将零与未定义进行递归区分,通过正常化的 `href` 和其他不透明对象来比较URL,并将不同的周期结构视为不平等.阵列比较访问每个索引,并将洞视为未定义.快照变化检测必须单独比较`.get()`结果.
