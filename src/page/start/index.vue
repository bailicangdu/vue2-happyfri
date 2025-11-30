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
        <span class="status_value">{{accuracy}}%</span>
      </div>
      <div class="status_item">
        <span class="status_label">今日排名</span>
        <span class="status_value">{{todayRank}}</span>
      </div>
    </div>

    <!-- 选项栏 -->
    <div class="option_bar">
      <div class="option_item" @click="goToItemBank">
        <div class="option_icon icon-bank"></div>
        <span class="option_text">题库刷题</span>
      </div>
      <div class="option_item" @click="goToOnlinePractice">
        <div class="option_icon icon-practice"></div>
        <span class="option_text">在线练习</span>
      </div>
      <div class="option_item" @click="goToFavorites">
        <div class="option_icon icon-favorite"></div>
        <span class="option_text">我的收藏</span>
      </div>
      <div class="option_item" @click="goToRanking">
        <div class="option_icon icon-ranking"></div>
        <span class="option_text">刷题排名</span>
      </div>
      <div class="option_item" @click="goToWrongQuestions">
        <div class="option_icon icon-wrong"></div>
        <span class="option_text">错题本</span>
      </div>
      <div class="option_item" @click="goToProfile">
        <div class="option_icon icon-profile"></div>
        <span class="option_text">我的</span>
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
      accuracy: 0,
      todayRank: 0
    }
  },
  methods: {
    goToItemBank() {
      // 题库刷题功能，跳转到题库页面
      this.$router.push('/question')
    },
    goToOnlinePractice() {
      // 在线练习功能，跳转到题目页面
      this.$router.push('/item')
    },
    goToFavorites() {
      // 我的收藏功能，跳转到收藏夹页面
      this.$router.push('/favorites')
    },
    goToRanking() {
      // 刷题排名功能，暂时跳转到首页
      this.$router.push('/')
    },
    goToWrongQuestions() {
      // 错题本功能，跳转到错题本页面
      this.$router.push('/wrongQuestions')
    },
    goToProfile() {
      // 个人中心功能，跳转到个人中心页面
      this.$router.push('/profile')
    }
  },
  created() {
    // 设置背景图片
    document.body.style.backgroundImage = 'url(./static/img/1-1.jpg)';
  }
}
</script>

<style lang="less" scoped>
.start_container {
  width: 100%;
  height: 100%;
  padding-top: 2rem;
}

.status_bar {
  display: flex;
  justify-content: space-around;
  align-items: center;
  height: 3rem;
  background-color: rgba(255, 255, 255, 0.8);
  margin: 0 1rem 2rem;
  border-radius: 1.5rem;
  box-shadow: 0 0 0.5rem rgba(0, 0, 0, 0.1);
}

.status_item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.status_label {
  font-size: 0.45rem;
  color: #666;
  margin-bottom: 0.2rem;
}

.status_value {
  font-size: 0.6rem;
  font-weight: bold;
  color: #333;
}

.option_bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  margin: 0 1rem;
}

.option_item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 3rem;
  height: 4rem;
  margin-bottom: 2rem;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }
}

.option_icon {
  width: 2rem;
  height: 2rem;
  background-color: #4CAF50;
  border-radius: 50%;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1rem;
}

.icon-bank {
  background-color: #2196F3;
}

.icon-practice {
  background-color: #FF9800;
}

.icon-favorite {
  background-color: #E91E63;
}

.icon-ranking {
  background-color: #9C27B0;
}

.icon-wrong {
  background-color: #F44336;
}

.icon-profile {
  background-color: #607D8B;
}

.option_text {
  font-size: 0.5rem;
  color: #333;
  text-align: center;
}
</style>