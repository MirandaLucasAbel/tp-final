import axios from 'axios'

const axiosInstance = axios.create({
  timeout: 10000
})


export async function getUsuarios() {
  const res = await axiosInstance.get('https://jsonplaceholder.typicode.com/users')
  return res.data
}


export async function getProductos() {
  const res = await axiosInstance.get('https://fakestoreapi.com/products')
  return res.data
}
