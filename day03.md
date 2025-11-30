# 一. TypeScript面向对象

### 历史 

- ES5之前都是通过函数和原型链来实现类和继承
- ES6才通过class来实现
- 而TS作为JS的超集，也可以使用

### 现状

- 虽然React和Vue都推荐使用函数式编程
- 但封装某些业务，类具有更加强大封装性



### 1.0.1. 类的定义和继承

```javascript
class Person {
	name: string
	age: number
	constructor(name: string, age: number) { --- 构造函数帮name和age初始化，否则会报错
		this.name = name
		this.age = age
	}
}
```





### 1.0.2. 类中成员的修饰符 (day02)

- puble

  - 修饰任何地方都可以访问的属性或方法

- private

  - 修饰仅在同一类中才可以访问的属性或方法

  - 注意： 私有的属性用_ 开头

    ```typescript
    class Person {
    	private _name: string
    	....
    }
    ```

    

- protected

  - 修饰仅在类自身 或其子类中可访问的属性和方法


```javascript
class Person {
	protected name: string
	private age: number
	constructor(name: string, age: number) { --- 构造函数帮name和age初始化，否则会报错
		this.name = name
		this.age = age
	}
	private eating（）{
        clg
    }
}
const person = new Person('cao', 18)
```





### 1.1. readonly修饰符使用

```javascript
class Person {
	readonly name: string
	private age: number
	constructor(name: string, age: number) { --- 构造函数帮name和age初始化，否则会报错
		this.name = name
		this.age = age
	}
	private eating（）{
        clg
    }
}
const p = new Person('why',18)
p.name = 'cao' ------ 报错，只能读不可改
```







### 1.2. setter和getter  这两者一般和private结合使用

- 作用： 当你相对私有属性修改时，对属性的访问进行拦截操作

  ```typescript
  class Person {
  	readonly name: string
  	private _age: number
  	constructor(name: string, age: number) { --- 构造函数帮name和age初始化，否则会报错
  		this.name = name
  		this._age = age
  	}
  	private eating（）{
          clg
      }
  
  	// 拦截后判断是否合理的值，然后再修改
  	set age(newValue:number) {
          if(newValue >= 0 && newValue < 200) {
              this._age = newValue
          }
      }
  
  	get age() {
          return this._name
      }
  
  }
  const p = new Person('why',18)
  
  ```

  







### 1.3. 参数属性 =》 语法糖写法

- constructot（public name：string，private age：number）

```typescript
class Person {
	constructor(public name: string, private _age: number){里面什么都不用加}
	set age（newAge） {
		this._age = newAge
	}
	get age() {
		return this._age
	}
}
```





### 1.4. 抽象类和抽象方法

- 继承是多态的前提

  - 所以定义接口时，通过让调用者传入父类，通过多态来让调用方式灵活
  - 但是父类不需要对方法的实现，所以父类中定义的方法叫 抽象方法

- 抽象方法 -- 不同与接口

  - 必须在 抽象类 中

  - 抽象类是使用abstract声明的类

  - 特点

    - 抽象类不能被实例化（即 不能const xx = new XX（））

    - 抽象类可以包括抽象方法， 也可以有 实现体的方法

      ```typescript
      abstract class Person {
      	abstract getArea（）
      	abc（）{
      		
      	}
      }
      ```

    - 有抽象方法的类，必须是一个抽象类

    - 抽象方法必须被子类实现，否则该类是个抽象类

      ```typescript
      abstract class Shape {
      	abstract getArea（）：number
      }
      // 子类实现抽象方法
      class Circle extends Shape {
      	constructor(private _r:number) {
      		super() --- 拿到父类的属性
      	}
      	getArea（）{ ----- 实现抽象方法
      		reutrn xx
      	}
      } 
      
      class Rectangle extends Shape {
      	constructor(private _r:number) {
      		super() --- 拿到父类的属性
      	}
      	getArea（）{ ----- 实现抽象方法
      		reutrn xx
      	}
      } 
      
      function calcArea(shape: Shape) {
          clg
      }
      
      const circle = new Circle(10)
      const re = new Rectangle(20)
      calcArea(circle) -- circle传给function calcArea(shape: Shape)：父类 引入 指向子类对象
      calcArea(re)
      
      
      ```
      






### 1.5. TypeScript使用鸭子类型

- 解释：来自一个典故： 如果一只鸟，走起来像鸭子，游起来像，看起来也像，那他就是一只鸭子

  - 故 鸭子类型，只关系属性和行为， 不关心你具体是不是对应的类型

  ```typescript
  class Duck {
  	constructor(public name:string, public age:number) {}
  	running() {}
  }
  class Dird {
  	constructor(public name:string, public age:number) {}
  	running() {}
  }
  function print(p: duck) {
  	clg
  }
  print(new Duck('鸭子'，18))
  
  print(new Dird('狗'，18)) // 不报错
  const Duck：Duck = new Dird('鸟'， 18)// 也不报错
  export{}
  ```



### 额外知识补充 - 类的作用

1. 可以创建对应类的实例

2. 类本身可以作为这个实例的类型

   ```typescript
   const p:Person = new Person()
   ```

3. 类也可以当作 有一个构造签名的函数

   ```typescript
   function print(aa: new()=> void){}
   print(Person)
   ```

   





### 1.6. 对象类型的修饰符 (上面的修饰符在类中，这是在类型中)

- ？
  - 可选
- readonly
  - 制度，

```typescript
interface IPerson {
	name?: string
	readonly age ：number
}
或用type
type IPerson = {
    name?: string
	readonly age ：number

}

const p：IPerson = {
	name: 'why', --可以不写
	age: 1.88
}
p.age = 2 ----报错，不可以修改
```







### 1.7. 索引签名

- 解释： 你不能提前知道一个类型里的所有属性的名字，但知道这些值的特征

  - 则可用索引签名来描述这些特征

- 基本使用

  ```typescript
  interface IC {
  	// 两个特征
  	[i: number]: any
  	length: number --- 而这个特征每个数组都有
  } 
  function print(ic: IC) {
      for(let.....) {
          clg(tuple[i]) --- 对应[i:number]:any
      }
  }
  const tuple: [string,number]=['why',1.8] --- 为什么string不是index：number也可以，因为TS解析[0]会把其转为['0']
  ```

  

- 类型问题

  - 索引类型

  - 返回值类型

    ```typescript
    interface IT {
        // 返回值的类型的目的是告知通过索引去获取的值是什么类型
    	[index:nubmer]: string // string即是返回值类型
    }
    
    // 1.对应索引类型： [index:nubmer] : string
    const names:IT = ['abc', 'bca']
    
    // 2.索引签名：[index:string]:any  没有报错
    // 因为 [0]本来就会被TS解析为['0']在编译
    //const names:IT = ['abc', 'bca']
    
    // 3.[index: string]:string 会报错
    //const names:IT = ['abc', 'bca']
    // 解释： 严格字面量赋值检测
    // name['forEach'] 得到的是 function 而不是string
    //以及其他方法如 name['map/filter'] =>function
    ```

    

- 两个签名

  - 数字索引的返回值必须是字符串索引返回值的子类型

    ```typescript
    interface IT {
    	// 两个签名解决的问题：
    	// [index:number| string]: string ==> 报错,索引的类型不能使用联合类型，但返回值类型可以
    	// 解决
    	[index:number]: string
    	[key:string]: any
    	
    	数字索引的返回值必须是字符串索引返回值的子类型
    	// 原理：所有数字类型都是会转为字符串类型去获取对象中的内容
    	// [index:number]:number|string
    	// [key:string]:string --报错
    	// 但
    	// [index:string]:number|string
    	// [key:number]:string --正确
    }
    ```

    

  - 如果索引签名中有定义其他属性，则其他属性返回的类型必须符合string类型返回的属性

    ```typescript
    interface IT {
        [index:number]: string
    	[key:string]: string | number
    	aa：string -- 正确
    	bb：boolean --错误,因为不符合string类型返回的属性（即string | number）原因还是：所有数字类型都是会转为字符串类型去获取对象中的内容
    }
    const names:IT = ['abc','bca']
    name['aa']可以
    //但 name['bb'] boolean不符合
    ```

    



### 1.8. 接口的补充

- 继承特性

  - 作用

    1. 减少相同代码的重复编写
    2. 可以使用第三库里面的一些属性
       - 自定义一个接口，然后让这个接口继承第三方某个类型中所有的属性

    ```typescript
    interface IPerson{
    	name:string
    	age:number
    }
    interface IKun extends IPerson {
    	slogan: string
    }
    ```

    

- 可以类实现

  ```typescript
  interface IKun {
  	name: string
  	age: number
  	play:() => void
  }
  interface IT{
  	running:()=>void
  }
  
  // 接口当做数据类型
  const ikun:IKUN = {
  	name: 'a',
  	age:18,
  	play:function() {}
  }
  
  // 接口被类实现
  class Person implements IKun,IT {
  	name: string
  	age:number
  	play() {}
  	running(){}
  }
  
  const ikun2 = new Person（）
  clg(ikun2.name,ikun2.age)// undefined undefined而不是a和18
  ikun2.play
  ```

  





### 1.9. 理解： 严格字面量赋值检测

1. 新创建对象字面量是新鲜的

2. 必须严格按照类型进行赋值，不能有多余的参数

3. 扩大对象（在其他地方再次使用）新鲜就消失了

   ```javascript
   interface IT {
   	name:string
   	age:number
   }
   const obj = {
   	name:'z',
   	age:18,
   	height:1.98
   }
   const obj2：IT = obj ==》不报错
   但 
   const obj2:IT = { ==>报错
   	name:'z',
   	age:18,
   	height:1.98
   }
   ```

   







### 额外知识补充 - 面向对象四大特性

- 封装，继承，抽象，多态
- 封装和继承都是为多态而准备
- 继承是多态的前提
- 多态：多个类型被父引用指向子对象



### 1.10. 接口和抽象类的区别

- 相同点： 都可以定义一个方法，让子类或实现类来 实现对应的方法

- 区别

  - 抽象类是多个子类之间的通用特征（is a）， 接口通常是一些行为的描述（has a）

  - 接口可以被多次实现， 而抽象类只能单一继承

  - 抽象类中可以有实现体， 接口中只能有函数的声明

    



### 1.11. 枚举类型和值的类型

- 枚举就是 将一组可能出现的值，一个个列举出来，定义在一个类型中，这个类型就是 枚举类型
- 枚举允许定义一组常量， 常量可以是数字， 字符串类型

```typescript
emum Direction {
	LEFT,  
	right = 100， // 可以设置默认值
    down = 'down',
    foo = 1 << 2 // 位运算符，即0000 0001 想左移动2为 得到4
}

// 使用一
function turnDT（direction： Direction）{
	switch（direction）{
		case Direction.LEFT :  ---注意这里是大写D， 而不是小写d
			clg
			break
        case Direction.right：
        	clg
        	break
	}
}
// 使用二
const d1：direction = Direction.LEFT
console.log(d1); // 0， 未设默认值，则默认是0
```





# 二. 泛型编程

### 2.1. 解决之前的问题 和 泛型的基本使用

```typescript
// 问题： 参数和形参的类型是固定的，自己传入的参数不行要目前形参要求的是什么
function foo(name: string, age: number){
}
foo（‘a’,9)

// 解决：泛型编程
function bar<Ty>(arg: Ty)：Ty {
	return arg
}

// 2.1. 完整写法
const res1 = bar<number>（123）
const res2 = bar<string>（123）
const res3 = bar<{name：string}>（{name：why）

// 2.2. 省略的写法 -- 让其自动推导
const res4 = bar（123）
const res5 = bar（"a"）
```



- 使用完整写法 还是 省略的写法

  - 推荐省略写法，要是有问题则传过去 (const res5 = bar<any[]>（"a"）) any类型，而不是具体类型

    





### 2.2. 泛型的额外补充

- 传入多个类型

  ```typescript
  function foo<T,E>(arg1:T, arg2:E){
  
  }
  // 省略写法
  foo(10, 'abc')
  // 完整写法
  foo<string, {name:string}>('ab', {name:'wy'})
  export{}
  ```

  

- 关键字的名字

  - K/V : key/ value
  - T: type
  - E: element
  - O:Object
  - R: ReturnType









### 2.3. 泛型接口和泛型类

- 泛型接口

  ```typescript
  interface IKun<Type> {
  	name: Type
  	age: nubmer
  	slogan: Type
  }
  const kun: IKun<string> = {
  	name:'a',
  	age：18,
  	slogan: 'aa'
  }
  const kun: IKun<number> = {
  	name:'a',
  	age：18,
  	slogan: 'aa'
  }
  
  
  // 可以设置默认类型
  interface IK<Type = string> {
  	name: Type
  	age: nubmer
  	slogan: Type
  }
  const kun: IK = {
  	name:'a',
  	age：18,
  	slogan: 'aa'
  }
  
  
  ```

  

- 泛型类

  ```typescript
  class Point<T = number> {
      constructor(public x: T,publc y:T) {
          
      }
      // 省略写法
      const p1 = new Point(10,200)
  
  	// 完整写法
      const p2 = new Point<string>(10,200)
  }
  ```

  



### 2.4. 泛型约束的使用

- extends

  - 约束传入的类型必须有一个属性（比如length）

    ```typescript
    interface IL {
    	length： number
    }
    function gL<T extends IL>(args: T) {
    	return args.length
    }
    clg(gL('abc'))
    ```

    

- keyof 类型 

  - 解决的问题：声明一个类型参数，这个类型参数被其他类型参数约束

    - 如： 获取一个对象给定属性名的值
      1. 确保不会获取对象上不存在的属性
      2. 要在这两个类型之间建立约束

    - 了解keyof作用

    ```typescript
    interface IK {
    	name: string
    	age: number
    }
    type IKkeys = keyof IK // 'name'|'age'
    ```

    - 实现

    ```typescript
    function getObject<O, K extends keyof O>(obj:O, key: k) {
        return obj[key]
    }
    const info ={
        name: "why",
        age: 18,
        height: 1.88
    }
    const name = getObject(info, 'name')
    ```

    






### 2.5. 映射类型基本使用

- 作用：当你想复制一个类型，但又不想复制粘贴
- 映射类型不能使用interface定义，必须是type

```typescript
type MapPerson<T> = {
	[aaa in keyof T]: T[aaa]
    
    // [aaa in keyof T]作用:得到IPerson的 name 和 age
}

interface IPerson {
    name: string
    age: number
}

// 目的：把IPerson全部属性都复制
// 方式一：复制粘贴
// interface IPerson {
//    name: string
//    age: number
//}

// 方式二：映射
type NewPerson = MapPerson<IPerson>
```



### 2.6. 映射类型的修饰符

- readonly
- ？
- 加符号： - +, 加号很少用，减号经常
  - 减号：使赋值的类型的属性没有？或readonly修饰符
  - 加号：则相反


```typescript
type MapPerson<T> = {
	- readonly [a in keyof T]-?: T[a]
}

interface IPerson {
	age?: number
	readonly height:number
}

type NMP = MapPerson<IPerson> // 这里的NMP的age没有？，readonly没有 readonly
```





### 2.7. 介绍类型体操的由来

- 因为JavaScript相对于其他语言(如java，scriipt)更加灵活，TS为了适配其灵活而不得不增加额外功能
  - 所以TS是一个可以支持类型编程的类型系统
  - TS本身提供了类型工具，辅助我们进行类型转换（如前面的this的类型工具）
  - 但还是要自身硬，所以为了提高TS编程能力，还要专门做类型体操的题目
  - 网站： https://github.com/type-challenges/type-challenges/blob/main/README.zh-CN.md
- 要不要做类型体操
  - TS只是前面很小一部分
  - 前面不是有个等级排名吗， 当你等级是第二或第一高时再去做这个
- 做类型体操需要的知识
  1. 映射类型
  2. 条件类型（day04学）
     - extends
       - infer
       - as
       - 分发
  3. keyof

​	





