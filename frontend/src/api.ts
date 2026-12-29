import axios from 'axios'

export const http = axios.create({ baseURL: '/api', timeout: 600000 })

http.interceptors.request.use((config) => {
  config.headers['X-Requested-With'] = 'release-center'
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent('rc-unauthorized'))
    }
    const detail = error.response?.data?.detail || error.message || '请求失败'
    return Promise.reject(new Error(typeof detail === 'string' ? detail : '请求参数不合法'))
  }
)
