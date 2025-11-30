# 一. TypeScript内容扩展

### 1.1. 模块和命令空间

#### 1.1.1. 模块

- 模块化

  - JS使用的最多是ES Module 即import / export语法

  - TS也是

  - 实现模块化

    - 添加 export {} 这一行代码就行

    - 单独导出，需要使用type前缀，表面被导入的是一个类型

      ```typescript
      type.ts
      export interface IP {
          name:sting
          age:number
      }
      export type IdType = number | string
      
      -----------------------------------
      index.ts
      // 导入的是类型，推荐添加type关键字
      // 写法一
      import {type IP, type IdType} from './type'
      // 写法二
      import type {IP,IdType} from './type'
      const id:IdType = 111
      ```

      - 添加type作用
        - 这些可以让非TS编译器如babel，swc或esbuild知道什么样的导入可以被安全移除（因为要编译为js才能运行而js不需要这些类型，则import哪一行代码会删除，从而提高效率）
        - babel作用
          - ES6代码 => ES5
          - TS => JS

- 非模块化 即 该文件中没有export{}

  - 该文件会被当一个脚本，而不是模块
  - 里面的变量和类型会被声明在共享的全局作用域



#### 1.1.2. 命令空间 namespace

- 在TS还没有ES Module时为了实现模块化的工具，以来防止一些命令冲突的问题
- 但命名空间依旧有时可以用到

- 使用

  ```typescript
  a.ts
  export namespace Time {  -- 要想其他文件使用到Time里面的属性，里面的属性也要export导出
  	export function ft(){
  		clg
  	}
  	export const name = 'time'
  }
  
  ----------------------------------------------
  index.ts
  import type {Time} from 'a.ts'
  Time.ft()
  Time.name
  没有export {}
  ```
  
  



### 1.2. 类型查找

- 比如

  ```typescript
  const imgEL = document.getElementById('image') as HTMLImageElement
  ```

  - HTMLImageElement这个类型来自哪里

- ts对类型的管理和查找规则： .d.ts文件

  - 平时编写的ts代码是 .ts文件
  - 而 .d.ts文件： 它用来做 类型的声明（declare），叫 类型声明（Type Declaration） 或 类型定义（Type Definite）文件

- 怎么查找

  - 内置类型声明； 即点击上面案例的HTMLImageElement 就会进入对应的.d.ts文件中
  - 外部定义类型声明，然后引入  ---- 第三方库
  - 要是上面两种方法都不行就 自己定义类型声明，即编写类型声明代码在自己创建的.d.ts文件中





### 1.3. 通过webpack实现ts的编译与运行在浏览器中

- 执行的命令

  - npm install webpack -webpack-cli -D
  - npm install ts-loader --save-dev
  - tsc --init
  - npm install html-webpack-plugin --save-dev

- 创建src文件夹，并加上index.tsc

- 创建index.html 该文件和src并列

  -  `html-webpack-plugin` 找不到用作模板的 `index.html` 文件。

- 安装后创建webpack.config.js  ----------- 之前vue和react不用因为，他们帮你创了（webpack内置在vue或vite脚手架里面）

  - 配置

    - npm install webpack-dev-server -D   开启本地服务

    ```javascript
    webpack.config.js
    const path = require('path')
    const HTMLWebPackPlugin = require('html-webpack-plugin')
    module.exports = {
        mode:'development',
        entry:'./src/index.ts',
        output: {
            path: path.resolve(__dirname, './dist'),
            filename: 'bundle.js'
        }, 
        resolve: {
            extensions:['.ts','.js','.cjs','.json']
        },
        devServer：{}，
        module:{
            rules:[
                {
                    test:/\.ts$/,
                    loader:'ts-loader'
                }
            ]
        },
        plugins:[
            new HTMLWebPackPlugin({
                template:'./index.html'
            })
        ]
    }
    ```

  - package.json

    ```javascript
    'scripts':{
    	'serve': 'webpack serve'
    }
    ```

  - 运行 npm run serve





### 1.4. tsconfig配置文件

#### 1.4.1. 两个作用（和jsconfig一样）

1. 让TypeScript Compiler编译时，知道如何编译和类型检测
   - 如：是否允许不明确的this 、将ts代码编译成什么版本的js代码
2. 让编译器（如vscode）正确识别JS代码，并进行友好提示，类型错误检测

3. 编译时的作用
   - 当tsc命令没有输入其他文件参数，则编译器由当前目录向父级目录寻找tsconfig文件目录
   - 当输入了，则tsconfig文件会被忽略
   - 要是使用webpack的ts-loader进行打包，其会自动读取tsconfig文件，根据配置编译ts代码





#### 1.4.2. 里面属性的了解

- 详细了解，可以官网：http://www.typescriptlang.org/tsconfig

1. complierOptions

   1. target和lib

      - 通过里面 target和lib来决定那些内置类型声明可以使用（了解）

        - "target"：es2015 和  "lib":["DOM"]
          - 配置值：看 
        - 建议不要修改，使用默认就行

   2. target

      - 转为的目标代码，无论其值是什么，babel都会对ts代码进行转换

   3. module

      - 使用的模块化，commonJS还是ESModule
      - 无论使用什么，babel最终还是会按babel内置的模式转换

   4. strict

      - 是否严格模式

   5. allowJS

      - 是否允许JS代码

   6. JSX

      - 值默认是："preserve"
      - 是否转换目标代码后，原来代码要不要保持

   7. importHelpers

      - 不要因为某个文件引入一个库，就下载一个库
      - 而是多个文件引用一个已经下载的库

   8. moduleResolution

      - 值默认："node"
      - import什么文件时，有其查找规则

   9. skipLibCheck

      - 默认是:"true"
      - 作用：当未另一个使用的文件所使用的类型和你正在使用的类型冲突，它会跳过未使用文件的类型

   10. esModuleInterop

       - 让ESModule和commonJS相互调用

   11. allowSyntheticeDefaultImports

       - 是否允许 import react from “react” 这种方式 等于 import * as react from “react”

   12. sourceMap

       - 是否生成sourcemap文件--- 映射文件(xx.map)

   13. baseUrl: "." 和paths一起看

   14. paths  {

       - "@/*": ["src"/ *]

       }

   15. lib
       - 指定需要使用的库
       - ["dom","esnext"]

2. files

   - 编写一个数组，指定项目包括哪些文件
   - 适合项目中文件少时使用

3. include

   - 编写一个数组，指定项目中包括哪些文件，和file作用一样
   - 默认匹配根目录（src）下所以文件
   - 如"include":["src/* * /*", "type/* * */ *"]

4. exclue

   - 数组：指定从include中排除那些文件

5. 其他配置选项：vue和react项目在解析





### 1.5. 三种类型声明方式

1. 有个就会根据我安装的第三方库自动配置对应类型声明文件 的工具
   - npx typesync

2. 通过社区的一个公有库Definitely Typed找到并安装对应的类型声明文件
   - 该库的github： https://github.com/DefinitelyTyped/DefinitelyTyped
     - 直接去该库里面： https://www.npmjs.com/~types
       - 找到比如react的类型声明，会让你执行 npm i @type/react --save-dev
3. 自定义类型声明文件



### 1.6. 第三方库配置配置 类型声明文件

- 否则当你npm i axios ,然后import axios from ’axios‘ 到对应ts文件中，会不识别而报错
- 解决：需要类型声明方式





### 1.7. 自定义声明

- 需要这样做的情况

  - 情况一： 使用的第三方库是个纯的JavaScript库， 没有对应的声明文件如lodash

  - 情况二：为了使一些类型声明代码可以在其他地方直接进行使用

  - 情况三： 图片模块ts也识别不了

  - 情况四： 当是CDN引入（比如JQuery）： 需要使用declare 和 namespace（命名空间）

    - 这种情况还要在webpack.config.js里面配置，点击官网，然后复制粘贴： https://webpack.js.org/guides/asset-management/#loading-images

      - 或 复制粘贴下面代码到那个文件中

        ```javascript
         module: {
             rules: [
               {
                 test: /\.css$/i,
                 use: ['style-loader', 'css-loader'],
               },
              {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
              },
             ],
        ```

        

  - 对应代码

  ```typescript
  cao.d.ts
  // 情况二
  declare let wName: string
  declare function wFoo():void
  declare class Person {
      name: string
      constructor(name:string){
          this.name=name
      }
  }
  
  // 情况三
  declare module "*.png"
  declare module "*.svg"
  declare module "*.jpeg"
  declare module "*.jpe"
  
  // 情况四：声明成模块不合适
  // 解决： 声明命名空间
  declare namespace ${
      export function ajax(setting:any):any
  }
  
  
  --------------------------------------------
  index.ts
  // 情况三
  import mjlImg from './img/mjlImg.png' --- 声明后就不会报错
  // 情况四
  //from ”JQuery“ 不行，因为都没有这个模块
      	
  
  // 情况二
  let wName = 'mjlcode'
  function wFoo(){
      clg
  }
  const p = new Person('why')
  
  // 情况四：使用命名空间
  $.ajax({
      url:'url',
      successs: function(res:any){
          clg
      }
  })
  
  -----------------------------------------------------
  index.html
  // 情况四
  ......
  <script src="cdn导入JQuery的url"></script>
  .....
  ```

  









# 二. axios的二次封装

- npm i axios
- 里面有ts类型声明，所以不用自定义类型声明

### 2.0 所有项目的开始 - 先设置好项目目录

如这里

- serve
  - config  -- 配置baseurl那些
  - modules  --- 每次请求的代码，使用url
  - request  --- 封装axios类那些代码
  - index.ts  --  创建实例的代码，使用baseurl
- 解释：baseurl和url不一样
  - 当发送请求时url会附加到baseurl后面
  - 创建实例不会发送请求



### 2.1. 基本封装

```javascript
import axios from "axios"
import type {AxiosInstance,AxiosRequestConfig} from "axios"

class HYRequest {
  instance:AxiosInstance
  constructor(config:AxiosRequestConfig) {
    this.instance = axios.create(config)
  }
  request(config:AxiosRequestConfig){
    return this.instance(config)
  }
}
```

- 解释AxiosInstance,AxiosRequestConfig怎么知道的
  - AxiosInstance：鼠标悬浮create，它会有提示返回的类型
  - AxiosRequestConfig：ctrl+点击create，里面会有config：？是什么类型
    - 本来是config?: CreateAxiosDefaults，但要找到是interface定义 且 没有继承什么接口（extends）的接口
    - 故再点击CreateAxiosDefaults发现 export interface AxiosDefaults<D = any> extends Omit<AxiosRequestConfig<D>
    - 因为继承了，故点击继承的父接口AxiosRequestConfig
    - export interface AxiosRequestConfig<D = any> 没有继承故选用AxiosRequestConfig但类型



### 2.2. 拦截器封装

#### 3种拦截器

1. 构造时拦截

   ```typescript
   class HYRequest {
     instance:AxiosInstance
     constructor(config:HYRequestConfig) {
       this.instance = axios.create(config)
       // 构造时拦截
       this.instance.interceptors.request.use(config =>{
         console.log('全局请求成功')
         return config
       },err => {
         console.log('全局请求失败')
         return Promise.reject(err)
       })
       this.instance.interceptors.response.use(res => {
         console.log('全局响应成功')
         return res.data
       },err => {
         console.log('全局响应失败')
         return Promise.reject(err)
       })
   ```

   

2. 创建实例是拦截

   ```typescript
   class HYRequest {
     instance:AxiosInstance
     constructor(config:HYRequestConfig) {
         .......
     } 
       创建实例是拦截
       this.instance.interceptors.request.use( // 传入两个函数（即requestSuccessFn和requestFailureFn）
         config.interceptors?.requestSuccessFn,
         config.interceptors?.requestFailureFn
       )
       this.instance.interceptors.response.use(
         config.interceptors?.responseSuccessFn,
         config.interceptors?.responseFailureFn
       )
     }
     
   --------------------------
   创建实例代码
   export const HYRequest2 = new HYRequest({
     baseURL: 'http://codercba.com:1888/api',
     timeout:TIME_OUT,
     interceptors:{
       requestSuccessFn:config=>{
         console.log('1888局部请求成功')
         return config
       },
       requestFailureFn:err=>{
         console.log('1888局部请求失败')
         return Promise.reject(err)
       },
       responseSuccessFn:res=>{
         console.log('1888局部响应成功')
         return res
       },
       responseFailureFn:err=>{
         console.log('1888局部响应失败')
         return Promise.reject(err)
       }
     }
   })
   ```

   

3. 发送请求时拦截

   ```typescript
   class HYRequest {
     instance:AxiosInstance
   	.......
       
    // 发送请求时拦截
     request<T = any>(config:HYRequestConfig<T>){
       // 对请求数据拦截
       if(config.interceptors?.requestSuccessFn){
         config = config.interceptors.requestSuccessFn(config as InternalAxiosRequestConfig)
       }
     
       // 不需要对请求失败数据拦截，因为要是失败了前面的构造拦截和实例拦截会报错，要是没报错，这里设置失败拦截是多余的
     	//if(config.interceptors?.requestFailureFn){
       //  config.interceptors.requestFailureFn(config as InternalAxiosRequestConfig)
       //}
       
       // 对请求数据拦截
       return new Promise<T>((resolve,reject)=>{
         this.instance.request<any,T>(config).then(res=>{
           if(config.interceptors?.responseSuccessFn){
             res = config.interceptors.responseSuccessFn(res)
           }
           resolve(res)
         }).catch(err=>{
           reject(err)
         })
       })        
     }
   }
   
   ------------------------
   请求代码
   HYRequest2.request<detailInfosData>({
     url:'/detail/infos',
     params:{
       houseId:44173741
     },
     interceptors:{
       requestSuccessFn:config=>{
         console.log('/detail/infos请求成功')
         return config
       },
      responseSuccessFn:res=>{
         console.log('/detail/infos响应成功')
         return res
       }
     // 不需要失败返回的代码，上面有解释，总结就是多余
     }
   }).then(res=>{
     console.log("/detail/infos",res)
     console.log(res.data,res._id)
     console.log(res.errcode,res.errmsg)
   })
   ```

   



#### 问题1：下面的的config.interceptors?.requestSuccessFn,  报错

```javascript
class HYRequest {
  instance:AxiosInstance
  constructor(config:HYRequestConfig) {
 	....
    this.instance.interceptors.request.use( -- 传入的是两个自定义的函数，ctrl+点击use会看到里面规定了这两个函数的类型
      config.interceptors?.requestSuccessFn, --- 报错
      config.interceptors?.requestFailureFn
    )
    this.instance.interceptors.response.use(
      config.interceptors?.responseSuccessFn,
      config.interceptors?.responseFailureFn
    )
}	
```

##### 解决步骤

1. 鼠标放在这个问题代码，会有悬浮提示

2. 悬浮提示说this.instance.interceptors.request.use这个函数只能传入InternalAxiosRequestConfig，而非 AxiosRequestConfig

   - 或者ctrl+点击上面use，会看见

     ```javascript
     export class Axios {
       constructor(config?: AxiosRequestConfig);
       defaults: AxiosDefaults;
       interceptors: {
         request: AxiosInterceptorManager<InternalAxiosRequestConfig>;
         response: AxiosInterceptorManager<AxiosResponse>;
       };
       ...
     ```
     
     - ​    request: AxiosInterceptorManager< InternalAxiosRequestConfig >;  这里说明了interceptors的request和response类型

3. 而你自定义类型HYRequestConfig中设置传入的函数是AxiosRequestConfig

   ```typescript
   interface HYInterceptors{
     //requestSuccessFn?: (config: AxiosRequestConfig) => AxiosRequestConfig 这里不是AxiosRequestConfig类型而是InternalAxiosRequestConfig
     requestSuccessFn?: (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig 
     .....
   }
   export interface HYRequestConfig extends AxiosRequestConfig{
     interceptors?:HYInterceptors
   }
   ```


##### 下面代码的作用：

```typescript
    this.instance.interceptors.request.use( -- 传入的是两个自定义的函数，ctrl+点击use会看到里面规定了这两个函数的类型
      config.interceptors?.requestSuccessFn, --- 报错
      config.interceptors?.requestFailureFn
    )
    this.instance.interceptors.response.use(
      config.interceptors?.responseSuccessFn,
      config.interceptors?.responseFailureFn
    )
```

1. 看看config有没有interceptors再选择添加
2. this.instance.interceptors.request.use这个函数可以帮你判断执行成功还是失败，要是成功则requestFailureFn不会执行

3. ?的作用如同在外面包裹了一层if判断（即if(config.interceptors){...}），这样就不会影响到其他实例



#### 问题2：

```typescript
  request(config:HYRequestConfig ){
    if(config.interceptors?.requestSuccessFn){
      config = config.interceptors.requestSuccessFn(config as InternalAxiosRequestConfig) --这里必须要config as InternalAxiosRequestConfig，没有 as InternalAxiosRequestConfig就报错
    }
```

- 原因就是问题1的问题
- 解决方式就是类型缩小（即类型断言as）



### 问题3：不理解下面代码

```typescript
  request<T = any>(config:HYRequestConfig<T>){
    if(config.interceptors?.requestSuccessFn){
      config = config.interceptors.requestSuccessFn(config as InternalAxiosRequestConfig)
    }
      
	  ......
  }
```

- 为什么不能想上面一样设置拦截器
  -   即this.instance.interceptors.request.use(config.interceptors?.requestSuccessFn,config.interceptors?.requestFailureFn)

- 解释为什么不行
  - 在你提供的场景中，这个 `use` 方法是在 `request` 方法内部调用的。这意味着：
    1. **拦截器会不断累积**：每次调用 `request` 方法（也就是每发送一次请求），你都会向 Axios 实例注册一个新的拦截器。如果你发送了10次请求，就会有10个拦截器被添加进去，并且它们不会自动被移除。
    2. **错误的拦截作用域**：当第10次请求发出时，不仅为这次请求新添加的拦截器会执行，前面9次请求添加的拦截器也同样会执行

- 而上面可以，因为
  - 因为它完全绕开了 `interceptors.use()` 的注册机制，实现了真正的“单次请求拦截”

| 特性         | `this.instance.interceptors.request.use()` | `if(...) { config = fn(config) }` |
| :----------- | :----------------------------------------- | :-------------------------------- |
| **作用域**   | 全局性，对所有后续请求生效                 | 局部性，仅对当前单次请求生效      |
| **执行方式** | 注册一个函数，由 Axios 在内部调用          | 直接、立即执行函数                |
| **副作用**   | 会在 Axios 实例上累积拦截器                | 无副作用，不改变 Axios 实例       |
| **适用场景** | 设置全局、持久的拦截逻辑                   | 实现单次、动态的请求前处理        |





### 2.3. 返回值类型泛型处理

##### 问题1

```javascript
HYRequest2.request<detailInfosData>({
  url:'/detail/infos',
  params:{
    houseId:44173741
  }
}).then(res=>{
  console.log("/detail/infos",res)
})
```

- res的类型是unknown
- 解决

```javascript
request<T = any>(config:HYRequestConfig<T>){ -- 悬浮request看提示，故知道可以使用泛型<T>决定返回值类型
	return new Promise<T>((resolve,reject)=>{
        。。。。。
})     
```

##### 问题2

```typescript
request<T = any>(config:HYRequestConfig){
	......
    // 对相应数据拦截
    return new Promise<T>((resolve,reject)=>{
      this.instance.request(config).then(res=>{ -- 问题1： res类型不是T
        if(config.interceptors?.responseSuccessFn){
          res = config.interceptors.responseSuccessFn(res) ---问题2： res报错
        }
        resolve(res)
      }).catch(err=>{
        reject(err)
      })
    })   
}
```

- 解决问题1：

  - 悬浮request看提示，其其返回值是axiosResponce，故res是axiosResponse而不是T
  - ctrl + 点击request发现
    - request<T = any, R = AxiosResponse<T>, D = any>(config: AxiosRequestConfig<D>): Promise<R>;

  - 解决：自定义其类型

    ```typescript
     this.instance.request<any,T>(config).then(res=>{ 
    ```

- 解决问题2

  - 找到你问题

    - 悬浮res，发现是类型错误

    - 因为res变为了T，

      ```typescript
      interface HYInterceptors{
        requestSuccessFn?: (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig 
        requestFailureFn?: (err:any) => any
        responseSuccessFn?: (res:AxiosResponse) => AxiosResponse
        responseFailureFn?: (res:any) => any
      }
      ```

      - 这里 responseSuccessFn?: (res:AxiosResponse) => AxiosResponse 规定了res类型为AxiosResponse

  - 解决

    - 修改类型定义，使用泛型

    ```typescript
    interface HYInterceptors<T>{
      responseSuccessFn?: (res:T) => T
      。。。。。
    }
    export interface HYRequestConfig<T= AxiosResponse> extends AxiosRequestConfig{
      interceptors?:HYInterceptors<T>
    }
    ```

    - request请求

      - config:HYRequestConfig< T >

      ```typescript
        request<T = any>(config:HYRequestConfig<T>){ 
          // 对相应数据拦截
          return new Promise<T>((resolve,reject)=>{
            this.instance.request<any,T>(config).then(res=>{
              if(config.interceptors?.responseSuccessFn){
                res = config.interceptors.responseSuccessFn(res)
              }
              resolve(res)
            }).catch(err=>{
              reject(err)
            })
          })   
        }
      ```

      

### 2.4. 添加其他请求

```typescript
  get<T = any>(config:HYRequestConfig<T>){
    return this.request<T>(config)
  }

  post<T = any>(config:HYRequestConfig<T>){
    return this.request<T>(config)
  }

  delete<T = any>(config:HYRequestConfig<T>){
    return this.request<T>(config)
  }

  patch<T = any>(config:HYRequestConfig<T>){
    return this.request<T>(config)
  }
```







# 三。 类型工具和体操

type xx<T,A> 把其当成函数就行，T，A就是传入的参数

别问是不是巧合，发明人都是基于已知知识来创建的

### 3.1. 条件类型

- 概念
  - 根据输入的值的类型来决定输出的值的类型

- 使用

  - 类似于三元元素符： SomeType extends OtherType ？ tureType : FalseType

    ```typescript
    函数重载
    function sum(n1:number, n2:number):number
    functino sum(n1:string, n2:string):string
    function sum(n1,n2){return n1+n2}
    
    条件类型 实现一行代码 替代 重载3行的前两行 
    function sum<T extends number | string>(n1:T, n2:T):T extends number?number : string
    function sum(n1,n2){return n1+n2}
    ```

    

- infer

  ```typescript
  type CalcFNType = (n1:number,n2:string) =>number
  function foo() {return 'abc'}
  获取一个函数的返回值类型（注意是类型）
  方法一： 通过 内置工具(ReturnType)
  type getCalcType = ReturnType<CalcFnType> -- 悬浮是number
  type getFooType = ReturnType<typeof foo>
                               
  方法二：自己实现（要使用infer），类型体操就是这样做
  type MyReturnType<T extends (...args:any[]) => any> = T extends (...args:any[]) => infer R?R:never
  never则等于丢弃
  type getCalcType = MyReturnType<CalcFnType>
  ```

  - T extends (...args:any[]) => infer R ? R : never

    - `infer R` 的意思是「在这个位置推断出一个类型变量 R」；

    - 如果能成功匹配，就提取函数的返回值类型；

    - 如果 `T` 不是函数类型，就返回 `never`（丢弃）

- 分发:

  ```typescript
  type toA<T> = T[]  ---- toA是自定义
  type NumArray = tA<number>  -- 悬浮NumArray是number[]
  type NumAStr = toA(number | string)  -- 问题：悬浮是（string | number）[]而不是number[]|string[]
  
  解决：当泛型中使用条件类型，如果传入一个联合类型，就会变为分发
  type toA<T> = T extends any? T[] :never  --解释：1.T extends any为true的条件是T是string、number、boolean
  												2.要是是联合，则以及遍历number和stirng得到number[]|string[]
  ```

  





### 3.2. 类型工具的使用

- Partial

  - 全变为可选属性

    ```typescript
    interface IKun {
    	name: string
    	age:number
    	slogan?:string
    }
    
    使用Partial
    type usePartial = Partial<IKun>
    
    类型体操
    type HYPartial<T> = {
    	[P in keyof T]?:T[P]
    }
    type hyIKun = HYPartial<IKun>  
    即interface IKun {
    	name？: string
    	age？:number
    	slogan？:string
    }
    ```

- Required

  - 全变为必填属性

    ```typescript
    interface IKun {
    	name: string
    	age:number
    	slogan?:string
    }
    
    使用Required
    type ikun = Required<IKun>
    
    类型体操
    type HYRequired<T> = {
    	[P in keyof T]-?:T[P]
    }
    type hyIKun = HYReadonly<IKun>  
    ```

- Readonly

  - 全变为只读属性

    ```typescript
    interface IKun {
    	name: string
    	age:number
    	slogan?:string
    }
    
    使用Partial
    type ikun = Readonly<IKun>
    
    类型体操
    type HYReadonly<T> = {
    	[P in keyof T]?:T[P]
    }
    type hyIKun = HYReadonly<IKun>  
    ```

- Record

  - 用于构造一个对象类型，它所有key（键）都是keys类型，所有value（值）都是type类型

    ```typescript
    interface IPerson {
    	age:string
    	name:string
    }
    type CityType = '上海'|'洛杉矶'
    使用Record实现
    type useR = Record<CityType,IPerson>
    
    useR的类型为 
    {
        "上海"：IPerson
        "洛杉矶"：IPerson
    }
    
    类型体操实现（即自己实现）：
    	额外知识点： 
        1. type keys = keyof IPerson // string|string
    	2. type anys = keyof any // number|string|symbol
    	所以要是下面的keys extends keyof any的keys(即CityType)是boolean类型就会报错
    
    type HYRecord<keys extends keyof any,T> = {
        [P in keys]: T
    }
    type useHY = HYRecord<CityType,IPerson>
    ```

- Pick

  - 选出一个类型中需要的类型

    ```typescript
    interface IKun {
    	name: string
    	age:number
    	slogan?:string
    }
    
    // Pick实现
    type ikuns = Pick<IKun, 'name'|'slogan'>
    悬浮ikun类型：
    {
    	name: string
    	slogan?:string
    }
    
    // 类型体操（自己实现）
    type HYPcik<T, K extends keyof T> ={  ---- keyof T//'string'|'number'|'string'
    	[P in K]:T[P]
    }
    type ikuns = HYPick<IKun, 'name'|'slogan'>
    ```

- Omit

  - 和key相反：排除

    ```typescript
    interface IKun {
    	name: string
    	age:number
    	slogan?:string
    }
    
    // Pick实现
    type ikuns = Omit<IKun, 'name'|'slogan'>
    悬浮ikun类型：
    {
    	age:number
    }
    
    // 类型体操（自己实现）
    type HYOmit<T, K extends keyof T> ={  ---- keyof T//'string'|'number'|'string'
    	[P in keyof T as P extends K ? never:P]:T[P]  -- 条件类型要是never，等于丢弃这个类型，注意这里的多个P不能改
    }
    type ikuns = HYOmit<IKun, 'name'|'slogan'>
    ```

- Exclude

  - 作用于联合类型,作用排除属性

    ```typescript
    type IKun = 'sing'|'dance'|'rap'
    使用Exclude
    type IKuns = Exclude<IKun, 'rap'>  ---> type IKuns = 'sing'|'dance'
    
    //类型体操
    type HYExclude<T,E> = T extends E?never:T
    type IKuns = HYExclude<IKun, 'rap'>
    ```

    

- Extract

  - 作用于联合类型，抽取

    ```typescript
    type IKun = 'sing'|'dance'|'rap'
    使用Exclude
    type IKuns = Extract<IKun, 'rap'>  ---> type IKuns = 'rap'
    
    //类型体操
    type HYExclude<T,E> = T extends E?T:never
    type IKuns = HYExtract<IKun, 'rap'>
    ```

- NonNullable

  - 作用于联合类型，排除所有的null和undefined类型

    ```typescript
    type IKun = 'sing'|'dance'|'rap'|null|undefined
    使用
    type IKuns = NonNullable<IKun, 'rap'>  ---> type IKuns = 'sing'|'dance'|'rap'
    
    //类型体操
    type HYNullable<T> = T extends null|undefined ?never:T
    type IKuns = HYNullable<IKun, 'rap'>
    ```

- InstanceType

  - 用于构造一个由所有Type的构造函数的实例类型组成的类型
    - 先看最下面关于函数和构造函数的解释
  
  
  ```typescript
  class Person {}
  Person 作为值使用 → 构造函数；即new Person（）
  Person 作为类型使用 → 实例类型；
  typeof Person → 构造函数的类型
  
  
  typeof Person 
  悬浮是class Person，这里指的是构造函数的类型，即 new （...args:any)=>new 这个的类型是class Perosn
  
  记住：new (...args:any[])=>any就是构造函数的类型
  
  type HYP = InstanceType<typeof Person> 
  拿到的是Person,这里是构造函数创建出来的实例对象的类型，即const P：HYP = new  Person（）悬浮P上面的类型
                          
  使用场景
  通过创建实例的工具函数会用到
  function factory<T extends new (...args:any[])=>any >(ctor: T): InstanceType<T> {
      return new ctor  --->返回实例
  }
  const p3 = factory（Person) ---- 传入类，让其帮你构建实例
  
  ------------------------
  通过类型体操实现InstanceType
  type HYInstanceType<T extends new (...args: any[]) => any> = T extends new (...args: any[]) => infer R?R:never
  ```

  - T extends new (...args:any[])=>any 即 T必须是个构造函数（即上面的Person），不是构造函创建出来的实例（即P)

    - `new (...args:any[])=>any` ✅ 表示**构造函数类型**；

      所以 `T` 必须是一个**类的构造函数**，例如 `typeof Person`；

      而不是 `Person` 实例对象；

      `P = new Person()` 是实例，不符合这个类型约束

  - `T extends new (...args: any[]) => infer R`：R ? never
  
    - 表示如果 `T` 是构造函数，那么推断出它的返回类型（实例类型）`R`； 
      - 然后？R  表示 返回其返回类型
  
    - 如果不是构造函数，就返回 `never`
  
  - `new (...args:any[])=>any 解释 （函数和构造函数的解释）
  
    - 普通函数类型用的是：`(...args: any[]) => any`
  
      - type Fn = (...args: any[]) => any;
  
        - 参数：任意数量
  
          每个参数：任何类型
  
          返回值：任何类型（即 any）
  
      - function f() {}
  
    - **能用 `new` 调用的函数类型**用的是：`new (...args: any[]) => any`
  
      - “调用 new 后返回一个 Person 实例的函数”
  
      - type Constructor = new (...args: any[]) => any;
  
        - “这是一个构造函数类型。
           无论它被 new 时传入什么参数，都可以。
           new 之后得到的实例类型也随便是什么（any）。
  
      - class A {}
  
        ```javascript
        再详细解释下
        class Person {
          constructor(name: string) {}
        }
        Person 的构造函数类型就是：
        new (name: string) => Person
        因为它符合：
        new (...args: any[]) => any
        所以
        const C: Constructor = Person; // ✔ 合法
        ```
  
    - ...args: any[] 解释
  
      - `args` 是一个数组
      - 数组里的每一项都是 `any`
      - 参数数量无限制
      - 解构args这个每一项类型不限的数组
        - 即...args:any[] 等同于 第一个参数：any，第二个参数：any，参数不限
  
      - 即new C("hello", 123, true)
