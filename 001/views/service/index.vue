<template>
  <div>
	  <h2>社区</h2>
    <van-tabbar v-model="active" route>
      <van-tabbar-item to="/community" icon="fire-o">社区</van-tabbar-item>
      <van-tabbar-item to="/analysis" icon="chart-trending-o">数据分析</van-tabbar-item>
      <van-tabbar-item to="/home" icon="shop-o">首页</van-tabbar-item>
      <van-tabbar-item to="/mine" icon="user-circle-o">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script>
export default {
  data() {
    return {
      active: '/service'
    }
  },
  created() {
  	
  },
  methods:{
	  
  }
};
</script>

<style scoped lang="scss">

</style>