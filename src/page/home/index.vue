<template>
  	<div class="home_container">
        <button class="back_to_start" @click="backToStart">返回开始页</button>
        <itemcontainer father-component="home"></itemcontainer>
    </div>
</template>

<script>
import itemcontainer from '../../components/itemcontainer'

export default {
	name: 'home',
  	components: {
  		itemcontainer
  	},
    created(){
        
    },
    methods: {
        backToStart() {
            this.$router.push('/start');
        }
    }
}
</script>

<style lang="less" scoped>
    .home_container{

    }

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
