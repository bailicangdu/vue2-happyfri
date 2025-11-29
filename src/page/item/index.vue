<template>
  	<div>
    	<button class="back_to_start" @click="backToStart">返回开始页</button>
    	<itemcontainer father-component="item"></itemcontainer>
  	</div>
</template>

<script>
import itemcontainer from '../../components/itemcontainer'

export default {
	name: 'item',
  	components: {
   		itemcontainer
  	},
  	created(){
      //进入题目页面，开始计时
  		this.$store.commit('REMBER_TIME');
  	},
  	methods: {
  		backToStart() {
  			this.$router.push('/start');
  		}
  	}
}

</script>

<style lang="less">
    .back_to_start {
      position: absolute;
      top: 1rem;
      left: 1rem;
      background: rgba(255, 255, 255, 0.8);
      border: none;
      border-radius: 0.5rem;
      padding: 0.5rem 1rem;
      font-size: 0.7rem;
      color: #667eea;
      cursor: pointer;
      z-index: 100;
    }

    .back_to_start:hover {
      background: rgba(255, 255, 255, 1);
    }
</style>
