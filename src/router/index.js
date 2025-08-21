import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

const routes = [
  {
    path: '/',
    name: 'login',
    component: () => import('@/views/login.vue') // 确保路径正确
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('@/views/HomeView.vue') // 确保路径正确
  },
  {
    path: '/mine',
    name: 'mine',
    component: () => import('@/views/mine/index.vue')
  },
  {
    path: '/analysis',
    name: 'analysis',
    component: () => import('@/views/analysis/index.vue')
  },
  {
    path: '/community/NewsDetail',
    name: 'NewsDetail',
    component: () => import('@/views/community/NewsDetail.vue')
  },
  {
    path: '/community',
    name: 'community',
    component: () => import('@/views/community/index.vue')
  },
  {
    path: '/service',
    name: 'service',
    component: () => import('@/views/service/index.vue')
  },
  {
    path: '/service/dianmian',
    name: 'dianmian',
    component: () => import('@/views/service/dianmian.vue')
  },
  {
    path: '/service/StoreDetail',
    name: 'StoreDetail',
    component: () => import('@/views/service/StoreDetail.vue'),
    meta: {
      title: '店铺详情'
    }
  }
]

const router = new VueRouter({
  routes
})

export default router