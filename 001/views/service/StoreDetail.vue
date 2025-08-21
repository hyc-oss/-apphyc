<template>
  <div class="store-detail">
    <van-nav-bar
      title="店铺详情"
      left-text="返回"
      left-arrow
      @click-left="$router.go(-1)"
    />
    
    <!-- 店铺信息部分 -->
    <div class="store-header">
      <van-image
        width="100%"
        height="200px"
        :src="store.cover"
        fit="cover"
      />
      <h1 class="store-name">{{ store.name }}</h1>
      <div class="store-meta">
        <van-rate 
          v-model="store.rating" 
          readonly 
          allow-half 
          color="#f59e0b"
        />
        <span class="rating-text">{{ store.rating }}</span>
        <span class="sales">月售{{ store.sales }}+</span>
      </div>
    </div>
    
    <div class="store-info">
      <van-cell title="配送时间" :value="`约${store.deliveryTime}分钟`" />
      <van-cell title="起送价" :value="`¥${store.deliveryPrice}`" />
      <van-cell title="最低消费" :value="`¥${store.minOrder}`" />
      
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
          :src="dish.image"
          fit="cover"
          radius="4px"
        />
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
        <span class="delivery-fee">另需配送费¥{{ store.deliveryPrice }}</span>
      </div>
      <van-button 
        type="primary" 
        class="checkout-btn"
        @click="checkout"
        :disabled="totalPrice < store.minOrder"
      >
        {{ checkoutText }}
      </van-button>
    </div>

    <!-- 菜品详情弹窗（含评论功能） -->
    <van-popup
      v-model="showDetail"
      position="bottom"
      round
      :style="{ height: '80%' }"
    >
      <div class="dish-detail">
        <van-image
          width="100%"
          height="200px"
          :src="currentDish.image"
          fit="cover"
        />
        <div class="detail-content">
          <h2 class="detail-name">{{ currentDish.name }}</h2>
          <div class="detail-meta">
            <span class="detail-sales">月售{{ currentDish.sales }}份</span>
            <span class="detail-rating">
              <van-rate 
                v-model="currentDish.rating" 
                readonly 
                allow-half 
                :size="14" 
                color="#f59e0b"
              />
              {{ currentDish.rating }}
            </span>
          </div>
          <div class="detail-price">
            <span v-if="currentDish.originalPrice" class="original-price">
              ¥{{ currentDish.originalPrice }}
            </span>
            <span class="current-price">¥{{ currentDish.price }}</span>
          </div>
          <div class="detail-portion">
            <van-tag type="primary">分量: {{ currentDish.portion }}</van-tag>
          </div>
          <p class="detail-desc">{{ currentDish.description }}</p>
          
          <!-- 评论区域 -->
          <div class="comments-section">
            <h3 class="comments-title">用户评价</h3>
            
            <!-- 评论表单（仅对购买过该菜品的用户显示） -->
            <div v-if="hasPurchased(currentDish.id)" class="comment-form">
              <van-rate v-model="newComment.rating" />
              <van-field
                v-model="newComment.content"
                type="textarea"
                placeholder="分享您的用餐体验..."
                rows="2"
                autosize
              />
              <van-button 
                type="primary" 
                size="small" 
                @click="submitComment"
              >
                提交评价
              </van-button>
            </div>
            <div v-else class="comment-notice">
              <van-icon name="info" /> 只有购买过该菜品的用户才能发表评价
            </div>
            
            <!-- 评论列表 -->
            <div 
              v-if="currentDish.comments && currentDish.comments.length > 0"
              class="comments-list"
            >
              <div 
                v-for="comment in currentDish.comments" 
                :key="comment.id"
                class="comment-item"
              >
                <div class="comment-user">
                  <van-image
                    width="40px"
                    height="40px"
                    :src="comment.user.avatar || 'https://picsum.photos/40/40?random=user'"
                    round
                  />
                  <span class="user-name">{{ comment.user.name }}</span>
                </div>
                <div class="comment-content">
                  <van-rate 
                    v-model="comment.rating" 
                    readonly 
                    :size="14" 
                    color="#f59e0b"
                  />
                  <p>{{ comment.content }}</p>
                  <div class="comment-meta">
                    <span>{{ formatDate(comment.createdAt) }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="no-comments">
              暂无评价，快来发表第一条评价吧
            </div>
          </div>
        </div>
        
        <div class="detail-footer">
          <van-button 
            type="primary" 
            block 
            round
            @click="addToCart(currentDish)"
          >
            加入菜单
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
        <div class="cart-header">
          <h3>已选商品 ({{ totalCount }})</h3>
          <van-button 
            type="primary" 
            size="small" 
            plain 
            @click="clearCart"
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
              <h4 class="item-name">{{ item.name }}</h4>
              <p class="item-price">¥{{ item.price }}</p>
            </div>
            <div class="item-actions">
              <van-button 
                size="mini" 
                @click="decreaseQuantity(item)"
                :disabled="item.quantity <= 1"
              >
                -
              </van-button>
              <span class="item-quantity">{{ item.quantity }}</span>
              <van-button 
                size="mini" 
                @click="increaseQuantity(item)"
              >
                +
              </van-button>
            </div>
          </div>
        </div>
        
        <div class="cart-summary">
          <div class="summary-row">
            <span>商品总价</span>
            <span>¥{{ totalPrice }}</span>
          </div>
          <div class="summary-row">
            <span>配送费</span>
            <span>¥{{ store.deliveryPrice }}</span>
          </div>
          <div class="summary-row total">
            <span>合计</span>
            <span>¥{{ totalPrice + store.deliveryPrice }}</span>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script>
export default {
  data() {
    return {
      store: {
        minOrder: 20, // 最低起送价
        deliveryPrice: 5, // 配送费
        cover: 'https://picsum.photos/300/200?random=1',
        rating: 4.5,
        sales: 356,
        deliveryTime: 30,
        name: '美味餐厅',
        discount: '新客立减5元'
      },
      dishes: [
        {
          id: 1,
          name: '青椒炒肉',
          price: 28,
          originalPrice: 32,
          sales: 156,
          portion: '约300g',
          description: '精选猪肉搭配新鲜青椒，香辣可口，下饭佳品',
          image: 'https://picsum.photos/300/200?random=101',
          rating: 4.5,
          comments: [
            {
              id: 101,
              dishId: 1,
              rating: 4,
              content: '味道不错，肉很嫩，青椒也很新鲜',
              createdAt: '2025-04-08T14:30:00',
              user: {
                id: 1001,
                name: '美食达人',
                avatar: 'https://picsum.photos/40/40?random=1001'
              }
            },
            {
              id: 102,
              dishId: 1,
              rating: 5,
              content: '非常下饭，分量足，会再次购买',
              createdAt: '2025-04-05T18:15:00',
              user: {
                id: 1002,
                name: '吃货小张',
                avatar: 'https://picsum.photos/40/40?random=1002'
              }
            }
          ]
        },
        {
          id: 2,
          name: '腊肉炒饭',
          price: 25,
          sales: 89,
          portion: '约400g',
          description: '传统腊肉与香米完美结合，香气扑鼻',
          image: 'https://picsum.photos/300/200?random=102',
          rating: 4.2,
          comments: []
        },
        {
          id: 3,
          name: '红烧肉',
          price: 38,
          originalPrice: 42,
          sales: 203,
          portion: '约350g',
          description: '肥而不腻，入口即化，传统家常美味',
          image: 'https://picsum.photos/300/200?random=103',
          rating: 4.8,
          comments: [
            {
              id: 103,
              dishId: 3,
              rating: 5,
              content: '入口即化，肥而不腻，强烈推荐！',
              createdAt: '2025-04-10T12:20:00',
              user: {
                id: 1003,
                name: '美食爱好者',
                avatar: 'https://picsum.photos/40/40?random=1003'
              }
            }
          ]
        },
        {
          id: 4,
          name: '清炒时蔬',
          price: 18,
          sales: 76,
          portion: '约250g',
          description: '当季新鲜时蔬，清淡健康',
          image: 'https://picsum.photos/300/200?random=104',
          rating: 4.0,
          comments: []
        },
        {
          id: 5,
          name: '酸辣土豆丝',
          price: 16,
          sales: 112,
          portion: '约300g',
          description: '酸辣爽口，开胃小菜',
          image: 'https://picsum.photos/300/200?random=105',
          rating: 4.3,
          comments: []
        }
      ],
      cartItems: [],
      showDetail: false,
      showCart: false,
      currentDish: {},
      newComment: {
        dishId: null,
        rating: 5,
        content: ''
      },
      // 模拟已购买菜品ID列表（实际应用中应从后端获取）
      purchasedDishes: [1, 3] // 假设用户已购买ID为1和3的菜品
    }
  },
  computed: {
    totalCount() {
      return this.cartItems.reduce((total, item) => total + item.quantity, 0);
    },
    totalPrice() {
      return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    checkoutText() {
      if (this.totalPrice < this.store.minOrder) {
        return `还差¥${this.store.minOrder - this.totalPrice}起送`;
      }
      return '去结算';
    }
  },
  methods: {
    parseStoreData() {
      try {
        const storeData = decodeURIComponent(this.$route.query.store);
        if (!storeData) {
          console.error("店铺数据为空");
          this.store = {}; // 设置默认值
          return;
        }
        this.store = JSON.parse(storeData);
      } catch (e) {
        console.error("解析店铺数据失败:", e);
        this.store = {}; // 设置默认值
      }
    },
    showDishDetail(dish) {
      this.currentDish = dish;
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
      this.$dialog.confirm({
        title: '确认订单',
        message: `共${this.totalCount}件商品，总计¥${this.totalPrice + this.store.deliveryPrice}`,
      }).then(() => {
        // 模拟订单提交成功，将购物车中的菜品添加到已购买列表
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
    // 检查用户是否购买过该菜品
    hasPurchased(dishId) {
      return this.purchasedDishes.includes(dishId);
    },
    // 提交评论
    submitComment() {
      if (!this.newComment.content.trim()) {
        this.$toast('请输入评价内容');
        return;
      }
      
      // 模拟提交评论（实际应用中应调用API）
      const newComment = {
        id: Date.now(),
        dishId: this.currentDish.id,
        rating: this.newComment.rating,
        content: this.newComment.content,
        createdAt: new Date().toISOString(),
        user: {
          id: 1000, // 当前用户ID
          name: '当前用户',
          avatar: 'https://picsum.photos/40/40?random=1000'
        }
      };
      
      // 添加到当前菜品的评论列表
      if (!this.currentDish.comments) {
        this.$set(this.currentDish, 'comments', []);
      }
      this.currentDish.comments.unshift(newComment);
      
      // 重置表单
      this.newComment = {
        dishId: null,
        rating: 5,
        content: ''
      };
      
      this.$toast.success('评价提交成功');
    },
    // 格式化日期
    formatDate(dateString) {
      const date = new Date(dateString);
      return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    }
  },
  created() {
    this.parseStoreData();
  }
}
</script>

<style scoped>
/* 店铺详情样式 */
.store-detail {
  background-color: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 60px; /* 为购物车留出空间 */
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

/* 菜品详情样式 */
.dish-detail {
  position: relative;
  height: 100%;
}

.detail-content {
  padding: 15px;
}

.detail-name {
  margin: 0 0 10px 0;
  font-size: 18px;
  color: #333;
}

.detail-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
  color: #666;
}

.detail-price {
  margin: 15px 0;
}

.detail-portion {
  margin: 15px 0;
}

.detail-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

.detail-footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 15px;
  background-color: #fff;
  border-top: 1px solid #f7f7f7;
}

/* 购物车样式 */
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

/* 购物车详情样式 */
.cart-detail {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #f7f7f7;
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
  padding: 15px 0;
  border-bottom: 1px solid #f7f7f7;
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
  min-width: 20px;
  text-align: center;
}

.cart-summary {
  padding: 15px;
  border-top: 1px solid #f7f7f7;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
}

.summary-row.total {
  font-weight: bold;
  font-size: 16px;
  color: #ff5a5f;
}
</style>