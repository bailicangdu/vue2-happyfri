<template>
  <div class="favorites-container">
    <div class="header">
      <button @click="goBack" class="back-btn">返回主界面</button>
      <h1>收藏夹</h1>
    </div>
    <div class="favorites-list" v-if="favorites.length > 0">
      <div class="favorite-item" v-for="(item, index) in favorites" :key="item.id">
        <div class="question-content">
          <h3>{{ item.question }}</h3>
          <div class="options" v-if="item.options">
            <div class="option" v-for="(option, idx) in item.options" :key="idx">
              <span class="option-letter">{{ String.fromCharCode(65 + idx) }}.</span>
              <span>{{ option }}</span>
            </div>
          </div>
          <div class="answer-info">
            <h4>答案：{{ item.answer }}</h4>
            <p>解析：{{ item.explanation }}</p>
          </div>
        </div>
        <button @click="removeFavorite(index)" class="remove-btn">删除</button>
      </div>
    </div>
    <div class="empty-state" v-else>
      <p>您还没有收藏任何题目</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FavoritesPage',
  data() {
    return {
      favorites: []
    }
  },
  methods: {
    goBack() {
      this.$router.push('/home')
    },
    removeFavorite(index) {
      this.favorites.splice(index, 1)
      localStorage.setItem('favorites', JSON.stringify(this.favorites))
      alert('已从收藏夹移除')
    }
  },
  created() {
    // 从本地存储获取收藏的题目
    const savedFavorites = localStorage.getItem('favorites')
    if (savedFavorites) {
      this.favorites = JSON.parse(savedFavorites)
    }
  }
}
</script>

<style scoped>
.favorites-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px;
}

.header {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
}

.back-btn {
  margin-right: 20px;
  padding: 8px 16px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.back-btn:hover {
  background-color: #359469;
}

.header h1 {
  color: #333;
  font-size: 24px;
  margin: 0;
}

.favorites-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.favorite-item {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.question-content h3 {
  color: #333;
  margin-bottom: 15px;
  font-size: 18px;
}

.options {
  margin-bottom: 15px;
}

.option {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.option-letter {
  font-weight: bold;
  margin-right: 8px;
  color: #42b983;
}

.answer-info h4 {
  color: #e74c3c;
  margin-bottom: 5px;
}

.answer-info p {
  color: #666;
  margin: 0;
}

.remove-btn {
  padding: 8px 16px;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.remove-btn:hover {
  background-color: #c0392b;
}

.empty-state {
  text-align: center;
  padding: 50px 20px;
  color: #666;
  font-size: 18px;
}
</style>