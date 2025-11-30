import axios from "axios"
import type {AxiosInstance,AxiosRequestConfig,AxiosResponse, InternalAxiosRequestConfig} from "axios"
import type {HYRequestConfig} from './type'

// 添加拦截器，从而实现类似Loading的功能
class HYRequest {
  instance:AxiosInstance
  constructor(config:HYRequestConfig) {
    this.instance = axios.create(config)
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

    // 局部拦截器
    // 这段代码作用
    // 1. 看看config有没有interceptors再选择添加
    // 2. this.instance.interceptors.request.use这个函数可以帮你判断执行成功还是失败，要是成功则requestFailureFn不会执行
    // 3.?的作用如同在外面包裹了一层if判断（即if(config.interceptors){...}），这样就不会影响到其他实例
    
    this.instance.interceptors.request.use( // 传入两个函数（即requestSuccessFn和requestFailureFn）
      config.interceptors?.requestSuccessFn,
      config.interceptors?.requestFailureFn
    )
    this.instance.interceptors.response.use(
      config.interceptors?.responseSuccessFn,
      config.interceptors?.responseFailureFn
    )
  }


  request<T = any>(config:HYRequestConfig<T>){
    // 对请求数据拦截
    if(config.interceptors?.requestSuccessFn){
      config = config.interceptors.requestSuccessFn(config as InternalAxiosRequestConfig)
    }

    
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

}
export default HYRequest