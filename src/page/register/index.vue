<template>
  <div class="register_container">
    <div class="register_box">
      <h2 class="register_title">注册账号</h2>
      <form class="register_form">
        <div class="form_group">
          <label for="username" class="form_label">用户名</label>
          <input type="text" id="username" v-model="username" class="form_input" placeholder="请输入用户名">
        </div>
        <div class="form_group">
          <label for="password" class="form_label">密码</label>
          <input type="password" id="password" v-model="password" class="form_input" placeholder="请输入6位以上密码">
        </div>
        <div class="form_group">
          <label for="confirmPassword" class="form_label">确认密码</label>
          <input type="password" id="confirmPassword" v-model="confirmPassword" class="form_input" placeholder="请再次输入密码">
        </div>
        <button type="button" @click="register" class="register_btn">注册</button>
        <div class="form_footer">
          <span>已有账号？</span>
          <a @click="goToLogin" class="login_link">立即登录</a>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'register',
  data() {
    return {
      username: '',
      password: '',
      confirmPassword: ''
    }
  },
  methods: {
    register() {
      // 表单验证
      if (!this.username) {
        alert('请输入用户名');
        return;
      }
      
      if (this.password.length < 6) {
        alert('密码长度不能少于6位');
        return;
      }
      
      if (this.password !== this.confirmPassword) {
        alert('两次输入的密码不一致');
        return;
      }
      
      // 从本地存储获取用户信息
      let users = JSON.parse(localStorage.getItem('users')) || [];
      
      // 检查用户名是否已存在
      const existingUser = users.find(u => u.username === this.username);
      if (existingUser) {
        alert('用户名已存在');
        return;
      }
      
      // 创建新用户
      const newUser = {
        username: this.username,
        password: this.password,
        id: Date.now() // 使用时间戳作为唯一ID
      };
      
      // 添加到用户列表
      users.push(newUser);
      
      // 保存到本地存储
      localStorage.setItem('users', JSON.stringify(users));
      
      alert('注册成功，请登录');
      this.$router.push('/login');
    },
    goToLogin() {
      this.$router.push('/login');
    },
    createDefaultUsers() {
      const defaultUsers = [
        { id: 1, username: 'test1', password: '123456' },
        { id: 2, username: 'test2', password: '123456' },
        { id: 3, username: 'admin', password: 'admin123' }
      ];
      
      localStorage.setItem('users', JSON.stringify(defaultUsers));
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
    
    // 创建默认测试用户
    this.createDefaultUsers();
  },
  mounted() {
    // 检查是否已创建默认用户
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.length === 0) {
      this.createDefaultUsers();
    }
  }
}
</script>

<style lang="less" scoped>
.register_container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}

.register_box {
  width: 100%;
  max-width: 4rem;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 0.3rem;
  padding: 0.8rem;
  box-shadow: 0 0 1rem rgba(0, 0, 0, 0.1);
}

.register_title {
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

.register_btn {
  width: 100%;
  height: 1rem;
  background-color: #4CAF50;
  color: white;
  font-size: 0.55rem;
  border-radius: 0.2rem;
  cursor: pointer;
  margin-bottom: 0.5rem;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #388E3C;
  }
}

.form_footer {
  text-align: center;
  font-size: 0.45rem;
  color: #666;
}

.login_link {
  color: #4CAF50;
  cursor: pointer;
  margin-left: 0.2rem;
  
  &:hover {
    text-decoration: underline;
  }
}
</style>