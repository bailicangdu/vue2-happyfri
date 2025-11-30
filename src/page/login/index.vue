<template>
  <div class="login_container">
    <div class="login_box">
      <h2 class="login_title">欢乐星期五</h2>
      <form class="login_form">
        <div class="form_group">
          <label for="username" class="form_label">用户名</label>
          <input type="text" id="username" v-model="username" class="form_input" placeholder="请输入用户名">
        </div>
        <div class="form_group">
          <label for="password" class="form_label">密码</label>
          <input type="password" id="password" v-model="password" class="form_input" placeholder="请输入密码">
        </div>
        <button type="button" @click="login" class="login_btn">登录</button>
        <div class="form_footer">
          <span>还没有账号？</span>
          <a @click="goToRegister" class="register_link">立即注册</a>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'login',
  data() {
    return {
      username: '',
      password: ''
    }
  },
  methods: {
    login() {
      if (!this.username || !this.password) {
        alert('请输入用户名和密码');
        return;
      }
      
      // 从本地存储获取用户信息
      const users = JSON.parse(localStorage.getItem('users')) || [];
      const user = users.find(u => u.username === this.username && u.password === this.password);
      
      if (user) {
        // 登录成功，保存当前用户信息
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.$router.push('/start');
      } else {
        alert('用户名或密码错误');
      }
    },
    goToRegister() {
      this.$router.push('/register');
    }
  },
  created() {
    // 检查是否已登录
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      this.$router.push('/start');
    }
    
    // 设置背景图片
    document.body.style.backgroundImage = 'url(./static/img/1-1.jpg)';
  }
}
</script>

<style lang="less" scoped>
.login_container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}

.login_box {
  width: 100%;
  max-width: 4rem;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 0.3rem;
  padding: 0.8rem;
  box-shadow: 0 0 1rem rgba(0, 0, 0, 0.1);
}

.login_title {
  text-align: center;
  font-size: 0.8rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.8rem;
}

.form_group {
  margin-bottom: 0.6rem;
}

.form_label {
  display: block;
  font-size: 0.5rem;
  color: #666;
  margin-bottom: 0.2rem;
}

.form_input {
  width: 100%;
  height: 1rem;
  padding: 0 0.3rem;
  border: 1px solid #ddd;
  border-radius: 0.2rem;
  font-size: 0.5rem;
}

.login_btn {
  width: 100%;
  height: 1rem;
  background-color: #2196F3;
  color: white;
  font-size: 0.55rem;
  border-radius: 0.2rem;
  cursor: pointer;
  margin-bottom: 0.5rem;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #1976D2;
  }
}

.form_footer {
  text-align: center;
  font-size: 0.45rem;
  color: #666;
}

.register_link {
  color: #2196F3;
  cursor: pointer;
  margin-left: 0.2rem;
  
  &:hover {
    text-decoration: underline;
  }
}
</style>