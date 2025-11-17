import Mock from 'mockjs'
import homeApi from './mockData/home'
import userApi from './mockData/user'
import permissionApi from "./mockData/permission"

//拦截指定接口，返回一个回调函数的返回值
//第一个参数使用正则的方式匹配拦截请求，第二个是请求方式，第三个是拦截后调用的方法
Mock.mock(/api\/permission\/getMenu/,"post",permissionApi.getMenu)
//1.拦截的路径
Mock.mock(/api\/home\/getTableData/, "get",homeApi.getTableData);
Mock.mock(/api\/home\/getCountData/, "get",homeApi.getCountData);
Mock.mock(/api\/home\/getEchartsData/, "get",homeApi.getEchartsData);
Mock.mock(/api\/home\/getUserData/, "get",userApi.getUserList);
Mock.mock(/api\/user\/createUser/, "post",userApi.createUser);
Mock.mock(/api\/user\/deleteUser/, "get",userApi.deleteUser);
Mock.mock(/api\/user\/updateUser/, "post",userApi.updateUser);
// 拦截匹配 '/api/home/getTableData' 的 GET 请求
// 当请求该路径时，返回 homeApi.getTableData() 的结果
// 该文件使用 mockjs 库实现接口拦截，将特定请求指向 Mock 数据：

// Mock 是前端开发时的 “虚拟后端”，用于在没有真实接口时模拟数据；接口就绪后关闭 Mock 即可连接真实后端。