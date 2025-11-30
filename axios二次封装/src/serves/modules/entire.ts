import { HYRequest2 } from "..";

interface detailInfosData{
  data:any,// 因为不知道后端返回什么类型
  _id:string,
  errcode:number,
  errmsg:unknown
}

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
  }
}).then(res=>{
  console.log("/detail/infos",res)
  console.log(res.data,res._id)
  console.log(res.errcode,res.errmsg)
})
