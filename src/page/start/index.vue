<template>
  <div class="start_container">
    <!-- 状态栏 -->
    <div class="status_bar">
      <div class="status_item">
        <span class="status_label">今日做题数</span>
        <span class="status_value">{{todayCount}}</span>
      </div>
      <div class="status_item">
        <span class="status_label">今日准确率</span>
        <span class="status_value">{{todayAccuracy}}%</span>
      </div>
      <div class="status_item">
        <span class="status_label">今日排名</span>
        <span class="status_value">{{todayRank}}</span>
      </div>
    </div>

    <!-- 功能选项栏 -->
    <div class="function_bar">
      <div class="function_item" @click="goTo('questionBank')">
        <div class="function_icon question_bank_icon"></div>
        <span class="function_label">题库刷题</span>
      </div>
      <div class="function_item" @click="goTo('onlinePractice')">
        <div class="function_icon online_practice_icon"></div>
        <span class="function_label">在线练习</span>
      </div>
      <div class="function_item" @click="goTo('favorites')">
        <div class="function_icon favorites_icon"></div>
        <span class="function_label">我的收藏</span>
      </div>
      <div class="function_item" @click="goTo('ranking')">
        <div class="function_icon ranking_icon"></div>
        <span class="function_label">刷题排名</span>
      </div>
      <div class="function_item" @click="goTo('wrongQuestions')">
        <div class="function_icon wrong_questions_icon"></div>
        <span class="function_label">错题本</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'start',
  data() {
    return {
      todayCount: 0,
      todayAccuracy: 0,
      todayRank: 0
    }
  },
  methods: {
    goTo(section) {
      switch(section) {
        case 'onlinePractice':
          // 在线练习对应到当前项目的item页面
          this.$router.push('/item');
          break;
        case 'questionBank':
          // 题库刷题 - 暂时跳转到首页
          this.$router.push('/');
          break;
        default:
          // 其他功能暂时显示提示
          alert(section + ' 功能正在开发中...');
      }
    }
  }
}
</script>

<style lang="less" scoped>
.start_container {
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem;
  box-sizing: border-box;
}

.status_bar {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 1rem;
  padding: 1rem;
  margin-bottom: 2rem;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
}

.status_item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.status_label {
  font-size: 0.7rem;
  color: #666;
  margin-bottom: 0.3rem;
}

.status_value {
  font-size: 1.2rem;
  font-weight: bold;
  color: #667eea;
}

.function_bar {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 1rem;
  margin-bottom: 1rem;
}

.function_item:nth-child(5) {
  grid-column: 1 / 3;
  justify-self: center;
  width: 50%;
}

.function_item {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 1rem;
  padding: 1.5rem 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
}

.function_item:hover {
  transform: translateY(-0.2rem);
  box-shadow: 0 0.7rem 1.5rem rgba(0, 0, 0, 0.15);
}

.function_icon {
  width: 3rem;
  height: 3rem;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  margin-bottom: 0.5rem;
}

.question_bank_icon {
  background-image: url(../../images/4-1.jpg);
}

.online_practice_icon {
  background-image: url(../../images/1-4.png);
}

.favorites_icon {
  background-image: url(../../images/4-2.png);
}

.ranking_icon {
  background-image: url(../../images/4-3.png);
}

.wrong_questions_icon {
  background-image: url(../../images/4-4.png);
}

.function_label {
  font-size: 0.8rem;
  color: #333;
  font-weight: 500;
}
</style>