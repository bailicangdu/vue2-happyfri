<template>
  	<div>
    	<button class="back_to_start" @click="backToStart">返回开始页</button>
    	<div class="your_scores_container">
            <header class="your_scores"><span class="score_num">{{score}}</span><span class="fenshu">分！</span></header>
            <div class="result_tip">{{scoreTips}}</div>
        </div>
        <div class="wrong_button" @click="showWrongQuestions">查看错题</div>
        <div class="share_button" @click="showCover"></div>
        <div class="share_code">
            <header class="share_header">关注葡萄之家，获取答案。</header>
            <img src="../../images/4-4.png" height="212" width="212" class="code_img"> 
        </div>
        <div class="share_cover" v-show="showHide" @click="showCover">
            <img src="../../images/5-2.png" class="share_img">
        </div>
        <div class="wrong_cover" v-show="showWrong" @click="hideWrongQuestions">
            <div class="wrong_container">
                <header class="wrong_header">共错了 {{wrongQuestions.length}} 题</header>
                <div class="wrong_list">
                    <div class="wrong_item" v-for="(item, index) in wrongQuestions" :key="index">
                        <div class="question_num">第 {{index + 1}} 题</div>
                        <div class="question_content">{{item.question}}</div>
                        <div class="answer_info">
                            <div class="user_answer">你的答案：{{item.userAnswer}}</div>
                            <div class="correct_answer">正确答案：{{item.correctAnswer}}</div>
                        </div>
                    </div>
                </div>
                <div class="close_button" @click="hideWrongQuestions">关闭</div>
            </div>
        </div>
  	</div>
</template>

<script>
import {mapState} from 'vuex';
export default {
	name: 'score',
    data(){
        return {
            showHide: false, //是否显示分享提示
            showWrong: false, //是否显示错题列表
            score: 0, //分数
            scoreTips:'', //分数提示
            rightAnswer: [2, 7, 12, 13, 18], //正确答案
            scoreTipsArr:['你说，是不是把知识都还给小学老师了？','还不错，但还需要继续加油哦！','不要嘚瑟还有进步的空间！','智商离爆表只差一步了！','你也太聪明啦，葡萄之家欢迎你！'],
            wrongQuestions: [], //错题列表
            questions: [
                { question: '1. 以下哪个是正确的？', options: ['选项1', '选项2', '选项3', '选项4'], correctAnswer: '选项3' },
                { question: '2. 以下哪个是正确的？', options: ['选项5', '选项6', '选项7', '选项8'], correctAnswer: '选项7' },
                { question: '3. 以下哪个是正确的？', options: ['选项9', '选项10', '选项11', '选项12'], correctAnswer: '选项12' },
                { question: '4. 以下哪个是正确的？', options: ['选项13', '选项14', '选项15', '选项16'], correctAnswer: '选项13' },
                { question: '5. 以下哪个是正确的？', options: ['选项17', '选项18', '选项19', '选项20'], correctAnswer: '选项18' }
            ]
        }
    },
    computed: mapState(['answerid']),
	created(){
        this.computedScore();
        this.getScoreTip();
        this.getWrongQuestions();
        document.body.style.backgroundImage = 'url(./static/img/4-1.jpg)';
    },
    methods: {
        //计算分数
        computedScore(){
            this.answerid.forEach((item, index) => {
                if (item == this.rightAnswer[index]) {
                    this.score += 20;
                }
            })
        },
        //是否显示分享提示
        showCover: function (){
            this.showHide = !this.showHide;
        },
        //根据分数显示提示
        getScoreTip: function (){
          let index = Math.ceil(this.score/20)-1;
          this.scoreTips = this.scoreTipsArr[index];
        },
        //获取错题列表
        getWrongQuestions(){
            this.answerid.forEach((item, index) => {
                if (item != this.rightAnswer[index]) {
                    this.wrongQuestions.push({
                        question: this.questions[index].question,
                        userAnswer: this.questions[index].options[item - 1],
                        correctAnswer: this.questions[index].correctAnswer
                    });
                }
            });
        },
        //显示错题列表
        showWrongQuestions(){
            this.showWrong = true;
        },
        //隐藏错题列表
        hideWrongQuestions(){
            this.showWrong = false;
        },
        //返回开始页
        backToStart() {
            this.$router.push('/start');
        }
    },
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
    body{
        background-image: url(../../images/4-1.jpg);
        padding-top: 1.2rem;
    }
    .your_scores_container{
        width: 9.7rem;
        height: 9.1rem;
        background: url(../../images/4-2.png) no-repeat;
        background-size: 100% 100%;
        margin: 0 auto 0;
        position: relative;
        .your_scores{
            position: absolute;
            width: 100%;
            text-indent: 3.3rem;
            top: 4.7rem;
            font-size: 1.4rem;
            font-weight: 900;
            -webkit-text-stroke: 0.05rem #412318;
            font-family: 'Microsoft YaHei';
            .score_num{
                font-family: Tahoma,Helvetica,Arial;
                color: #a51d31;
            }
            .fenshu{
                color: #a51d31;
            }
        }
        .result_tip{
            position: absolute;
            top: 7rem;
            width: 9rem;
            left: 0.6rem;
            color: #3e2415;
            font-size: 0.65rem;
            text-align: center;
        }
    }
    .wrong_button{
        width: 6.025rem;
        height: 2.4rem;
        margin: 0.8rem auto 0;
        background: #a51d31;
        color: white;
        text-align: center;
        line-height: 2.4rem;
        font-size: 0.8rem;
        border-radius: 1.2rem;
        font-weight: bold;
    }
    .share_button{
        width: 6.025rem;
        height: 2.4rem;
        margin: 0.8rem auto 0;
        background: url(../../images/4-3.png) no-repeat 0.4rem 0;
        background-size: 5.825rem 100%;
    }
    .share_code{
        width: 5.3rem;
        margin: 1.5rem auto 0;
        .share_header{
            color: #664718;
            font-size: 0.475rem;
            font-family: 'Microsoft YaHei';
            width: 7rem;
            font-weight: 500;
        }
        .code_img{
            height: 5.3rem;
            width: 5.3rem;
            margin-top: 0.5rem;
        }
    }
    .share_cover{
        position: fixed;
        bottom: 0;
        right: 0;
        top: 0;
        left: 0;
        background: url(../../images/5-1.png) no-repeat;
        background-size: 100% 100%;
        opacity: 0.92;
    }
    .share_img{
        height: 10.975rem;
        width: 11.95rem;
        position: fixed;
        top: 0.5rem;
        left: 50%;
        margin-left: -5.975rem;
    }
    .wrong_cover{
        position: fixed;
        bottom: 0;
        right: 0;
        top: 0;
        left: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .wrong_container{
        width: 90%;
        max-height: 80%;
        background: white;
        border-radius: 0.5rem;
        padding: 1rem;
        overflow-y: auto;
    }
    .wrong_header{
        font-size: 1rem;
        font-weight: bold;
        color: #a51d31;
        text-align: center;
        margin-bottom: 1rem;
    }
    .wrong_list{
        margin-bottom: 1rem;
    }
    .wrong_item{
        border-bottom: 1px solid #eee;
        padding-bottom: 0.8rem;
        margin-bottom: 0.8rem;
    }
    .wrong_item:last-child{
        border-bottom: none;
        margin-bottom: 0;
        padding-bottom: 0;
    }
    .question_num{
        font-size: 0.9rem;
        font-weight: bold;
        color: #333;
        margin-bottom: 0.5rem;
    }
    .question_content{
        font-size: 0.8rem;
        color: #666;
        margin-bottom: 0.5rem;
    }
    .answer_info{
        font-size: 0.75rem;
    }
    .user_answer{
        color: #ff6b6b;
        margin-bottom: 0.3rem;
    }
    .correct_answer{
        color: #4ecdc4;
    }
    .close_button{
        width: 100%;
        height: 2rem;
        background: #a51d31;
        color: white;
        text-align: center;
        line-height: 2rem;
        font-size: 0.8rem;
        border-radius: 1rem;
        font-weight: bold;
        margin-top: 1rem;
    }
</style>
