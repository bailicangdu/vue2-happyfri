<template>
  	<div>
    	<!-- 返回开始页按钮 -->
    	<div class="back_to_start" @click="goToStart">返回开始页</div>
    	<div class="your_scores_container">
            <header class="your_scores"><span class="score_num">{{score}}</span><span class="fenshu">分！</span></header>
            <div class="result_tip">{{scoreTips}}</div>
        </div>
        <!-- 查看错题按钮 -->
        <div class="wrong_question_button" @click="showWrongQuestions">查看错题</div>
        <div class="share_button" @click="showCover"></div>
        <div class="share_code">
            <header class="share_header">关注葡萄之家，获取答案。</header>
            <img src="../../images/4-4.png" height="212" width="212" class="code_img"> 
        </div>
        <!-- 错题展示弹窗 -->
        <div class="wrong_question_cover" v-show="showWrong" @click="hideWrongQuestions">
            <div class="wrong_question_container" @click.stop>
                <header class="wrong_question_header">
                    <h3>错题本</h3>
                    <span class="close_btn" @click="hideWrongQuestions">×</span>
                </header>
                <div class="wrong_question_count">共错了 {{wrongQuestions.length}} 题</div>
                <div class="wrong_question_list">
                    <div class="wrong_question_item" v-for="(item, index) in wrongQuestions" :key="index">
                        <div class="question_num">第 {{index + 1}} 题</div>
                        <div class="question_content">{{item.question}}</div>
                        <div class="answers">
                            <div class="user_answer">你的答案：{{item.userAnswer}}</div>
                            <div class="correct_answer">正确答案：{{item.correctAnswer}}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="share_cover" v-show="showHide" @click="showCover">
            <img src="../../images/5-2.png" class="share_img">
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
            showWrong: false, //是否显示错题
            score: 0, //分数
            scoreTips:'', //分数提示
            rightAnswer: [2, 7, 12, 13, 18], //正确答案
            scoreTipsArr:['你说，是不是把知识都还给小学老师了？','还不错，但还需要继续加油哦！','不要嘚瑟还有进步的空间！','智商离爆表只差一步了！','你也太聪明啦，葡萄之家欢迎你！'],
            wrongQuestions: [], //错题列表
            // 模拟题目数据
            questions: [
                { id: 1, question: '以下哪个是正确的？', options: ['选项A', '选项B', '选项C', '选项D'], correct: 2, correctText: '选项C' },
                { id: 2, question: '这道题的答案是？', options: ['选项A', '选项B', '选项C', '选项D', '选项E', '选项F', '选项G'], correct: 7, correctText: '选项G' },
                { id: 3, question: '请选择正确答案', options: ['选项A', '选项B', '选项C', '选项D', '选项E', '选项F', '选项G', '选项H', '选项I', '选项J', '选项K', '选项L'], correct: 12, correctText: '选项L' },
                { id: 4, question: '哪个选项是对的？', options: ['选项A', '选项B', '选项C', '选项D', '选项E', '选项F', '选项G', '选项H', '选项I', '选项J', '选项K', '选项L', '选项M'], correct: 13, correctText: '选项M' },
                { id: 5, question: '最后一题的答案是？', options: ['选项A', '选项B', '选项C', '选项D', '选项E', '选项F', '选项G', '选项H', '选项I', '选项J', '选项K', '选项L', '选项M', '选项N', '选项O', '选项P', '选项Q', '选项R'], correct: 18, correctText: '选项R' }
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
        // 返回开始页
        goToStart() {
            this.$router.push('/')
        },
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
        getWrongQuestions: function(){
            this.wrongQuestions = [];
            this.answerid.forEach((item, index) => {
                if (item != this.rightAnswer[index]) {
                    const question = this.questions[index];
                    this.wrongQuestions.push({
                        question: question.question,
                        userAnswer: question.options[item - 1] || '未作答',
                        correctAnswer: question.correctText
                    });
                }
            });
        },
        //显示错题
        showWrongQuestions: function(){
            this.showWrong = true;
        },
        //隐藏错题
        hideWrongQuestions: function(){
            this.showWrong = false;
        }
    },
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
    .wrong_question_button{
        width: 6.025rem;
        height: 2.4rem;
        margin: 0.8rem auto 0;
        background: #ff6b6b;
        color: white;
        border-radius: 1.2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.7rem;
        font-weight: bold;
        box-shadow: 0 0.2rem 0.5rem rgba(0,0,0,0.2);
    }
    .wrong_question_button:active{
        transform: scale(0.95);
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
    /* 错题展示样式 */
    .wrong_question_cover{
        position: fixed;
        bottom: 0;
        right: 0;
        top: 0;
        left: 0;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }
    .wrong_question_container{
        width: 90%;
        max-width: 10rem;
        max-height: 80vh;
        background: white;
        border-radius: 0.5rem;
        overflow: hidden;
        box-shadow: 0 0.5rem 2rem rgba(0,0,0,0.3);
    }
    .wrong_question_header{
        background: #ff6b6b;
        color: white;
        padding: 0.5rem 0.7rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.8rem;
        font-weight: bold;
    }
    .close_btn{
        font-size: 1.2rem;
        cursor: pointer;
    }
    .wrong_question_count{
        padding: 0.5rem 0.7rem;
        background: #f8f9fa;
        color: #666;
        font-size: 0.65rem;
        border-bottom: 1px solid #e9ecef;
    }
    .wrong_question_list{
        padding: 0.5rem;
        max-height: calc(80vh - 4rem);
        overflow-y: auto;
    }
    .wrong_question_item{
        margin-bottom: 0.8rem;
        padding-bottom: 0.8rem;
        border-bottom: 1px solid #e9ecef;
    }
    .wrong_question_item:last-child{
        border-bottom: none;
        margin-bottom: 0;
        padding-bottom: 0;
    }
    .question_num{
        font-weight: bold;
        color: #333;
        margin-bottom: 0.3rem;
        font-size: 0.7rem;
    }
    .question_content{
        color: #333;
        margin-bottom: 0.5rem;
        font-size: 0.65rem;
        line-height: 1.4;
    }
    .answers{
        font-size: 0.6rem;
    }
    .user_answer{
        color: #dc3545;
        margin-bottom: 0.2rem;
    }
    .correct_answer{
        color: #28a745;
    }
</style>
