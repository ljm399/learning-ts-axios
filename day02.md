# TS学习等级划分：

### 1. 只会anyScript 

### 2. 代码几乎都是any，但是普通的很多类型也是可以把握

### 3. 会大多数类型，但极少数使用any （已经可以满足基本业务）

### 4. 可以使用TS封装一下高级类型，包括框架中某些特殊的类型（pinia、vuex）

- 会使用TS提供的各种内置工具（ThisType、ReturnType）
- 刷过类型体操

### 5. 真正TS融汇贯通，看TS源码（TS开放者）

# 一. TypeScript语法细节

### 1.1. 联合类型 -- day01

- string | number

- 注意： 

  ```javascript
  ( a : string | number  ) => {
  	你要使用a的方法，如lenth或其他方法时要类型缩小 -- 否则有对应问题
  	if(typeof a === 'string') {
  		使用string方法
  	}else if 
  	（typeof a === 'number') {
  		使用number的方法 
  	}
  }
  ```



​	

### 1.2.类型别名 type

```
type a = number
type b = number | string
```



### 1.3. 接口类型 interface

- 标识符一般以 大写 I 开头



### 1.4. 类型别名（type） 和 接口类型interface 的区别

- 相同点 

  - 写属性的方式

  ```javascript
  type a = {
  	ab:number
  	bc:string --> 换行则不用逗号
  	cd：number ， dd：string --》 不换行则要
  }
  
  对象要加逗号
  const obj = {
  	url:'xxx', -->无论换不换行都要加
  	method:11
  }
  ```

  

- 定义非对象类型时，一定使用type

- 定义对象类型的时候，都可以使用
  - 推荐使用接口类型
  
  - 接口类型优点
  
    1. 可以多次声明一个接口
  
    ```javascript
    interface pointType {
    	x: number
    	y: number
    }
    interface pointType {
    	z: string
    	b?:number
    }
    const a: pointType = {} --要求具有x，y，z属性， type不行（后面覆盖pointType前面的）
    ```
  
    2. 可以继承
  
       ```
       interface pointType {
       	x: number
       	y: number
       }
       interface aType extends pointType {
       	z: string
       	b?:number
       }
       ```
  
    3. 可以被类实现（后续会讲）
  
       ```
       interface pointType {
       	x: number
       	y: number
       	running：()=>vode
       }
       class Person implements IPerson {	
       	...
       }
       export {} ----》 作用： 使当前文件为独立模块
       ```
  
       

### 补充知识： 

##### export {} 作用： 使当前文件为独立模块



### 1.5. 交叉类型 &

- type使用没意义： type a = number & string : 没有什么类型 即是number又是string

- 适用于接口类型和type结合使用

  ```javascript
  interface pointType {
  	x: number
  	y: number
  }
  interface aType {
  	z: string
  	b?:number
  }
  type combat = pointType & aType
  const obj： combat = {
      里面关于pointType和aType类型都要满足
  }
  ```

  





### 1.6. 类型断言 as

- 只能断言成具体的类型 或 不太具体的类型（如any、unknown）
- 问题 和 解决

```javascript
// 断言为具体类型
const imgEL = document.querySelector(".img")
imgEl.src ='xxx' --> 会直接报错，因为imgEL返回值： element | null 

解决
方法1. 类型缩写
if（imgEL !== null) {
    imgEL.scr = 'xx'
}

方法2. 断言as
const imgEL = document.querySelector(".img") as HTMLImageElement
imgEl.src ='..'

// 断言为不具体类型
const age：number = 18

const age = age as stirng--报错
// 正确
const age = age as any
const age  =age as unknown
```







### 1.7. 非空类型断言（！.)

- 问题： 

  - ```
    function print’（message？：string）{
    	message.toUpperCase() -->即使用传入参数里面的方法，但无论传入什么参数都报错，因为mesage可能传入个undefined，里面没有调用的方法如toUpeerCase
    }  
    print('hello')
    ```

- 解决

  - 方式一： 类型缩小

    - ```
      function print’（message？：string）{
      	if(message) { --判断不是 undefined
      		。。。。
      	}
      } 
      ```

    - 

  - 方式二： message !. name = ' '
    - 有问题： 因为这里直接指示ts跳过对message的检测，即不管mesage是否为undefined






### 1.8. 字面量类型的使用

- 基础使用

  - ```javascript
    1.字面量类型
    const name: 'why' ='why'
    
    2. 将多个字面量类型联合起来 |
    type Direction = ‘left’ | 'right' | "up" | 'down'
    const d：Direction = "up"
    
    ```

  - 问题

    - ```javascript
      type Method = 'get' | 'post'
      function request(url:string, method: MethodType) {
      }
      
      request("xxx", 'post') --> 可以
      
      但 const info = {url：xxx,method:'post'}
      request（info.url, info.method) 报错，原因在info.method,因为传过去的是个String类型
      
      ```
      
      - 问题根因：对象字面量的属性值会发生类型拓宽，导致 "post" → string → 不满足 Method 类型。
        -  **类型拓宽**：导致 "post" → string → 不满足 Method 类型。
        - 因为 TS 默认认为你写对象是“可变的”
  
  - 解决: 断言 或 as const
  
    - ```javascript
      方法一: 对method.info类型断言
      request(info.url, info.method as 'post')
      
      方法二：直接让info的method是个字面量类型
      const info2：{url：String，method：’post‘}  = {url：’xxx‘，method：’post‘}
      语法糖
      const info2 = {
          url:'xx',
          method:'post'
      } as const
      request（info.url, info.method) --》不报错
      ```
  
      







### 1.9. 类型缩小narrowing

- 英文名： Type Narrowing
- 作用：
  -  可能通过类似 typeof padding === ’number‘ 来改变TS的执行路径
  - 在这个执行路径中，可以缩小比声明时更小的类型（如联合类型 -> 一个类型），这个过程叫 缩小
  - 而 typeof padding === ’number‘ 叫 类型保护

- 使用方式

  - 方式一：typeof (使用最多)

    ```javascript
    function printID（id：number | String） {
    	if（type id === 'string') {
    	}..
    }
    ```

  - 方式二： === / !==

    ```javascript
    type Direction = 'l' | 'r' | 'u' | 'd'
    function SD(drt: Direction) {
    	if(drt === 'l') {}
    	else if (drt ==='r'){}
    	else if(drt ==='u'){}
    	else if(drt === d) {}
    }
    ```

  - 方式三：instanceof

    ```
    function printDate（date： string | date）{
    	if(date instanceof Date) {}
    }
    ```

  - 方式四：in 主要为了判断有无对应属性

    ```javascript
    interface ISwim { swim:() => void}
    interface IRun { run:() => void}
    
    function move(animal：ISwim | IRun){
    	if（"swim" in animal) { animal.swim()}
    	else if ("run" in animal) { animal.run()}
    }
                
    const fish：ISwim ={ swim: functin()=> {}}
    move(fish)
    ```

  - 等等






# 二。 TypeScript函数类型

### 2.1. 什么是函数类型

- function foo() {}

```javascript
type FT = (num1:number, num2:number) => number
function calc(calcFn:FT) {
    const num1 =10
    const num2 =10
    const res = calcFn(num1,num2)
}


// 普通函数
const sum = (num1:number,num2:number) { return num1 + num2}
calc(sum)

// 匿名函数
calc（function（num1，num2) {return num1+num2}

export{} --使当前文件是个独立模块
```





### 2.2.函数类型表达方式

- 函数类型表达式： () => void

  ```javascript
  type a = (num:number) => number
  ```

  

- 函数调用签名：函数既可以被调用又有其属性：interface xx{ 其他属性  (): void }

  ```javascript
  interface a {
  	na:string	
  	// 函数的调用签名
  	（num1：number）：number
  }
  也就是说a：
  这个东西既是函数，又是对象
  
  const bar: a = (num1:number)：number => {return 123}
  bar.na = 'aa'
  bar(123)
  
  注意
  不能写为
  interface a {
  	name:string	
  	// 函数的调用签名
  	（num1：number）：number
  }
  const bar：a = (num1:number)：number => {return 123}
  bar.name ==> 这会报错，因为每个属性都有name这个属性，这时就会报不只什么的问题
  解决：const bar：a = (num1:number)：number => {return 123} as a ---》告诉系统我要的只是接口a的name而不是别的
  ```

  - const bar: a = (num1:number)：number => {return 123} 
    - 等同于 Function bar：a（num1：number）：number {return 123}

- 开发选择用 函数类型表达式 还是 函数调用签名
  - 要是需要 函数既可以被调用又有其属性，则后者， 否则前者



- 函数构造签名：interface { 其他属性: new(): void } ---- 一些库里面有

  ```javascript
  -- 注意这里是在讲函数类型
  class person {}
  interface IA {
     // 函数的构造签名
  	new ():person ---- 这个person类表示类型，表示需要返回一个person类型的实例
  }
  
  function factory(fn:IA) { 
      
      // 构造对应类的实例
  	const f = new fn() -- person类这个值传入后，这段代码就等于const f = new person() 返回的就是person类型的实例，所以编译通过，要是传入的是apple类，返回的是apple实例则会报错
  - 解决：方法1：构造签名改为：new():any
         方法2：利用泛型：使用方式在下面
      
      // 返回对应的实例
  	return f
  }
  
  // 传入类
  factory(person) --------- 这个person类是值
  ```
  
  - 代码作用： 定义一个工厂函数 `factory()`，它接收一个“能用 `new` 构造出 `person` 对象”的构造函数（类型为 `IA`），然后返回其实例。
  - new ():person 解释
    - 表示：**当有人使用 `new` 调用一个符合 IA 的东西时，它会返回一个 `person` 类型的实例。**
    - 这个接口 `IA` 不是描述“对象的结构”，
      - 而是描述“可以用 `new` 调用的函数（也就是构造函数）”的类型。
  
  - 利用泛型解决：不知道写什么类型时比如这里的返回值
  
    ```typescript
    interface IA<T> {
      new (): T
    }
    
    function factory<T>(fn: IA<T>): T {
      return new fn()
    }
    ```
  
    



### 2.3. 函数的参数细节

- TS对传入的函数的参数个数不检测，但会进行类型检测

  - 目的：使TS在 类型检测 和 好用 之间找到平衡

    ```javascript
    比如
    例子一
    const namse = ['a', 'b', 'c']
    names.forEach((item, index,arr) => {})  ---- 要是对参数个数也检测，按index和arr都必须要写，而你又用不到
    
    例子二
    interface a = {
        name : string
        age : number
    }
    const p : a = {
        name : ‘曹’，
        age： 18
        hobby ： basketball
    } --- 报错，因为多了hobby
    
    但要是
    const b = {
        name : ‘曹’，
        age： 18
        hobby ： basketball
    }
    const info: a = b ----不报错，官网称之为 ‘新鲜感’检测
    ```

    

- 可选参数：?  等于  对应类型 | undefined

  ```javascript
  const a ?:number = ..   ---> a就是 number | undefined
  ```

- 参数的默认值： x =100

  1. 有默认值的情况下， 参数的类型注解可以省略

  2. 有默认值的参数，是可以接受一个undefined的值

     ```typescript
     function foo（x：number，y=100）{}
     foo(10) ----->你要是不传第二个值，其默认传过去就是undefined
     foo(10,undefined)
     ```

- 剩下参数： ...args : number[]

  ```javascript
  function foo(...arg: (string| nubmer)[]) {}
  foo(123,321)
  ```

  





### 2.4. 函数的重载使用

- 重载签名
- 重载实现（通用函数）
  - 不能被调用

```javascript
function addN（arg1：number，arg2：number）{
	return arg1+arg2
}
function addS(arg1:string, arg2:string) {
	reutnr arg1+arg2
}
---------代码重复， 怎么封装

直接联合类型不行，可以类型缩小可以但这也太麻烦了
function addS(arg1:string | number, arg2:string |number) {
	reutnr arg1+arg2 --- 不行
}

重载使用:可以 使用过程
// 1. 先编写重载签名
function addN（arg1：number，arg2：number）:number
function addS(arg1:string, arg2:string) :string
// 2. 编写通用函数
function add(arg1:any, arg2:any):any {
    return arg1 + arg2
}
注意通用函数不能被调用
add（‘aa',11) --报错	
```



- 当特定情况，联合类型可以使用时

  - 重载 和 联合类型 的选择：

  - 能使用联合类型尽量使用联合类型

    - 当使用的某个方法，其这个方法在传入的数据里面都有 则可以使用联合类型

    ```javascript
    // 普通函数实现 
    function getLength(arg) {
    	return arg.length --因为arg是any类型，调用时不知道是什么类型，所以不要这样做
    }
    
    // 重载
    function getLength(arg：string) :number
    function getLength(arg:nubmer):number
    function getLength(arg) { return arg.length}
    
    // 因为这里传入的数据类型(如下的string和ary【】） 都有相关数据的方法（如.Length），所以可以使用联合类型
    function getLength(arg:string | any[]) {reutnr arg.length}
    
    // 鸭子类型实现: 为什么可以使用，因为传入数据，当使用其方法时 则其是个对象，里面只要有length就可以
    function getLength(arg:{length:number}) {return arg.length}
    getLength（'aaaa')
    getLength（{name：’why‘，length：100}） ----》 对象且有length则就可以符合鸭子类型
    
    ----- 故提示： 要是联合类型可以使用，先使用鸭子类型试试
    ```

    




### 2.5. 函数中的this的绑定问题

- 默认this是any类型

- tsc --init

  - 会生成一个tsconfig.json

  - 文件里面有 noImplicitThis 要是为true（默认为false）， this在上下文不能正确推导的情况下， 必须明确的指定（any或其他模糊类型不行）

    ```javascript
    // 以下处于tsconfig.json的‘noImplicitThis’ ： true的情况下
    // 有上下文
    const obj = {
    	name："cao“，
    	fn: function(){
    		clg(this.name) ---这个this有目前的上下文
    	}
    }
    这是要看obj.fn是怎么调用的
    obj.fn() ----- 则会对this进行上下文推导，为{name：string，fn：()=>void}
    obj.call({}) ----- 有上下文推导，故依旧是{name：string，fn：()=>void}
    
    
    
    // 没有上下文
    问题： 要是普通函数里面的this
    function foo（）{
    	clg(this)  ---- 则报错
    }
    
    ```

  - 解决：方式一

    - 作为第一个参数，并且名字必须加this

    - 后续传入的参数是从第二个开始， 编译出来的代码，this类型会被抹除

      ```javascript
      function foo( this:{name:string}, info:{name:stirng }){
      	clg(this, info)
      }
      foo.call({name:"why"}, {name: 'kobe'})
      这是 this的类型不是any 而是{name:string}
      
      
      
      const obj = {
      	name："cao“，
      	fn: function(this：{}){
      		clg(this.name) ---这个this有目前的上下文
      	}
      }
      obj.call({}) this为{}，因为this里面没有name所以报错
      解决
      把	fn: function(this：{}){ 改为	fn: function(){ 目的：让其进行上下文推导就行
      ```

  - 解决方式二：

    -  noImplicitThis 设置为false

  

  



### 2.6. this相关内置工具, 可以全局使用

- ThisParameterType

  - 拿到this

- OmitThisParameter

  - 删除this参数类型，剩下的函数类型

  ```javascript
  function foo(this:{name: string}, info: {name: string}) {
  	clg(this,info)
  }
  type Ty = typeof foo
  type useTPT = ThisParameterType<Ty>   ---- useTPT的类型是{name: string}
  
  type useOTP = ThisParameterType<Ty>  ---- useOTP的类型为 （info：{name：string}） =》 void
  ```

  

- ThisType

  - 给this绑定一个上下文：让其可以推导

    ```javascript
    interface IA {
    	name:string
    	age: number
    }
    interface IB {
    	state: IA
    	eating: () => void
    }
    
    
    // 不使用thisType出现的问题
    const store: IB = {
    	state: {
    		name:'why',
    		age:18
    	},
    	eating: function(this: IA){
    		clg(this.state.name) -- 写的太多，对比下面使用了thisType
    	}
    }
    store.eating.call(store.state)
    
    // 使用thisType
    const store: IB & ThisType<IA> = {
    	state: {
    		name:'why',
    		age:18
    	},
    
    	eating: function(){
    		clg(this.name)
    	}
    }
    store.eating.call(store.state)
    
    ```

    







