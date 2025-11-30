<template>
  <div class="question-container">
    <div class="header">
      <h1>题库刷题</h1>
    </div>
    <div class="subject-list">
      <div class="subject-item" v-for="subject in subjects" :key="subject.id" @click="enterSubject(subject)">
        <div class="subject-name">{{ subject.name }}</div>
        <div class="subject-info">
          <span>题目数量：{{ subject.questions.length }}</span>
          <span>完成进度：{{ subject.completed }}/{{ subject.questions.length }}</span>
        </div>
      </div>
    </div>
    <div class="question-card" v-if="currentSubject">
      <div class="question-header">
        <button @click="backToSubjects">返回题库</button>
        <span class="question-title">{{ currentSubject.name }}</span>
        <span class="question-progress">{{ currentQuestionIndex + 1 }}/{{ currentSubject.questions.length }}</span>
      </div>
      <div class="question-content">
        <h3>{{ currentQuestion.question }}</h3>
        <div class="options" v-if="currentQuestion.options">
          <div class="option" v-for="(option, index) in currentQuestion.options" :key="index" @click="selectOption(index)">
            <span class="option-letter">{{ String.fromCharCode(65 + index) }}.</span>
            <span>{{ option }}</span>
          </div>
        </div>
      </div>
      <div class="question-actions">
        <button @click="prevQuestion" :disabled="currentQuestionIndex === 0">上一题</button>
        <button @click="toggleFavorite" :class="{ 'favorited': isFavorited }">
          {{ isFavorited ? '已收藏' : '收藏' }}
        </button>
        <button @click="addToWrongQuestions">加入错题本</button>
        <button @click="showAnswer">显示解析</button>
        <button @click="nextQuestion" :disabled="currentQuestionIndex === currentSubject.questions.length - 1">下一题</button>
      </div>
      <div class="answer-section" v-if="showingAnswer">
        <h4>答案：{{ currentQuestion.answer }}</h4>
        <p>解析：{{ currentQuestion.explanation }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'QuestionPage',
  data() {
    return {
      subjects: [
        {
          id: 1,
          name: '高等数学',
          completed: 0,
          questions: [
            {
              id: 1001,
              question: '函数 f(x) = sinx 在 x = 0 处的导数是多少？',
              options: ['0', '1', '-1', '不存在'],
              answer: 'B',
              explanation: '根据导数的定义，f\'(0) = lim(h→0) (sin h - sin 0)/h = lim(h→0) sin h / h = 1，所以答案是 B。'
            },
            {
              id: 1002,
              question: '定积分 ∫₀^π sinx dx 的值是多少？',
              options: ['0', '1', '2', 'π'],
              answer: 'C',
              explanation: '∫ sinx dx 的原函数是 -cosx，所以 ∫₀^π sinx dx = -cosπ + cos0 = -(-1) + 1 = 2，答案是 C。'
            },
            {
              id: 1003,
              question: '微分方程 y\' + y = 0 的通解是？',
              options: ['y = e^x', 'y = e^(-x)', 'y = C e^x', 'y = C e^(-x)'],
              answer: 'D',
              explanation: '这是一阶线性齐次微分方程，特征方程为 r + 1 = 0，解得 r = -1，所以通解为 y = C e^(-x)，答案是 D。'
            }
          ]
        },
        {
          id: 2,
          name: '线性代数',
          completed: 0,
          questions: [
            {
              id: 2001,
              question: '矩阵 [[1, 2], [3, 4]] 的行列式的值是多少？',
              options: ['-2', '2', '10', '12'],
              answer: 'A',
              explanation: '行列式的值为 1*4 - 2*3 = 4 - 6 = -2，所以答案是 A。'
            },
            {
              id: 2002,
              question: '向量组 α1 = (1, 0, 0), α2 = (0, 1, 0), α3 = (1, 1, 0) 的秩是多少？',
              options: ['1', '2', '3', '0'],
              answer: 'B',
              explanation: 'α3 = α1 + α2，所以向量组线性相关，秩为 2，答案是 B。'
            },
            {
              id: 2003,
              question: '齐次线性方程组 Ax = 0 有非零解的充要条件是？',
              options: ['A 的行向量组线性无关', 'A 的列向量组线性无关', 'A 的行列式不为零', 'A 的秩小于未知数的个数'],
              answer: 'D',
              explanation: '齐次线性方程组 Ax = 0 有非零解的充要条件是系数矩阵 A 的秩小于未知数的个数，答案是 D。'
            }
          ]
        },
        {
          id: 3,
          name: '概率论',
          completed: 0,
          questions: [
            {
              id: 3001,
              question: '掷一枚均匀硬币，正面朝上的概率是多少？',
              options: ['0', '1/2', '1/3', '1'],
              answer: 'B',
              explanation: '均匀硬币只有正反两面，所以正面朝上的概率是 1/2，答案是 B。'
            },
            {
              id: 3002,
              question: '若事件 A 和 B 相互独立，且 P(A) = 0.4, P(B) = 0.5，则 P(A∪B) 是多少？',
              options: ['0.2', '0.7', '0.9', '1'],
              answer: 'B',
              explanation: 'P(A∪B) = P(A) + P(B) - P(A∩B) = 0.4 + 0.5 - 0.4*0.5 = 0.7，答案是 B。'
            },
            {
              id: 3003,
              question: '正态分布 N(μ, σ²) 的期望和方差分别是？',
              options: ['μ, σ', 'μ, σ²', '0, 1', '1, 1'],
              answer: 'B',
              explanation: '正态分布 N(μ, σ²) 的期望是 μ，方差是 σ²，答案是 B。'
            }
          ]
        }
      ],
      currentSubject: null,
      currentQuestionIndex: 0,
      showingAnswer: false,
      userAnswer: null
    }
  },
  computed: {
    currentQuestion() {
      if (this.currentSubject && this.currentSubject.questions.length > 0) {
        return this.currentSubject.questions[this.currentQuestionIndex]
      }
      return null
    },
    isFavorited() {
      if (!this.currentQuestion) return false
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
      return favorites.some(item => item.id === this.currentQuestion.id)
    }
  },
  methods: {
    enterSubject(subject) {
      this.currentSubject = subject
      this.currentQuestionIndex = 0
      this.showingAnswer = false
      this.userAnswer = null
    },
    backToSubjects() {
      this.currentSubject = null
      this.showingAnswer = false
      this.userAnswer = null
    },
    prevQuestion() {
      if (this.currentQuestionIndex > 0) {
        this.currentQuestionIndex--
        this.showingAnswer = false
        this.userAnswer = null
      }
    },
    nextQuestion() {
      if (this.currentQuestionIndex < this.currentSubject.questions.length - 1) {
        this.currentQuestionIndex++
        this.showingAnswer = false
        this.userAnswer = null
      }
    },
    showAnswer() {
      this.showingAnswer = true
    },
    selectOption(index) {
      this.userAnswer = String.fromCharCode(65 + index)
    },
    toggleFavorite() {
      let favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
      const questionIndex = favorites.findIndex(item => item.id === this.currentQuestion.id)
      
      if (questionIndex !== -1) {
        // 取消收藏
        favorites.splice(questionIndex, 1)
        localStorage.setItem('favorites', JSON.stringify(favorites))
        alert('已取消收藏')
      } else {
        // 添加收藏
        favorites.push({ ...this.currentQuestion })
        localStorage.setItem('favorites', JSON.stringify(favorites))
        alert('收藏成功')
      }
    },
    addToWrongQuestions() {
      let wrongQuestions = JSON.parse(localStorage.getItem('wrongQuestions') || '[]')
      const questionIndex = wrongQuestions.findIndex(item => item.id === this.currentQuestion.id)
      
      if (questionIndex !== -1) {
        alert('该题目已在错题本中')
      } else {
        const wrongQuestion = {
          ...this.currentQuestion,
          userAnswer: this.userAnswer
        }
        wrongQuestions.push(wrongQuestion)
        localStorage.setItem('wrongQuestions', JSON.stringify(wrongQuestions))
        alert('已加入错题本')
      }
    }
  }
}
</script>

<style scoped>
.question-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.header h1 {
  color: #333;
  font-size: 24px;
  margin: 0;
}

.subject-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 600px;
  margin: 0 auto 30px;
}

.subject-item {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.subject-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.subject-name {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin-bottom: 10px;
}

.subject-info {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #666;
}

.question-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  margin: 0 auto;
  overflow: hidden;
}

.question-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  background-color: #e9ecef;
}

.question-header button {
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.question-header button:hover {
  background-color: #0056b3;
}

.question-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.question-progress {
  font-size: 14px;
  color: #666;
}

.question-content {
  padding: 20px;
}

.question-content h3 {
  color: #333;
  font-size: 16px;
  margin-bottom: 20px;
  line-height: 1.5;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option {
  display: flex;
  align-items: center;
  padding: 12px;
  background-color: #f8f9fa;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.option:hover {
  background-color: #e9ecef;
}

.option-letter {
  font-weight: bold;
  margin-right: 12px;
  color: #007bff;
}

.question-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  padding: 20px;
  border-top: 1px solid #dee2e6;
  flex-wrap: wrap;
}

.question-actions button {
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.question-actions button:hover:not(:disabled) {
  background-color: #0056b3;
}

.question-actions button:disabled {
  background-color: #6c757d;
  cursor: not-allowed;
}

.question-actions button.favorited {
  background-color: #e74c3c;
}

.question-actions button.favorited:hover:not(:disabled) {
  background-color: #c0392b;
}

.answer-section {
  padding: 20px;
  background-color: #f8f9fa;
  border-top: 1px solid #dee2e6;
}

.answer-section h4 {
  color: #28a745;
  font-size: 16px;
  margin-bottom: 10px;
}

.answer-section p {
  color: #666;
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
}
</style>