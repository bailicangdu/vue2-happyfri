<template>
  	<div class="home_container">
        <button @click="goToMain">返回主界面</button>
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
    methods: {
        goToMain() {
            this.$router.push('/main');
        }
    },
    created(){
        
    }
}
</script>

<style lang="less" scoped>
    .home_container{

    }
</style>
