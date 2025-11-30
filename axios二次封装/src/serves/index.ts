import HYRequest from "./request"
import { BASE_URL, TIME_OUT } from "./config"
export const HYRequest1 = new HYRequest({
  baseURL:BASE_URL,
  timeout:TIME_OUT,
})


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