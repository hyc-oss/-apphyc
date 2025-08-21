<template>
    <div class="user-container">
        <!-- 顶部导航栏 -->
        <van-nav-bar title="个人信息" fixed placeholder />

        <!-- 个人信息主体 -->
        <div class="profile-section">
            <!-- 头像与基本信息 -->
            <div class="user-info">
                <van-image
                    round
                    width="80px"
                    height="80px"
                    fit="cover"
                    :src="userInfo.avatar || require('@/assets/logo.png')"
                    class="user-avatar"
                />
                <div class="user-meta">
                    <h2 class="username">{{ userInfo.nickname || '外卖用户' }}</h2>
                    <van-button 
                        round 
                        size="small" 
                        icon="edit"
                        @click="showEditDialog"
                    >编辑资料</van-button>
                </div>
            </div>

            <!-- 详细信息面板 -->
            <van-cell-group inset>
                <van-cell title="账号" :value="userInfo.account" icon="contact" />
                <van-cell title="手机号" :value="maskPhone(userInfo.phone)" icon="phone" />
                <van-cell 
                    title="实名认证" 
                    :value="userInfo.certified ? '已认证' : '立即认证'" 
                    icon="certificate"
                    is-link
                    :class="{ 'unverified': !userInfo.certified }"
                    @click="handleCertification"
                />
            </van-cell-group>

            <!-- 金融功能卡片 -->
            <div class="finance-card">
                <div class="finance-item" @click="$router.push('/points')">
                    <div class="icon-box points">
                        <van-icon name="points" size="20" />
                    </div>
                    <div class="info">
                        <span class="label">积分</span>
                        <span class="value">{{ userInfo.points || 0 }}</span>
                    </div>
                </div>
                <div class="finance-item" @click="$router.push('/wallet')">
                    <div class="icon-box wallet">
                        <van-icon name="gold-coin" size="20" />
                    </div>
                    <div class="info">
                        <span class="label">钱包</span>
                        <span class="value">¥{{ userInfo.balance || '0.00' }}</span>
                    </div>
                </div>
                <div class="finance-item" @click="$router.push('/coupons')">
                    <div class="icon-box coupons">
                        <van-icon name="coupon" size="20" />
                    </div>
                    <div class="info">
                        <span class="label">优惠券</span>
                        <span class="value">{{ userInfo.coupons || 0 }}张</span>
                    </div>
                </div>
            </div>

            <!-- 退出登录 -->
            <div class="action-section">
                <van-button 
                    round 
                    block 
                    type="danger" 
                    class="logout-btn"
                    @click="handleLogout"
                >
                    <van-icon name="revoke" class="btn-icon" />
                    退出登录
                </van-button>
            </div>
        </div>

        <!-- 底部导航 -->
        <van-tabbar v-model="active" route>
          <van-tabbar-item to="/community" icon="fire-o">社区</van-tabbar-item>
          <van-tabbar-item to="/analysis" icon="chart-trending-o">数据分析</van-tabbar-item>
          <van-tabbar-item to="/home" icon="shop-o">首页</van-tabbar-item>
          <van-tabbar-item to="/mine" icon="user-circle-o">我的</van-tabbar-item>
        </van-tabbar>
    </div>
</template>
<script>
export default {
    data() {
        return {
            active: '/mine',
            userInfo: {
                account: 'ele_9527',
                nickname: '美食探索者',
                phone: '13812345678',
                certified: false,
                points: 1580,
                balance: 256.50,
                coupons: 3,
                avatar: 'https://picsum.photos/80'
            }
        }
    },
    methods: {
        // 手机号脱敏处理
        maskPhone(phone) {
            return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
        },
        
        // 退出登录（整合网页7、8的最佳实践）
        async handleLogout() {
            try {
                await this.$dialog.confirm({
                    title: '退出确认',
                    message: '确定要退出当前账号吗？',
                    confirmButtonText: '确认退出',
                    cancelButtonText: '取消'
                });
                
                // 清除本地凭证
                localStorage.removeItem('authToken');
                sessionStorage.clear();
                
                // 清除Vuex状态（参考网页8）
                if (this.$store?.state?.user) {
                    this.$store.commit('user/clearUserInfo');
                }
                
                // 跳转登录页（参考网页3路由配置）
                this.$router.replace('/');
                
                this.$toast.success('已安全退出');
            } catch (error) {
                if (error !== 'cancel') {
                    this.$toast.fail('退出失败，请检查网络');
                }
            }
        },
        
        // 实名认证跳转
        handleCertification() {
            if (!this.userInfo.certified) {
                this.$router.push('/certification');
            }
        },
		showEditDialog(){
			
		}
    }
}
</script>
<style lang="scss" scoped>
.finance-card {
    margin: 20px 0;
    padding: 15px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 2px 12px rgba(0,0,0,0.05);
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;

    .finance-item {
        padding: 12px;
        text-align: center;
        .icon-box {
            width: 40px;
            height: 40px;
            border-radius: 8px;
            margin: 0 auto 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            
            &.points { background: #e8f4ff; color: #1989fa; }
            &.wallet { background: #e8faf0; color: #07c160; }
            &.coupons { background: #fff3e8; color: #ff976a; }
        }
        
        .info {
            .label {
                display: block;
                font-size: 12px;
                color: #666;
            }
            .value {
                font-weight: 500;
                font-size: 16px;
                color: #333;
            }
        }
    }
}

.action-section {
    margin: 30px 15px;
    .logout-btn {
        height: 44px;
        font-size: 16px;
        .btn-icon {
            margin-right: 8px;
            vertical-align: -2px;
        }
    }
}

/* 保持原有用户信息样式 */
.user-info {
    // ... 原有样式保持不变
}
</style>