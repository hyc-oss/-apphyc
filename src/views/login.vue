<template>
  <div class="login-container">
    <!-- 背景渐变层 -->
    <div class="gradient-bg"></div>
    
    <div class="login-content">
      <!-- 登录标题 -->
      <div class="login-header">
        <h1 class="title">欢迎登录</h1>
        <p class="subtitle">请使用账号密码登录</p>
      </div>

      <!-- 登录表单 -->
      <van-form @submit="onLogin">
        <van-field
          v-model="form.username"
          name="username"
          type="text"
          placeholder="用户名/手机号"
          :label="`${usernameIcon} 用户名`"
          label-class="label-icon"
        />

        <van-field
          v-model="form.password"
          name="password"
          type="password"
          placeholder="请输入密码"
          :label="`${passwordIcon} 密码`"
          label-class="label-icon"
        />

        <div class="form-footer">
          <van-checkbox v-model="rememberMe" class="remember-me">记住密码</van-checkbox>
          <a href="/forgot-password" class="forgot-password">忘记密码？</a>
        </div>

        <van-button type="primary" round block class="login-btn" native-type="submit">
          立即登录
        </van-button>

        <div class="register-tip">
          还没有账号？<a href="/register" class="register-link">立即注册</a>
        </div>
      </van-form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
		active: '/service',
      form: {
        username: 'heyachao',
        password: '123456789'
      },
      rememberMe: false,
      usernameIcon: '',
      passwordIcon: ''
    };
  },
  methods: {
    onLogin() {
      if (!this.form.username.trim()) {
        this.$toast('请输入用户名');
        return;
      }
      if (this.form.password.length < 6) {
        this.$toast('密码至少6位');
        return;
      }

      // 模拟登录成功
      this.$toast.success('登录成功');
      setTimeout(() => {
        this.$router.push('/home'); // 确保跳转到正确的路径
      }, 1500);
    }
  }
};
</script>

// <style scoped lang="scss">
// /* ========== 变量定义 ========== */
// $primary-color: #7C4DFF;
// $gradient-start: #667eea;
// $gradient-end: #9F7AEA;
// $accent-color: #FF6B6B; // 新增强调色
// $text-dark: #2D3748;
// $text-light: #718096;
// $border-color: #E2E8F0;
// $success-color: #48BB78; // 成功状态色
// $error-color: #F56565;   // 错误状态色

// /* ========== 动画定义 ========== */
// @keyframes float {
//   0%, 100% { transform: translateY(0); }
//   50% { transform: translateY(-8px); }
// }

// @keyframes gradient-shift {
//   0% { background-position: 0% 50%; }
//   50% { background-position: 100% 50%; }
//   100% { background-position: 0% 50%; }
// }

// /* ========== 基础布局 ========== */
// .login-container {
//   position: relative;
//   min-height: 100vh;
//   display: flex;
//   align-items: center;
//   padding: 2rem;
//   background: linear-gradient(135deg, $gradient-start, $gradient-end);
//   overflow: hidden;
  
//   &::before {
//     content: '';
//     position: absolute;
//     inset: 0;
//     background: linear-gradient(45deg, 
//       darken($gradient-start, 12%), 
//       darken($gradient-end, 18%));
//     opacity: 0.96;
//     z-index: 0;
//     animation: gradient-shift 18s ease infinite;
//   }
// }

// .login-content {
//   position: relative;
//   z-index: 2;
//   width: 100%;
//   max-width: 480px;
//   margin: 0 auto;
//   padding: 2.5rem;
//   background: rgba(255,255,255,0.985);
//   border-radius: 1.5rem;
//   box-shadow: 
//     0 12px 40px rgba(0,0,0,0.15),
//     0 4px 6px rgba(0,0,0,0.03);
//   backdrop-filter: blur(12px);
//   transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  
//   &:hover {
//     transform: translateY(-2%);
//     box-shadow: 
//       0 16px 48px rgba(0,0,0,0.2),
//       0 6px 12px rgba(0,0,0,0.05);
//   }
// }

// /* ========== 标题样式 ========== */
// .login-header {
//   text-align: center;
//   margin-bottom: 2.5rem;
  
//   .title {
//     font-size: 2.2rem;
//     font-weight: 700;
//     color: $text-dark;
//     letter-spacing: -0.5px;
//     margin-bottom: 1rem;
//     position: relative;
//     display: inline-flex;
//     align-items: center;
//     gap: 0.8rem;
    
//     &::after {
//       content: '';
//       width: 2.8rem;
//       height: 3px;
//       background: $primary-color;
//       border-radius: 2px;
//       transition: width 0.3s ease;
//     }
    
//     &:hover::after {
//       width: 4rem;
//     }
//   }
  
//   .subtitle {
//     font-size: 0.95rem;
//     color: rgba($text-light, 0.9);
//     letter-spacing: 0.2px;
//   }
// }

// /* ========== 表单增强 ========== */
// .van-form {
//   .van-field {
//     margin-bottom: 1.6rem;
//     border-radius: 0.8rem;
//     transition: all 0.3s ease;
    
//     &::after { display: none; }
    
//     &__label {
//       width: 7.5rem;
//       color: darken($text-light, 15%);
//       font-weight: 500;
//       transition: all 0.2s ease;
      
//       &::before {
//         content: '';
//         width: 1.8rem;
//         height: 1.8rem;
//         background: currentColor;
//         mask-size: contain;
//         transition: transform 0.2s ease;
//       }
//     }
    
//     &:focus-within {
//       .van-field__label {
//         color: $primary-color;
        
//         &::before {
//           transform: scale(1.15);
//         }
//       }
      
//       .van-field__control {
//         border-color: rgba($primary-color, 0.3);
//         box-shadow: 0 4px 16px rgba($primary-color, 0.12);
//       }
//     }
    
//     &--error {
//       .van-field__control {
//         border-color: rgba($error-color, 0.3) !important;
//         animation: shake 0.4s ease;
//       }
//     }
//   }
  
//   .van-field__control {
//     padding: 0.9rem 1.2rem;
//     border: 2px solid rgba($border-color, 0.6);
//     border-radius: 0.6rem;
//     font-size: 0.95rem;
//     transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    
//     &::placeholder {
//       color: lighten($text-light, 15%);
//       opacity: 0.8;
//     }
//   }
// }

// /* ========== 功能区域 ========== */
// .form-footer {
//   margin: 1.8rem 0;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
  
//   .remember-me {
//     ::v-deep .van-checkbox {
//       &__icon {
//         border-radius: 0.3rem;
//         border-color: rgba($border-color, 0.8);
        
//         &--checked {
//           background: $primary-color;
//           border-color: $primary-color;
//         }
//       }
      
//       &__label {
//         color: rgba($text-light, 0.9);
//         font-size: 0.9rem;
//       }
//     }
//   }
  
//   .forgot-password {
//     color: rgba($primary-color, 0.9);
//     font-size: 0.9rem;
//     font-weight: 500;
//     text-decoration: none;
//     position: relative;
    
//     &::after {
//       content: '';
//       position: absolute;
//       bottom: -0.15rem;
//       left: 0;
//       width: 0;
//       height: 1px;
//       background: currentColor;
//       transition: width 0.3s ease;
//     }
    
//     &:hover::after {
//       width: 100%;
//     }
//   }
// }

// /* ========== 按钮优化 ========== */
// .login-btn {
//   background: linear-gradient(
//     135deg,
//     lighten($gradient-start, 4%),
//     lighten($gradient-end, 4%)
//   );
//   height: 3.2rem;
//   font-weight: 600;
//   letter-spacing: 0.3px;
//   border: none;
//   transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  
//   &:hover {
//     transform: translateY(-2px);
//     box-shadow: 
//       0 8px 24px rgba($gradient-start, 0.25),
//       0 4px 8px rgba($gradient-start, 0.1);
//   }
  
//   &:active {
//     transform: translateY(0);
//     box-shadow: 0 4px 12px rgba($gradient-start, 0.2);
//   }
  
//   &[disabled] {
//     opacity: 0.7;
//     transform: none !important;
//     box-shadow: none !important;
//   }
// }

// /* ========== 注册提示 ========== */
// .register-tip {
//   margin-top: 2rem;
//   text-align: center;
//   color: rgba($text-light, 0.9);
//   font-size: 0.9rem;
  
//   .register-link {
//     color: $primary-color;
//     font-weight: 600;
//     margin-left: 0.4rem;
//     text-decoration: none;
//     position: relative;
    
//     &::after {
//       content: '';
//       position: absolute;
//       bottom: -0.15rem;
//       left: 0;
//       width: 100%;
//       height: 1px;
//       background: currentColor;
//       transform-origin: right;
//       transition: transform 0.3s ease;
//       transform: scaleX(0);
//     }
    
//     &:hover::after {
//       transform: scaleX(1);
//       transform-origin: left;
//     }
//   }
// }

// /* ========== 响应式设计 ========== */
// @media (max-width: 480px) {
//   .login-container {
//     padding: 1.5rem;
//   }
  
//   .login-content {
//     padding: 2rem 1.5rem;
//     border-radius: 1.2rem;
    
//     &:hover {
//       transform: none;
//       box-shadow: 0 12px 36px rgba(0,0,0,0.15);
//     }
//   }
  
//   .van-form .van-field__label {
//     width: auto;
//     font-size: 0.9rem;
//   }
  
//   .login-btn {
//     height: 3rem;
//     font-size: 0.95rem;
//   }
// }

// @keyframes shake {
//   0%, 100% { transform: translateX(0); }
//   20%, 60% { transform: translateX(6px); }
//   40%, 80% { transform: translateX(-6px); }
// }
// </style>


<style scoped lang="scss">
/* ========== 变量定义 ========== */
$primary-color: #7C4DFF;
$gradient-start: #667eea;
$gradient-end: #9F7AEA;
$accent-color: #FF6B6B; // 新增强调色
$text-dark: #2D3748;
$text-light: #718096;
$border-color: #E2E8F0;
$success-color: #48BB78; // 成功状态色
$error-color: #F56565;   // 错误状态色

/* ========== 动画定义 ========== */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* ========== 基础布局 ========== */
.login-container {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 2rem;
  background: linear-gradient(135deg, $gradient-start, $gradient-end);
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(45deg, 
      darken($gradient-start, 12%), 
      darken($gradient-end, 18%));
    opacity: 0.96;
    z-index: 0;
    animation: gradient-shift 18s ease infinite;
  }
}

.login-content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 2.5rem;
  background: rgba(255,255,255,0.985);
  border-radius: 1.5rem;
  box-shadow: 
    0 12px 40px rgba(0,0,0,0.15),
    0 4px 6px rgba(0,0,0,0.03);
  backdrop-filter: blur(12px);
  transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  
  &:hover {
    transform: translateY(-2%);
    box-shadow: 
      0 16px 48px rgba(0,0,0,0.2),
      0 6px 12px rgba(0,0,0,0.05);
  }
}

/* ========== 标题样式 ========== */
.login-header {
  text-align: center;
  margin-bottom: 2.5rem;
  
  .title {
    font-size: 2.2rem;
    font-weight: 700;
    color: $text-dark;
    letter-spacing: -0.5px;
    margin-bottom: 1rem;
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    
    &::after {
      content: '';
      width: 2.8rem;
      height: 3px;
      background: $primary-color;
      border-radius: 2px;
      transition: width 0.3s ease;
    }
    
    &:hover::after {
      width: 4rem;
    }
  }
  
  .subtitle {
    font-size: 0.95rem;
    color: rgba($text-light, 0.9);
    letter-spacing: 0.2px;
  }
}

/* ========== 表单增强 ========== */
.van-form {
  .van-field {
    margin-bottom: 1.6rem;
    border-radius: 0.8rem;
    transition: all 0.3s ease;
    
    &::after { display: none; }
    
    &__label {
      width: 7.5rem;
      color: darken($text-light, 15%);
      font-weight: 500;
      transition: all 0.2s ease;
      
      &::before {
        content: '';
        width: 1.8rem;
        height: 1.8rem;
        background: currentColor;
        mask-size: contain;
        transition: transform 0.2s ease;
      }
    }
    
    &:focus-within {
      .van-field__label {
        color: $primary-color;
        
        &::before {
          transform: scale(1.15);
        }
      }
      
      .van-field__control {
        border-color: rgba($primary-color, 0.3);
        box-shadow: 0 4px 16px rgba($primary-color, 0.12);
      }
    }
    
    &--error {
      .van-field__control {
        border-color: rgba($error-color, 0.3) !important;
        animation: shake 0.4s ease;
      }
    }
  }
  
  .van-field__control {
    padding: 0.9rem 1.2rem;
    border: 2px solid rgba($border-color, 0.6);
    border-radius: 0.6rem;
    font-size: 0.95rem;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    
    &::placeholder {
      color: lighten($text-light, 15%);
      opacity: 0.8;
    }
  }
}

/* ========== 功能区域 ========== */
.form-footer {
  margin: 1.8rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .remember-me {
    ::v-deep .van-checkbox {
      &__icon {
        border-radius: 0.3rem;
        border-color: rgba($border-color, 0.8);
        
        &--checked {
          background: $primary-color;
          border-color: $primary-color;
        }
      }
      
      &__label {
        color: rgba($text-light, 0.9);
        font-size: 0.9rem;
      }
    }
  }
  
  .forgot-password {
    color: rgba($primary-color, 0.9);
    font-size: 0.9rem;
    font-weight: 500;
    text-decoration: none;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -0.15rem;
      left: 0;
      width: 0;
      height: 1px;
      background: currentColor;
      transition: width 0.3s ease;
    }
    
    &:hover::after {
      width: 100%;
    }
  }
}

/* ========== 按钮优化 ========== */
.login-btn {
  background: linear-gradient(
    135deg,
    lighten($gradient-start, 4%),
    lighten($gradient-end, 4%)
  );
  height: 3.2rem;
  font-weight: 600;
  letter-spacing: 0.3px;
  border: none;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 
      0 8px 24px rgba($gradient-start, 0.25),
      0 4px 8px rgba($gradient-start, 0.1);
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: 0 4px 12px rgba($gradient-start, 0.2);
  }
  
  &[disabled] {
    opacity: 0.7;
    transform: none !important;
    box-shadow: none !important;
  }
}

/* ========== 注册提示 ========== */
.register-tip {
  margin-top: 2rem;
  text-align: center;
  color: rgba($text-light, 0.9);
  font-size: 0.9rem;
  
  .register-link {
    color: $primary-color;
    font-weight: 600;
    margin-left: 0.4rem;
    text-decoration: none;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -0.15rem;
      left: 0;
      width: 100%;
      height: 1px;
      background: currentColor;
      transform-origin: right;
      transition: transform 0.3s ease;
      transform: scaleX(0);
    }
    
    &:hover::after {
      transform: scaleX(1);
      transform-origin: left;
    }
  }
}

/* ========== 响应式设计 ========== */
@media (max-width: 480px) {
  .login-container {
    padding: 1.5rem;
  }
  
  .login-content {
    padding: 2rem 1.5rem;
    border-radius: 1.2rem;
    
    &:hover {
      transform: none;
      box-shadow: 0 12px 36px rgba(0,0,0,0.15);
    }
  }
  
  .van-form .van-field__label {
    width: auto;
    font-size: 0.9rem;
  }
  
  .login-btn {
    height: 3rem;
    font-size: 0.95rem;
  }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(6px); }
  40%, 80% { transform: translateX(-6px); }
}
</style>