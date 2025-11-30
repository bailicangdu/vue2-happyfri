<template>
  <div class="profile_container">
    <div class="profile_header">
      <h2 class="profile_title">个人中心</h2>
    </div>
    <div class="profile_content">
      <div class="user_info">
        <h3 class="info_title">用户信息</h3>
        <div class="info_item">
          <label class="info_label">用户名：</label>
          <span class="info_value">{{currentUser.username}}</span>
        </div>
      </div>
      
      <div class="edit_section">
        <h3 class="section_title">修改信息</h3>
        <form class="edit_form">
          <div class="form_group">
            <label for="newUsername" class="form_label">新用户名</label>
            <input type="text" id="newUsername" v-model="newUsername" class="form_input" placeholder="请输入新用户名">
          </div>
          <div class="form_group">
            <label for="newPassword" class="form_label">新密码</label>
            <input type="password" id="newPassword" v-model="newPassword" class="form_input" placeholder="请输入6位以上新密码">
          </div>
          <div class="form_group">
            <label for="confirmNewPassword" class="form_label">确认新密码</label>
            <input type="password" id="confirmNewPassword" v-model="confirmNewPassword" class="form_input" placeholder="请再次输入新密码">
          </div>
          <button type="button" @click="updateUserInfo" class="update_btn">更新信息</button>
        </form>
      </div>
      
      <div class="logout_section">
        <button type="button" @click="logout" class="logout_btn">退出登录</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'profile',
  data() {
    return {
      currentUser: {},
      newUsername: '',
      newPassword: '',
      confirmNewPassword: ''
    }
  },
  methods: {
    updateUserInfo() {
      // 表单验证
      if (!this.newUsername && !this.newPassword) {
        alert('请输入要修改的信息');
        return;
      }
      
      if (this.newPassword && this.newPassword.length < 6) {
        alert('密码长度不能少于6位');
        return;
      }
      
      if (this.newPassword && this.newPassword !== this.confirmNewPassword) {
        alert('两次输入的密码不一致');
        return;
      }
      
      // 从本地存储获取用户信息
      let users = JSON.parse(localStorage.getItem('users')) || [];
      
      // 找到当前用户
      const userIndex = users.findIndex(u => u.id === this.currentUser.id);
      if (userIndex === -1) {
        alert('用户不存在');
        return;
      }
      
      // 更新用户信息
      if (this.newUsername) {
        // 检查新用户名是否已存在
        const existingUser = users.find(u => u.username === this.newUsername && u.id !== this.currentUser.id);
        if (existingUser) {
          alert('用户名已存在');
          return;
        }
        users[userIndex].username = this.newUsername;
      }
      
      if (this.newPassword) {
        users[userIndex].password = this.newPassword;
      }
      
      // 保存到本地存储
      localStorage.setItem('users', JSON.stringify(users));
      
      // 更新当前用户信息
      this.currentUser = users[userIndex];
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
      
      alert('信息更新成功');
      
      // 清空表单
      this.newUsername = '';
      this.newPassword = '';
      this.confirmNewPassword = '';
    },
    logout() {
      // 清除当前用户信息
      localStorage.removeItem('currentUser');
      this.$router.push('/login');
    }
  },
  created() {
    // 检查是否已登录
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
      this.$router.push('/login');
      return;
    }
    
    this.currentUser = currentUser;
    
    // 设置背景图片
    document.body.style.backgroundImage = 'url(./static/img/1-1.jpg)';
  }
}
</script>

<style lang="less" scoped>
.profile_container {
  width: 100%;
  height: 100%;
  padding: 1rem;
}

.profile_header {
  text-align: center;
  margin-bottom: 1rem;
}

.profile_title {
  font-size: 0.9rem;
  font-weight: bold;
  color: #333;
}

.profile_content {
  max-width: 5rem;
  margin: 0 auto;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 0.3rem;
  padding: 0.8rem;
  box-shadow: 0 0 1rem rgba(0, 0, 0, 0.1);
}

.user_info {
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.info_title {
  font-size: 0.6rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.5rem;
}

.info_item {
  display: flex;
  align-items: center;
  font-size: 0.5rem;
  color: #666;
}

.info_label {
  margin-right: 0.3rem;
}

.info_value {
  font-weight: bold;
  color: #333;
}

.edit_section {
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.section_title {
  font-size: 0.6rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.5rem;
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

.update_btn {
  width: 100%;
  height: 1rem;
  background-color: #2196F3;
  color: white;
  font-size: 0.55rem;
  border-radius: 0.2rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #1976D2;
  }
}

.settings_section {
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.setting_item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.5rem;
  color: #666;
}

.setting_label {
  margin-right: 0.3rem;
}

.study_tools {
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.tool_list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tool_item {
  display: block;
  padding: 0.3rem 0.5rem;
  background-color: #42b983;
  color: white;
  text-decoration: none;
  border-radius: 0.2rem;
  font-size: 0.5rem;
  text-align: center;
}

.tool_item:hover {
  background-color: #359469;
}

.logout_section {
  margin-top: 1rem;
  display: flex;
  gap: 0.5rem;
}

.back_btn {
  flex: 1;
  padding: 0.3rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 0.2rem;
  font-size: 0.5rem;
  cursor: pointer;
}

.back_btn:hover {
  background-color: #359469;
}

.logout_btn {
  flex: 1;
  padding: 0.3rem;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 0.2rem;
  font-size: 0.5rem;
  cursor: pointer;
}

.logout_btn:hover {
  background-color: #c0392b;
}
</style>