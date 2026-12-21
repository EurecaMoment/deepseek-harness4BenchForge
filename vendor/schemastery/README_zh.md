[English](README.md)

# 计划制

[![Codecov](https://img.shields.io/codecov/c/github/shigma/schemastery?style=flat-square)](https://codecov.io/gh/shigma/schemastery)
[![downloads](https://img.shields.io/npm/dm/schemastery?style=flat-square)](https://www.npmjs.com/package/schemastery)
[![npm](https://img.shields.io/npm/v/schemastery?style=flat-square)](https://www.npmjs.com/package/schemastery)
[![GitHub](https://img.shields.io/github/license/shigma/schemastery?style=flat-square)](https://github.com/shigma/schemastery/blob/master/LICENSE)

类型驱动方案验证器.

## 特性

- **轻量级.** 比其他验证库要小得多.
- **使用方便.** 您可以直接使用任何方案作为函数或构造器.
- **强大的.** Schemastery支持一些先进类型,如`union`,`intersect`和`transform`.
- **可扩展.**您可以通过`Schema.extend()`创建您自己的方案类型.
- **可串行.** 方案对象可以串行成JSON,然后在另一个环境中进行化.

## 基本例子

### 使用作为验证器 (JavaScript)

```js
const Schema = require('schemastery')

const validate = Schema.number().default(10)

validate(0)     // 0
validate(null)  // 10
validate('')    // TypeError
```

### 使用为构造器 (TypeScript)

```ts
import Schema from 'schemastery'

interface Config {
  foo: Record<string, string>
  bar: string[]
}

const Config = Schema.object({
  foo: Schema.dict(Schema.string()).default({}),
  bar: Schema.array(Schema.string()).default([]),
})

// config is an instance of Config
// in this case, that is { foo: {}, bar: [] }
const config = new Config()
```

## 一般类型

### 计划.任何 ()

确认值是任何类型的.

```js
const validate = Schema.any()

validate()            // undefined
validate(0)           // 0
validate({})          // {}
```

### 计划.从来没有)

确认值是无数的.

```js
const validate = Schema.never()

validate()            // undefined
validate(0)           // TypeError
validate({})          // TypeError
```

### 方案.const(值)

确认值等于给定的常数.

```js
const validate = Schema.const(10)

validate(10)          // 10
validate(0)           // TypeError
```

### 计划.号码 (()

确认值是一个数字.

```js
const validate = Schema.number()

validate()            // undefined
validate(1)           // 1
validate('')          // TypeError
```

### 图案.字符串()

确认值是一个字符串.

```js
const validate = Schema.string()

validate()            // undefined
validate(0)           // TypeError
validate('foo')       // 'foo'
```

### 计划. 布鲁尔语)

确认值是布尔式.

```js
const validate = Schema.boolean()

validate()            // undefined
validate(0)           // TypeError
validate(true)        // true
```

### 计划.is(构建者)

确认值是给定的构造器的实例.

```js
const validate = Schema.is(RegExp)

validate()            // undefined
validate(/foo/)       // /foo/
validate('foo')       // TypeError
```

### 方案.排列 (内部)

声明值是`inner`的数组.如果未指定,默认值将是`[]`.

```js
const validate = Schema.array(Schema.number())

validate()                  // []
validate(0)                 // TypeError
validate([0, 1])            // [0, 1]
validate([0, '1'])          // TypeError
```

### 计划. 命令 (内部)

声明值是`inner`的字典.如果未指定,默认值将是`{}`.

```js
const validate = Schema.dict(Schema.number())

validate()                  // {}
validate(0)                 // TypeError
validate({ a: 0, b: 1 })    // { a: 0, b: 1 }
validate({ a: 0, b: '1' })  // TypeError
```

### 计划.多次的列表)

声明值是每个元素属于相应的子型的图普尔. 如果未指定,默认值将是`[]`.

```js
const validate = Schema.tuple([
  Schema.number(),
  Schema.string(),
])

validate()                  // []
validate([0])               // { a: 0 }
validate([0, 1])            // TypeError
validate([0, '1'])          // [0, '1']
```

### 图案.对象

声明值是每个属性属于相应子类型的对象.如果未指定,默认值将是`{}`.

```js
const validate = Schema.object({
  a: Schema.number(),
  b: Schema.string(),
})

validate()                  // {}
validate({ a: 0 })          // { a: 0 }
validate({ a: 0, b: 1 })    // TypeError
validate({ a: 0, b: '1' })  // { a: 0, b: '1' }
```

### 计划.联盟 (列表)

声明值是指定类型之一.

```js
const validate = Schema.union([
  Schema.number(),
  Schema.string(),
])

validate()                  // undefined
validate(0)                 // 0
validate('1')               // '1'
validate(true)              // TypeError
```

### 方案.截图 (列表)

声明值应匹配每个指定类型.

```js
const validate = Schema.intersect([
  Schema.object({ a: Schema.string().required() }),
  Schema.object({ b: Schema.number().default(0) }),
])

validate()                  // TypeError
validate({ a: '' })         // { a: '', b: 0 }
validate({ a: '', b: 1 })   // { a: '', b: 1 }
validate({ a: '', b: '2' }) // TypeError
```

### 计划.转换 (内部,回调)

声明值属于指定子型,然后通过`callback`转换.

```js
const validate = Schema.transform(Schema.number().default(0), n => n + 1)

validate()                  // 1
validate('0')               // TypeError
validate(10)                // 11
```

## 实例方法

注意:`default`和`required`是相互排斥的.

### 计划.要求()

确认值不是零的.

### schema.default(值)

设置返回值,当无效.

### 标签: 标签 标签

设置方案的描述.

### 简化 (简化)

通过删除等于模式默认的部分来正常化一个值.
在存储用户配置和保持持久文件紧时有用.

```js
const Config = Schema.object({
  foo: Schema.string().default(''),
  bar: Schema.number().default(0),
})

Config.simplify({ foo: '', bar: 1 }) // { bar: 1 }
```

## 验证选项

所有方案都可调用.第二个参数接受验证选项:

```js
const Config = Schema.object({
  foo: Schema.number(),
})

Config({ foo: '1' }, { autofix: true }) // {}
```

- `autofix` :尽可能删除无效的对象属性.
- `ignore`:选择的值和方案节点的验证跳过.
- `path`:为嵌入式验证错误提供初始路径.

## 缩写语法

有一些缩写语法可用于内部类型.

- `undefined` -> `Schema.any()`
- `String` -> `Schema.string()`
- `Number` -> `Schema.number()`
- `Boolean` -> `Schema.boolean()`
- `1` -> `Schema.const(1)` (仅适用于原始类型)
- `Date` -> `Schema.is(Date)`

```js
Schema.array(String)        // Schema.array(Schema.string())
Schema.dict(RegExp)         // Schema.dict(Schema.is(RegExp))
Schema.union([1, 2])        // Schema.union([Schema.const(1), Schema.const(2)])
```

你也可以使用`Schema.from()`从一个缩写值中得到推断的方案.

```js
Schema.from()               // Schema.any()
Schema.from(Date)           // Schema.is(Date)
Schema.from('foo')          // Schema.const('foo')
```

## 先进的例子

以下是一些示范如何定义先进类型的例子.

### 列表

```js
const Enum = Schema.union(['red', 'blue'])

Enum('red')                 // 'red'
Enum('blue')                // 'blue'
Enum('green')               // TypeError
```

### 杆

```js
const ToString = Schema.transform(Schema.any(), v => String(v))

ToString('')                // ''
ToString(0)                 // '0'
ToString({})                // '{}'
```

### 可列表

```js
const Listable = Schema.union([
  Schema.array(Number),
  Schema.transform(Number, n => [n]),
]).default([])

Listable()                  // []
Listable(0)                 // [0]
Listable([1, 2])            // [1, 2]
```

### 其他名字

```js
const Config = Schema.dict(Number, Schema.union([
  'foo',
  Schema.transform('bar', () => 'foo'),
]))

Config({ foo: 1 })          // { foo: 1 }
Config({ bar: 2 })          // { foo: 2 }
Config({ bar: '3' })        // TypeError
```

## 扩展性

定制方案类型注册在`Schema.extend(type, resolve)`.
解析器接收输入值,方案节点,验证选项,以及严格的
标志. 返回`[value]`接受输入,或`[value, adapted]`当调用者
应将适应值返回源对象.

```js
Schema.extend('trimmed', (data, schema, options) => {
  if (typeof data !== 'string') {
    throw new Schema.ValidationError(`expected string but got ${data}`, options)
  }
  return [data.trim()]
})
```

## 连续化性

```js
const schema1 = Schema.object({
  foo: Schema.string(),
  bar: Schema.number(),
})

// should have the same effect as schema1
const schema2 = new Schema(JSON.parse(JSON.stringify(schema1)))
```

规划系统还暴露了标准规划`~standard`属性,因此兼容
工具可以验证值,而无需依赖于该方案特定的API.

## 波动性配置

`.volatile()`保存一个字段的图案类型和元数据,并将其值解析成一个稳定的引用,并使用 `.get()` 读取.默认仍然是普通数据;缺失的选项字段返回含有 `undefined` 的引用. `simplify()` 将引用解封为持久性.查看[配置指南](../../docs/cordis-tutorial/05-config.md#volatile-fields)]支持的配置和Cordis更新语义.
