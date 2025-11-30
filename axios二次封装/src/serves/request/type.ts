import type { AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from "axios"
interface HYInterceptors<T>{
  requestSuccessFn?: (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig 
  requestFailureFn?: (err:any) => any
  responseSuccessFn?: (res:T) => T
  responseFailureFn?: (res:any) => any
}
export interface HYRequestConfig<T= AxiosResponse> extends AxiosRequestConfig{
  interceptors?:HYInterceptors<T>
}