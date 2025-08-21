<template>
	<div ref="chartEl" style="height: 100%;"></div>
</template>

<script>
	import * as echarts from 'echarts';
	const chartsBlock = {
		name:'chartsBlock',
		props:{
			option:{
				type:Object,
				default:()=>{}
			}
		},
		data(){
			return{
				char:null
			}
		},
		watch:{
			option:{
				handler(newValue){
					this.char.setOption(newValue)
				},
				deep:true
			}
		},
		mounted(){
			this.char = echarts.init(this.$refs.chartEl)
			this.char.setOption(this.option)
		}
	}
	chartsBlock.install = (Vue) =>{
		Vue.component(chartsBlock.name,chartsBlock)
	}
	export default chartsBlock
</script>

<style>
</style>