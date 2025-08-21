<template>
  <div class="store-detail">
    <!-- 加载状态 -->
    <van-loading v-if="isLoading" type="spinner" class="loading-tip">店铺加载中...</van-loading>
    
    <!-- 店铺信息 -->
    <div v-if="store && store.shopId">
      <van-nav-bar
        title="店铺详情"
        left-text="返回"
        left-arrow
        @click-left="$router.go(-1)"
      />
      
      <!-- 店铺头部 -->
      <div class="store-header">
        <van-image
          width="100%"
          height="200px"
          :src="store.coverImg || 'https://picsum.photos/300/200?random=1'"
          fit="cover"
        >
          <template #error>
            <div class="image-error">封面加载失败</div>
          </template>
        </van-image>
        <h1 class="store-name">{{ store.shopName }}</h1>
        <div class="store-meta">
          <van-rate 
            :value="parseFloat(store.rating)" 
            readonly 
            allow-half 
            color="#f59e0b"
            :size="14"
          />
          <span class="rating-text">{{ store.rating }}</span>
          <span class="sales">月售{{ store.monthlySales || 0 }}+</span>
        </div>
      </div>
      
      <!-- 店铺信息 -->
      <div class="store-info">
        <van-cell title="配送时间" :value="`约${store.deliveryInfo?.deliveryTime || '30'}分钟`" />
        <van-cell title="起送价" :value="`¥${store.deliveryInfo?.minOrder || 0}`" />
        <van-cell title="配送费" :value="`¥${store.deliveryInfo?.deliveryFee || 0}`" />
        
        <div v-if="store.discount" class="discount-section">
          <van-tag type="danger">{{ store.discount }}</van-tag>
        </div>
      </div>

      <!-- 菜品列表 -->
      <div class="dishes-list" :style="{ 'padding-bottom': cartItems.length > 0 ? '60px' : '0' }">
        <h2 class="section-title">菜品列表</h2>
        <div 
          v-for="dish in dishes" 
          :key="dish.id" 
          class="dish-item"
          @click="showDishDetail(dish)"
        >
          <van-image
            width="80px"
            height="80px"
            :src="dish.image || 'https://picsum.photos/80/80?random=' + dish.id"
            fit="cover"
            radius="4px"
          >
            <template #error>
              <div class="image-error">图片加载失败</div>
            </template>
          </van-image>
          <div class="dish-info">
            <h3 class="dish-name">{{ dish.name }}</h3>
            <p class="dish-sales">月售{{ dish.sales }}份</p>
            <div class="dish-price">
              <span 
                v-if="dish.originalPrice" 
                class="original-price"
              >
                ¥{{ dish.originalPrice }}
              </span>
              <span class="current-price">¥{{ dish.price }}</span>
            </div>
          </div>
          <van-button 
            round 
            type="primary" 
            size="small" 
            class="add-btn"
            @click.stop="addToCart(dish)"
          >
            +
          </van-button>
        </div>
      </div>

      <!-- 底部购物车 -->
      <div v-if="cartItems.length > 0" class="cart-bar">
        <div class="cart-icon" @click="showCartDetail">
          <van-icon name="cart-o" size="24" />
          <van-badge :content="totalCount" />
        </div>
        <div class="cart-info" @click="showCartDetail">
          <span class="total-price">¥{{ totalPrice }}</span>
          <span class="delivery-fee">另需配送费¥{{ store.deliveryInfo?.deliveryFee || 0 }}</span>
        </div>
        <van-button 
          type="primary" 
          class="checkout-btn"
          @click="checkout"
          :disabled="totalPrice < (store.deliveryInfo?.minOrder || 0)"
        >
          {{ checkoutText }}
        </van-button>
      </div>

      <!-- 菜品详情弹窗 -->
      <van-popup
        v-model="showDetail"
        position="bottom"
        round
        :style="{ height: '80%' }"
      >
        <div class="dish-detail">
          <van-nav-bar
            title="菜品详情"
            left-text="关闭"
            left-arrow
            @click-left="showDetail = false"
          />
          
          <div class="detail-content">
            <div class="dish-header">
              <van-image
                width="100%"
                height="200px"
                :src="currentDish.image || 'https://picsum.photos/300/200?random=1'"
                fit="cover"
              >
                <template #error>
                  <div class="image-error">图片加载失败</div>
                </template>
              </van-image>
              
              <div class="dish-info">
                <h2 class="detail-name">{{ currentDish.name }}</h2>
                <div class="detail-meta">
                  <span>月售{{ currentDish.sales }}份</span>
                  <van-rate 
                    :value="parseFloat(currentDish.rating)" 
                    readonly 
                    allow-half 
                    color="#f59e0b"
                    :size="16"
                  />
                  <span>{{ currentDish.rating }}</span>
                </div>
                
                <div class="detail-price">
                  <span v-if="currentDish.originalPrice" class="original-price">
                    ¥{{ currentDish.originalPrice }}
                  </span>
                  <span class="current-price">¥{{ currentDish.price }}</span>
                </div>
              </div>
            </div>
            
            <div class="detail-portion">
              <h3>规格</h3>
              <p>{{ currentDish.portion || '标准份' }}</p>
            </div>
            
            <div class="detail-desc">
              <h3>描述</h3>
              <p>{{ currentDish.description || '暂无描述信息' }}</p>
            </div>
            
            <div class="comments-section" v-if="currentDish.comments && currentDish.comments.length">
              <h3 class="comments-title">用户评价 ({{ currentDish.comments.length }})</h3>
              <div 
                v-for="(comment, index) in currentDish.comments" 
                :key="index" 
                class="comment-item"
              >
                <div class="comment-user">
                  <van-image
                    width="40px"
                    height="40px"
                    round
                    :src="comment.avatar || 'https://picsum.photos/40/40?random=' + index"
                  />
                  <span class="user-name">{{ comment.username || '匿名用户' }}</span>
                </div>
                <div class="comment-content">
                  <van-rate 
                    :value="comment.rating" 
                    readonly 
                    allow-half 
                    color="#f59e0b"
                    :size="12"
                  />
                  <p>{{ comment.content }}</p>
                  <div class="comment-meta">{{ formatDate(comment.date) }}</div>
                </div>
              </div>
            </div>
            
            <div class="no-comments" v-else>
              暂无评价，成为第一个评价的人吧！
            </div>
            
            <div class="comment-form" v-if="hasPurchased(currentDish.id)">
              <h3>发表评价</h3>
              <div class="comment-notice">
                您已购买过此菜品，欢迎分享您的用餐体验
              </div>
              <van-rate v-model="newComment.rating" />
              <van-field
                v-model="newComment.content"
                rows="2"
                autosize
                type="textarea"
                placeholder="分享你的用餐体验..."
                maxlength="200"
                show-word-limit
              />
              <van-button 
                block 
                type="primary" 
                @click="submitComment"
                :disabled="!newComment.content"
              >
                提交评价
              </van-button>
            </div>
          </div>
          
          <div class="detail-footer">
            <van-button 
              round 
              type="primary" 
              size="large"
              @click="addToCart(currentDish)"
            >
              加入购物车
            </van-button>
          </div>
        </div>
      </van-popup>

      <!-- 购物车详情弹窗 -->
      <van-popup
        v-model="showCart"
        position="bottom"
        round
        :style="{ height: '60%' }"
      >
        <div class="cart-detail">
          <van-nav-bar
            title="购物车"
            left-text="关闭"
            left-arrow
            @click-left="showCart = false"
          />
          
          <div class="cart-header">
            <h3>已选商品</h3>
            <van-button 
              type="danger" 
              size="small" 
              @click="clearCart"
              :disabled="cartItems.length === 0"
            >
              清空
            </van-button>
          </div>
          
          <div class="cart-items">
            <div 
              v-for="item in cartItems" 
              :key="item.id" 
              class="cart-item"
            >
              <div class="item-info">
				<!-- <img :src="item.cartItems" alt="" /> -->
                <h4 class="item-name">{{ item.name }}</h4>
                <p class="item-price">¥{{ item.price }} × {{ item.quantity }}</p>
              </div>
              <div class="item-actions">
                <van-button 
                  size="small" 
                  @click="decreaseQuantity(item)"
                  :disabled="item.quantity <= 1"
                >
                  -
                </van-button>
                <span class="item-quantity">{{ item.quantity }}</span>
                <van-button 
                  size="small" 
                  @click="increaseQuantity(item)"
                >
                  +
                </van-button>
              </div>
            </div>
            
            <van-empty
              v-if="cartItems.length === 0"
              image="cart"
              description="购物车是空的"
            />
          </div>
          
          <div class="cart-summary">
            <div class="summary-row">
              <span>商品总价</span>
              <span>¥{{ totalPrice }}</span>
            </div>
            <div class="summary-row">
              <span>配送费</span>
              <span>¥{{ store.deliveryInfo?.deliveryFee || 0 }}</span>
            </div>
            <div class="summary-row total">
              <span>合计</span>
              <span>¥{{ totalPrice + (store.deliveryInfo?.deliveryFee || 0) }}</span>
            </div>
          </div>
          
          <div class="cart-actions">
            <van-button 
              block 
              type="primary" 
              @click="checkout"
              :disabled="cartItems.length === 0"
            >
              去结算 ({{ totalCount }}件)
            </van-button>
          </div>
        </div>
      </van-popup>
    </div>
    
    <!-- 数据加载失败提示 -->
    <div v-else-if="!isLoading" class="error-tip">
      <van-empty image="error" description="店铺数据加载失败">
        <van-button round type="primary" @click="fetchStoreData">重新加载</van-button>
      </van-empty>
    </div>
  </div>
</template>

<script>
import { getData } from '@/api/server';
import { mapMutations } from '@/store/index'

export default {
  data() {
    return {
      store: null,
      dishes: [],
      cartItems: [],
      showDetail: false,
      showCart: false,
      currentDish: {},
      newComment: {
        dishId: null,
        rating: 5,
        content: ''
      },
      purchasedDishes: [],
      isLoading: true
    }
  },
  computed: {
    totalCount() {
        return this.cartItems.reduce((total, item) => {
          // 双重保障：转换数字类型 + 空值处理
          return total + (Number(item.quantity) || 0);
		  
        }, 0);
      },
    totalPrice() {
      return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    checkoutText() {
      const minOrder = this.store?.deliveryInfo?.minOrder || 0;
      if (this.totalPrice < minOrder) {
        return `还差¥${minOrder - this.totalPrice}起送`;
      }
      return '去结算';
    }
  },
  methods: {
    async fetchStoreData() {
      this.isLoading = true;
      try {
        const shopId = this.$route.query.shopId || "";
		console.log(typeof(shopId));
		console.log(shopId);
		
		console.log();
        if (!shopId) {
          this.$toast("缺少店铺ID参数");
          return;
        }
        
        const response = await getData(shopId);
		console.log(this.response);
        if  (!response.data) {
          this.$toast("店铺数据不存在");
          return;
        }

        // this.stores = response.data.map(item => item.store);
        this.store = response.data[shopId].store || null;
        this.dishes = response.data[shopId].dishes || [];
        console.log("店铺数据:", this.store);
        console.log("dishes"+this.dishes)
        
        this.dishes.forEach(dish => {
          if (!dish.comments) dish.comments = [];
          if (!dish.rating) dish.rating = 4.5;
        });
        
        this.$toast.success('数据加载成功');
      } catch (error) {
        console.error("获取店铺详情失败:", error);
        this.$toast('获取店铺数据失败');
      } finally {
        this.isLoading = false;
      }
    },
    
    showDishDetail(dish) {
      this.currentDish = { ...dish };
      this.newComment.dishId = dish.id;
      this.showDetail = true;
    },
    
    addToCart(dish) {
      const existingItem = this.cartItems.find(item => item.id === dish.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        this.cartItems.push({
          ...dish,
          quantity: 1
        });
      }
      this.$toast.success('添加成功');
      this.showDetail = false;
    },
    
    showCartDetail() {
      this.showCart = true;
    },
    
    clearCart() {
      this.$dialog.confirm({
        title: '确认清空购物车',
        message: '确定要清空所有已选商品吗?',
      }).then(() => {
        this.cartItems = [];
        this.showCart = false;
        this.$toast.success('购物车已清空');
      });
    },
    
    increaseQuantity(item) {
      item.quantity += 1;
    },
    
    decreaseQuantity(item) {
      if (item.quantity > 1) {
        item.quantity -= 1;
      }
    },
    
    checkout() {
      const minOrder = this.store?.deliveryInfo?.minOrder || 0;
      if (this.totalPrice < minOrder) {
        this.$toast(`还需¥${minOrder - this.totalPrice}才能起送`);
        return;
      }
      
      this.$dialog.confirm({
        title: '确认订单',
        message: `共${this.totalCount}件商品，总计¥${this.totalPrice + (this.store?.deliveryInfo?.deliveryFee || 0)}`,
      }).then(() => {
        this.cartItems.forEach(item => {
          if (!this.purchasedDishes.includes(item.id)) {
            this.purchasedDishes.push(item.id);
          }
        });
        
        this.$toast.success('订单提交成功');
        this.cartItems = [];
        this.showCart = false;
      });
    },
    
    hasPurchased(dishId) {
      return this.purchasedDishes.includes(dishId);
    },
    
    formatDate(dateString) {
      const date = new Date(dateString);
      return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    },
    
    submitComment() {
      if (!this.newComment.content) {
        this.$toast('请填写评价内容');
        return;
      }
      
      const newComment = {
        id: Date.now(),
        dishId: this.newComment.dishId,
        username: '当前用户',
        avatar: '',
        rating: this.newComment.rating,
        content: this.newComment.content,
        date: new Date().toISOString()
      };
      
      const dishIndex = this.dishes.findIndex(d => d.id === this.currentDish.id);
      if (dishIndex !== -1) {
        this.dishes[dishIndex].comments.unshift(newComment);
      }
      
      this.newComment = {
        dishId: null,
        rating: 5,
        content: ''
      };
      
      this.$toast.success('评价提交成功');
    }
  },
  created() {
    this.fetchStoreData();
  }
}
</script>

<style scoped>
/* 加载状态 */
.loading-tip {
  text-align: center;
  padding: 50px 0;
}

.error-tip {
  text-align: center;
  padding: 20px;
}

/* 店铺详情样式 */
.store-detail {
  background-color: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 60px;
}

.store-header {
  position: relative;
  padding-bottom: 15px;
  background-color: #fff;
}

.store-name {
  padding: 15px;
  margin: 0;
  font-size: 18px;
  color: #333;
}

.store-meta {
  display: flex;
  align-items: center;
  padding: 0 15px;
}

.rating-text {
  margin-left: 10px;
  color: #f59e0b;
  font-size: 14px;
}

.sales {
  margin-left: 15px;
  color: #666;
  font-size: 14px;
}

.store-info {
  margin-top: 10px;
  background-color: #fff;
}

.discount-section {
  padding: 15px;
  border-top: 1px solid #f7f7f7;
}

/* 菜品列表样式 */
.section-title {
  padding: 15px;
  margin: 0;
  font-size: 16px;
  color: #333;
  background-color: #fff;
}

.dishes-list {
  margin-top: 10px;
}

.dish-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background-color: #fff;
  border-bottom: 1px solid #f7f7f7;
}

.dish-item .van-image {
  margin-right: 12px;
}

.dish-info {
  flex: 1;
}

.dish-name {
  margin: 0 0 5px 0;
  font-size: 16px;
  color: #333;
}

.dish-sales {
  margin: 0;
  font-size: 12px;
  color: #999;
}

.dish-price {
  margin-top: 8px;
}

.original-price {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
  margin-right: 5px;
}

.current-price {
  font-size: 16px;
  color: #ff5a5f;
  font-weight: bold;
}

.add-btn {
  width: 28px;
  height: 28px;
  min-width: 28px;
  padding: 0;
}

/* 菜品详情弹窗样式 */
.dish-detail {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.detail-content {
  padding: 15px;
  overflow-y: auto;
  flex: 1;
}

.dish-header {
  margin-bottom: 15px;
}

.detail-name {
  font-size: 20px;
  margin-bottom: 10px;
}

.detail-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 14px;
  color: #666;
}

.detail-price {
  margin: 15px 0;
  font-size: 18px;
}

.detail-portion,
.detail-desc {
  margin-bottom: 20px;
}

.detail-portion h3,
.detail-desc h3 {
  font-size: 16px;
  margin-bottom: 10px;
}

/* 评论区域样式 */
.comments-section {
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #f0f0f0;
}

.comments-title {
  font-size: 16px;
  margin-bottom: 15px;
}

.comment-form {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 15px;
}

.comment-notice {
  padding: 10px;
  background-color: #fff7e6;
  border-radius: 4px;
  font-size: 13px;
  color: #fa8c16;
  margin-bottom: 15px;
}

.comment-item {
  display: flex;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.comment-user {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 12px;
  min-width: 60px;
}

.user-name {
  font-size: 12px;
  color: #666;
  margin-top: 5px;
  max-width: 60px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.comment-content {
  flex: 1;
}

.comment-content p {
  margin: 8px 0;
  font-size: 14px;
}

.comment-meta {
  font-size: 12px;
  color: #999;
}

.no-comments {
  text-align: center;
  padding: 20px;
  color: #999;
  font-size: 14px;
}

.detail-footer {
  padding: 10px 15px;
  background: #fff;
  border-top: 1px solid #f7f7f7;
}

/* 购物车详情弹窗样式 */
.cart-detail {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  border-bottom: 1px solid #f0f0f0;
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 0 15px;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}

.item-info {
  flex: 1;
}

.item-name {
  margin: 0;
  font-size: 14px;
}

.item-price {
  margin: 5px 0 0;
  font-size: 14px;
  color: #ff5a5f;
}

.item-actions {
  display: flex;
  align-items: center;
}

.item-quantity {
  margin: 0 10px;
  min-width: 30px;
  text-align: center;
}

.cart-summary {
  padding: 15px;
  background-color: #f9f9f9;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
}

.summary-row.total {
  font-weight: bold;
  font-size: 16px;
  color: #ff5a5f;
}

.cart-actions {
  padding: 10px 15px;
  border-top: 1px solid #f0f0f0;
}

/* 底部购物车 */
.cart-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  background-color: #fff;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
  z-index: 100;
  padding: 10px;
}

.cart-icon {
  position: relative;
  margin-right: 15px;
}

.cart-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.total-price {
  font-size: 16px;
  font-weight: bold;
  color: #ff5a5f;
}

.delivery-fee {
  font-size: 12px;
  color: #999;
}

.checkout-btn {
  width: 120px;
  background-color: #ff5a5f;
  border: none;
}

.checkout-btn[disabled] {
  background-color: #ccc;
}

.image-error {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: #f5f5f5;
  color: #999;
  font-size: 14px;
}
</style>