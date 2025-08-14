import request from '@/utils/request'

export function serviceList(query) {
  return request({
    url: '/service/service_list',
    method: 'get',
    params: query
  })
}

export function serviceDelete(query) {
  return request({
    url: '/service/service_delete',
    method: 'get',
    params: query
  })
}
// --- 服务添加 ---
export function serviceAddHttp(data) {
  return request({
    url: '/service/service_add_http',
    method: 'post',
    data
  })
}
export function serviceAddTcp(data) {
  return request({
    url: '/service/service_add_tcp',
    method: 'post',
    data
  })
}
export function serviceAddGrpc(data) {
  return request({
    url: '/service/service_add_grpc',
    method: 'post',
    data
  })
}

// --- 服务修改 ---

export function serviceUpdateHttp(data) {
  return request({
    url: '/service/service_update_http',
    method: 'post',
    data
  })
}
export function serviceUpdateTcp(data) {
  return request({
    url: '/service/service_update_tcp',
    method: 'post',
    data
  })
}
export function serviceUpdateGrpc(data) {
  return request({
    url: '/service/service_update_grpc',
    method: 'post',
    data
  })
}
// --- 服务统计 ---
export function serviceStat(query) {
  return request({
    url: '/service/service_status',
    method: 'get',
    params: query
  })
}

// --- 服务详情 ---

export function serviceDetail(query) {
  return request({
    url: '/service/service_detail',
    method: 'get',
    params: query
  })
}
