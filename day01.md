

# 认知

- 计算机值得学习的是那些流行起来,人人推荐的技术,
  - 因为新的技术肯定为了解决旧技术的痛点而产生
  - 未流行就别学
- 一个行业要是长时间都没技术更新, 那就是没前途了

# 一. 邂逅TypeScript

### 1.1. JavaScript的缺陷

- 类型缺陷: 对于标识符是没有任何的类型校验, 有安全隐患
- ECMAScript自己推出类型校验 => TS





### 1.2. TypeScript类型校验

- flow -- Facebook退出的JavaScript的类型校验(被TypeScript淘汰了)
- TypeScript
  - 学会,其他java,Dart也基本学会






### 1.3. TypeScript的特点

- 始于JavaScript, 归于JavaScript
  - 是JavaScript的超集合，即包含JavaScript

- 类型校验, 适合开发大型项目
  - 大型项目一般不会选JavaScript

- 拥有JavaScript最新的特性
- 可以培养程序员的类型思维



### 1.4. 搭建TypeScript环境

- npm install typescript -g 

  - 全局安装因为导出都需要用
    - 文件末尾 .ts
  - 检验安装是否: tsc --version

- 运行ts文件

  - 方式一: 

    1. 建立ts文件和 html文件

    2. 执行命令 :  tsc  ts文件
       - 如 tsc xx.ts
    3. 会生成 对应的 js文件
    4. node 运行js文件  或 js引入到html,用浏览器运行

  - 方式二: 

    - 直接运行到浏览器中
      - 通过webpack,配置本地TypeScript的编译环境和开启一个本地服务, 便可以直接运行在浏览器中
      
      
  
  - 方式三：
  
    -  直接用node 运行 ts文件
      - 使用ts-node库, 为TypeScript的运行提供执行环境
      - 安装
        - npm install ts-node -g
        - -g 要全局
        - ts-node 需要依赖的两个包也要安装
        - npm install tslib @types/node -g
        - 即 tslib 和 @type/node 这个两个,也是全局
      - 使用
        - ts-node  xxx.ts







# 二. TypeScript的语法

### 2.1. 定义变量的方式

- 类型注解( Type annotations)
  - var/let/const : string/number/... = xx 
  - 不要使用var, 因为没有块级作用域

- 标识符的类型推导
  - 即可以不用写 : string/... 
  - 它可以通过你 赋的值 来推断出类型
    - let a = 1 --> 推断是number
    - 注意条件: 需要赋的值 来推断
      - function ( a, b) {} --> 不可以类型推断,  因为没有 赋的值, 所以必须加类型a:string,b:string




### 2.2. javaScript中的数据类型

- number/Number

  - 推荐使用number 而不是Number , 因为大写(如Number)指的是 Number类这个库 -- 下面 string一样

    ```typescript
    let num: number = 3
    ```

  - 包括int类型 和 浮点类型

    - let num: number = 6.666

  - 支持二进制, 八进制, 十六进制

    - num = 100 
    - num = 0b110  二进制
    - num = 0o555  八进制
    - num = 0xf23 十六进制

    

- string/String

  - 可以用单引号 和 双引号
  - 支持ES6的模板字符串来 拼接变量 和 字符串
    - const info = `i am ${cao}`






- boolean
- 数组类型
  - 一个数组里面推荐只放一种类型,
  - any[]
    - const name : string[] = ["abc", 'cba']
  - Array< any> -- 泛型,之后讲
    - const name2: Array< string>  = ['abc','bca]



- 对象类型
  - object -- 不要使用

    ```typescript
    let info: object = {
    	name: 'cao',
    	age: 18
    }
    因为object是空类型, 所以你 info.name 以及 info[age]=13 都会报错, 因为object不知道里面有无name, 所以不要使用
    ```

  - 方式一:  { name: string, age: number }
  
    ```typescript
    let info: { name: string, age: number } = {
    	name: 'cao',
    	age: 18
    }
    
    或直接类型推断
    let info= {
    	name: 'cao',
    	age: 18
    }
    ```
  
  - 方式二: type  infoType = { name: string, age: number }
  
    ```typescript
    type  infoType = { name: string, age: number }
    let info: infoType = {
    	name: 'cao',
    	age: 18
    }
    ```
  
    
  
- symbol

  - 为解决对象的属性名不可以重复而来 , 因为Symbol函数返回的是不同的值

    ```typescript
    const s1: symbol = Symbol('title')
    const s2: symbol = Symbol('title')
    
    const info = {
        [s1]: 'teacher',
        [s2]: 'programmer'
    }
    ```

    

- null/undefined

  - let n: null = null
  - let u: undefined = undefined





- 函数类型

  - 参数类型

    - function fn( a: string,b:number) {} ---> 必须指定什么类型, 因为没有赋的值来推断

  - 返回值: 可以使用推断类型, 因为有赋予 的值

    ```typescript
    function fn( a: string,b:number): number {
        return a + b
    }
    
    使用类型推断
    function fn( a: string,b:number) {
        return a + b
    }
    ```

    

  - 应用 与 好处

    ```typescript
    type lyricType = {
        time;number
        text: string
    }
    function fn(lyric: string) : lyricType { -->这里的: lyricType可以删去,使用类型推断
        const lyric:lyricType[] = []
        lyric.push({time: 111, text: '太空'})
        return lyric
    }
    使用时就不用担心 给函数的参数类型 和 从lyric这个数组拿到的值会有什么类型问题, 因为类型校验在编译时会有提示你有问题,所以运行时就不会有问题
    ```

    

- 匿名函数

  - 不要添加类型注解， 因为传递给的另一个函数会 根据上下文 自动推导出里面函数的参数是什么类型

    - ```javascript
      const name = ['ab','bc','cd']
      name.foreach(fuction(item) { -- 这个函数不要添加类型注解， 否则你给的类型注解（如是number）和 ts根据 上下文推导的不一样 则会报错
      	clg(item)
      })
      ```

    - 箭头函数也是匿名函数，也不要添加类型注解



### 2.3. 函数类型 和 对象类型一起使用  与 可选类型

- 对象类型
  - 可选属性 ?

```javascript
type obj = {
	x:number
	y:number
	z?:number -- 可选
}
function fn（point： obj）{
	clg(point.x)
}
fn({x:20,y:30})
```







### 2.4. TypeScript特有的类型

- any

  - const arr: any[] = ['a', 12, '32', false]
  - 让ts 回到了 js， 你可以对赋予了any的标识符做任何操作 比如 获取不存在的属性等等
  - 使用场景
    - 当你从服务器拿到的数据，你肯定不知道里面是什么类型，故用any

- unknown

  - 和any一样，你不知道什么类型时使用，但区别是： 你不能对其做任何操作， 否则报错

  - 类型缩小 后才可以对标识符操纵

    - ```javascript
      const a: unknown = 'abc'
      if(typeof a === 'string') { -- 类型缩小
      	可以对a进行操作，如a.length
      }
      ```

- void
  - 定义 一个没有返回值的函数时 使用
  - function fn(){}  ------ fn 的类型就是（）=》void
  - 注意： 当基于上下文推导出返回值类型时void时，不会强制函数一定不能返回内容
    - 比如可以return undefined
  
- never类型-- 开放时很少用到

  - 当一个程序是死循环或报错，则返回void那些不行，这时类型便是never

    - never自动推导出来，你不用手写上

  - 封装框架/工具: 校验

    ```javascript
    functin parseLyric（）{  ---鼠标悬浮会显示 never（自动推导出来的）
    	return []
    }
    ```

  - 开放框架、工具库时使用

    ```javascript
    function handle(message: string | number) {
    	switch (typeof message) {
    		case 'string':
                clg
                break
    		case 'number':
    			clg
    			break
            default:
            	const check:never = message
    	}
    }
    当开发队友中输入
    handle（false) -- 则会报错，那其就会在handle函数中添加 case ‘boolean’ 从而避免运行时报错
    ```

    

- tuple类型：长度固定、每个位置的类型固定
  
  - **数组（Array）**：长度不限、每个元素类型相同，或类型随意
  
  - 应用场景1：存储个人信息的相关实例中
  
    - 数组存储
      - const arr : any[] = ['a','b] ==> arr[1]鼠标悬浮是没有类型提示的
      - 解决：使用元祖： const arr : tuple[] = ['a','b] ==》 arr[1]有类型提示，且存储的数据类型也是有明确的类型
    - 但这种情况使用对象存储更好
  
  - 应用场景2：封装时作为返回值
  
    - 问题
      
      ```javascript
      function useState(num:any) { 
      	......
      	return [count, fn] => count是数字，fn是函数
      }
      const [count, setCount] = useState(10) ===>悬浮count和setCount要是没有数据类型提示（一般推导出是any）， 则你不知道是什么类型而导致count（10）报错
      ```
      
    - 解决： 使用元祖
  
    - ```javascript
      function useState(num: number): [number,(newValue:number) => void] { 
      	......
      	return [33, fn]
      }
      const [count, setCount] = useState(10) ===>悬浮count和setCount有数据类型提示
      则你 count（10）会有编译时提醒
      ```
  
      - 上面的[number,(newValue:number) => void] 就是 元祖
  











