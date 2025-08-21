import axios from "axios";

export function getData() {
  return axios.get('http://localhost:3000/data', {  // 假设获取全部数据
  })
}

export function getDataByID(shopId) {
  // return axios.get('http://localhost:3000/data'  + shopId, {  // 假设获取全部数据
    return axios.get(`http://localhost:3000/data/${shopId}`, {  // 假设获取全部数据
  })
}

// export function setLocalStorage() {
//   return axios.get('http://localhost:3000/data', {  // 假设获取全部数据
//   })
// },

// export function getLocalStorage() {
//   return axios.get('http://localhost:3000/data', {  // 假设获取全部数据
//   })
// }


