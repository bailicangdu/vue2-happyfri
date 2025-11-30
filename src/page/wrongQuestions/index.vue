<template>
  <div class="wrong-questions-container">
    <div class="header">
      <button @click="goBack" class="back-btn">返回主界面</button>
      <h1>错题本</h1>
    </div>
    <div class="wrong-questions-list" v-if="wrongQuestions.length > 0">
      <div class="wrong-question-item" v-for="(item, index) in wrongQuestions" :key="item.id">
        <div class="question-content">
          <h3>{{ item.question }}</h3>
          <div class="options" v-if="item.options">
            <div class="option" v-for="(option, idx) in item.options" :key="idx">
              <span class="option-letter">{{ String.fromCharCode(65 + idx) }}.</span>
              <span>{{ option }}</span>
            </div>
          </div>
          <div class="answer-info">
            <h4>正确答案：{{ item.answer }}</h4>
            <p>解析：{{ item.explanation }}</p>
            <p v-if="item.userAnswer" class="user-answer">您的答案：{{ item.userAnswer }}</p>
          </div>
        </div>
        <button @click="removeWrongQuestion(index)" class="remove-btn">删除</button>
      </div>
    </div>
    <div class="empty-state" v-else>
      <p>您还没有错题</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WrongQuestionsPage',
  data() {
    return {
      wrongQuestions: []
    }
  },
  methods: {
    goBack() {
      this.$router.push('/home')
    },
    removeWrongQuestion(index) {
      this.wrongQuestions.splice(index, 1)
      localStorage.setItem('wrongQuestions', JSON.stringify(this.wrongQuestions))
      alert('已从错题本移除')
    }
  },
  created() {
    // 从本地存储获取错题
    const savedWrongQuestions = localStorage.getItem('wrongQuestions')
    if (savedWrongQuestions) {
      this.wrongQuestions = JSON.parse(savedWrongQuestions)
    }
  }
}
</script>

<style scoped>
.wrong-questions-container {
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

.wrong-questions-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.wrong-question-item {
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
  margin: 5px 0;
}

.user-answer {
  color: #f39c12;
  font-style: italic;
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