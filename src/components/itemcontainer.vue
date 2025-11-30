<template>
  <section>
    <!-- 返回开始页按钮 -->
    <div class="back_to_start" @click="goToStart">返回开始页</div>
    <header class="top_tips">
      <span class="num_tip" v-if="fatherComponent == 'home'">{{level}}</span>
      <span class="num_tip" v-if="fatherComponent == 'item'">题目{{itemNum}}</span>
    </header>
    <div v-if="fatherComponent == 'home'">
      <div class="home_logo item_container_style"></div>
      <router-link to="item" class="start button_style"></router-link>
    </div>
    <div v-if="fatherComponent == 'item'">
      <div class="item_back item_container_style">
        <div class="item_list_container" v-if="itemDetail.length > 0">
          <header class="item_title">{{itemDetail[itemNum-1].topic_name}}</header>
          <ul>
            <li v-for="(item, index) in itemDetail[itemNum-1].topic_answer" @click="choosed(index, item.topic_answer_id)" class="item_list">
              <span class="option_style" v-bind:class="{'has_choosed':choosedNum==index}">{{chooseType(index)}}</span>
              <span class="option_detail">{{item.answer_name}}</span>
            </li>
          </ul>
          <!-- 收藏和错题本按钮 -->
          <div class="question-actions">
            <button @click="toggleFavorite" class="action-btn favorite-btn" :class="{favorited: isFavorited}">
              {{ isFavorited ? '已收藏' : '收藏' }}
            </button>
            <button @click="addToWrongQuestions" class="action-btn wrong-btn">
              加入错题本
            </button>
          </div>
        </div>
      </div>
      <span class="next_item button_style" @click="nextItem" v-if="itemNum < itemDetail.length"></span>
      <span class="submit_item button_style" v-else @click="submitAnswer"></span>
    </div>
  </section>
</template>

<script>
import { mapState, mapActions } from 'vuex'
export default {
  name: 'itemcontainer',
  data() {
    return {
      itemId: null, //题目ID
      choosedNum: null, //选中答案索引
      choosedId: null //选中答案id
    }
  },
  props: ['fatherComponent'],
  computed: {
    ...mapState([
      'itemNum', //第几题
      'level', //第几周
      'itemDetail', //题目详情
      'timer', //计时器
    ]),
    // 判断当前题目是否已收藏
    isFavorited() {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      const currentQuestion = this.itemDetail[this.itemNum - 1];
      return favorites.some(fav => fav.topic_id === currentQuestion.topic_id);
    }
  },
  methods: {
    ...mapActions([
      'addNum', 'initializeData',
    ]),
    // 返回开始页
    goToStart() {
      this.$router.push('/')
    },
    //点击下一题
    nextItem() {
      if (this.choosedNum !== null) {
        this.choosedNum = null;
        //保存答案, 题目索引加一，跳到下一题
        this.addNum(this.choosedId)
      } else {
        alert('您还没有选择答案哦')
      }
    },
    //索引0-3对应答案A-B
    chooseType: type => {
      switch (type) {
        case 0: return 'A';
        case 1: return 'B';
        case 2: return 'C';
        case 3: return 'D';
      }
    },
    //选中的答案信息
    choosed(type, id) {
      this.choosedNum = type;
      this.choosedId = id;
    },
    //到达最后一题，交卷，请空定时器，跳转分数页面
    submitAnswer() {
      if (this.choosedNum !== null) {
        this.addNum(this.choosedId)
        clearInterval(this.timer)
        this.$router.push('score')
      } else {
        alert('您还没有选择答案哦')
      }
    },
    // 收藏/取消收藏题目
    toggleFavorite() {
      const currentQuestion = this.itemDetail[this.itemNum - 1];
      let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      const index = favorites.findIndex(fav => fav.topic_id === currentQuestion.topic_id);

      if (index !== -1) {
        // 取消收藏
        favorites.splice(index, 1);
        alert('已取消收藏');
      } else {
        // 添加收藏
        favorites.push(currentQuestion);
        alert('已收藏');
      }

      localStorage.setItem('favorites', JSON.stringify(favorites));
    },
    // 加入错题本
    addToWrongQuestions() {
      const currentQuestion = this.itemDetail[this.itemNum - 1];
      const userAnswer = this.choosedId;

      if (!userAnswer) {
        alert('请先选择答案');
        return;
      }

      let wrongQuestions = JSON.parse(localStorage.getItem('wrongQuestions') || '[]');
      const index = wrongQuestions.findIndex(q => q.topic_id === currentQuestion.topic_id);

      if (index !== -1) {
        alert('该题目已在错题本中');
        return;
      }

      // 添加到错题本，包含用户答案
      wrongQuestions.push({
        ...currentQuestion,
        userAnswer: userAnswer
      });

      localStorage.setItem('wrongQuestions', JSON.stringify(wrongQuestions));
      alert('已加入错题本');
    }
  },
  created() {
    //初始化信息
    if (this.fatherComponent == 'home') {
      this.initializeData();
      document.body.style.backgroundImage = 'url(./static/img/1-1.jpg)';
    }
  }
}
</script>

<style lang="less">
  .back_to_start{
    position: absolute;
    top: 1rem;
    left: 1rem;
    padding: 0.2rem 0.5rem;
    background-color: rgba(255, 255, 255, 0.8);
    border-radius: 0.5rem;
    font-size: 0.45rem;
    color: #333;
    cursor: pointer;
    z-index: 100;
  }

  .top_tips{
    position: absolute;
    height: 7.35rem;
    width: 3.25rem;
    top: -1.3rem;
    right: 1.6rem;
    background: url(../images/WechatIMG2.png) no-repeat;
    background-size: 100% 100%;
    z-index: 10;
    .num_tip{
      position: absolute;
      left: 0.48rem;
      bottom: 1.1rem;
      height: 0.7rem;
      width: 2.5rem;
      font-size: 0.6rem;
      font-family: '黑体';
      font-weight: 600;
      color: #a57c50;
      text-align: center;
    }
  }
  .item_container_style{
    height: 11.625rem;
    width: 13.15rem;
    background-repeat: no-repeat;
    position: absolute;
    top: 4.1rem;
    left: 1rem;
  }
  .home_logo{
    background-image: url(../images/1-2.png);
    background-size: 13.142rem 100%;
    background-position: right center;
  }
  .item_back{
    background-image: url(../images/2-1.png);
    background-size: 100% 100%;
  }
  .button_style{
        display: block;
        height: 2.1rem;
        width: 4.35rem;
        background-size: 100% 100%;
        position: absolute;
        top: 16.5rem;
        left: 50%;
        margin-left: -2.4rem;
        background-repeat: no-repeat;
  }
  .start{
        background-image: url(../images/1-4.png);
    }
    .next_item{
        background-image: url(../images/2-2.png);
    }
    .submit_item{
        background-image: url(../images/3-1.png);
    }
    .item_list_container{
        position: absolute;
        height: 7.0rem;
        width: 8.0rem;
        top: 2.4rem;
        left: 3rem;
    -webkit-font-smoothing: antialiased;
    }
  .item_title{
    font-size: 0.65rem;
    color: #00e;
    line-height: 0.7rem;
  }
  .item_list{
    font-size: 0;
    margin-top: 0.4rem;
    width: 10rem;
    span{
      display: inline-block;
      font-size: 0.6rem;
      color: #00e;
      vertical-align: middle;
    }
    .option_style{
      height: 0.725rem;
      width: 0.725rem;
      border: 1px solid #fff;
      border-radius: 50%;
      line-height: 0.725rem;
      text-align: center;
      margin-right: 0.3rem;
      font-size: 0.5rem;
      font-family: 'Arial';
    }
    .has_choosed{
      background-color: #ffd400;
      color: #575757;
      border-color: #ffd400;
    }
    .option_detail{
      width: 7.5rem;
      padding-top: 0.11rem;
    }
  }
  // 题目操作按钮样式
  .question-actions{
    margin-top: 0.5rem;
    display: flex;
    justify-content: flex-end;
    gap: 0.3rem;
  }
  .action-btn{
    padding: 0.2rem 0.5rem;
    font-size: 0.45rem;
    border: none;
    border-radius: 0.3rem;
    cursor: pointer;
    background-color: rgba(255, 255, 255, 0.8);
    color: #333;
    transition: all 0.3s ease;
  }
  .action-btn:hover{
    background-color: rgba(255, 255, 255, 1);
    transform: scale(1.05);
  }
  .favorite-btn.favorited{
    background-color: #E91E63;
    color: white;
  }
  .wrong-btn{
    background-color: #F44336;
    color: white;
  }
  .wrong-btn:hover{
    background-color: #D32F2F;
  }
</style>