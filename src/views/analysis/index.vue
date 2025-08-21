<template>
  <div>
	  <h2>数据分析</h2>
	  <div class="box">
		  <charts-block :option='option'></charts-block>
	  </div>
	  <!-- <div class="box">
	  	  <chart-block :option='option2'></chart-block>
	  </div> -->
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
      active: '/analysis',
	  option:{
		  tooltip: {
		      trigger: 'axis',
		      axisPointer: {
		        type: 'shadow'
		      }
		    },
		    title: {
		      text: ' 近几日花费'
		    },
		    legend: {
		      data: ['点餐费用', '医药费用','总花销'],
		      bottom:0
		    },
		    toolbox: {
		      show: true,
		      orient: 'vertical',
		      left: 'right',
		      top: 'center',
		      feature: {
		        mark: { show: true },
		        dataView: { show: true, readOnly: false },
		        magicType: { show: true, type: ['line', 'bar', 'stack'] },
		        restore: { show: true },
		        saveAsImage: { show: true }
		      }
		    },
		    xAxis: [
		      {
		        name:'日期',
		        type: 'category',
		        axisTick: { show: false },
		        data: ['9/1', '9/2', '9/3']
		      }
		    ],
		    yAxis: [
		      {
		        type: 'value'
		      }
		    ],
		    series: [
		      {
		        name: '点餐费用',
		        type: 'bar',
		        barGap: 0.3,
		        barWidth:15,
		        label: {
		          show: true,
		          position: 'top',
		          formatter: '{c}',
		          fontSize: 12,
		        },
		        emphasis: {
		          focus: 'series'
		        },
		        data: []
		      },
		      {
		        name: '医药费用',
		        type: 'bar',
		        barGap: 0.3,
		        barWidth:15,
		        label: {
		          show: true,
		          position: 'top',
		          formatter: '{c}',
		          fontSize: 12,
		        },
		        emphasis: {
		          focus: 'series'
		        },
		        data: []
		      },
			  {
			    name: '总花销',
			    type: 'bar',
			    barGap: 0.3,
			    barWidth:15,
			    label: {
			      show: true,
			      position: 'top',
			      formatter: '{c}',
			      fontSize: 12,
			    },
			    emphasis: {
			      focus: 'series'
			    },
			    data: []
			  },
		    ]
	  },
	  // option2:{},
    }
  },
  created() {
  	this.getOders()
  },
  methods:{
	  getOders(){
		  // 假设这是在一个对象的方法中，this 指向该对象
		  // 随机生成点餐费用数据
		  this.option.series[0].data = [
		      Math.floor(Math.random() * 100),
		      Math.floor(Math.random() * 100),
		      Math.floor(Math.random() * 100)
		  ];
		  
		  // 随机生成医药费用数据
		  this.option.series[1].data = [
		      Math.floor(Math.random() * 100),
		      Math.floor(Math.random() * 100),
		      Math.floor(Math.random() * 100)
		  ];
		  
		  // 计算总金额数据
		  this.option.series[2].data = [];
		  for (let i = 0; i < this.option.series[0].data.length; i++) {
		      this.option.series[2].data[i] = this.option.series[0].data[i] + this.option.series[1].data[i];
		  }
	  }
  }
};
</script>

<style scoped lang="scss">
	.box{
		width:90%;
		height: 40vh;
		margin: 15px auto;
		box-shadow: 5px 5px 5px #888;
		border-radius: 10px;
		border: 1px solid #888;
	}
</style>