<template>
  <div class="container">
   <!-- <van-nav-bar
      title="点餐时刻"
      left-text=""
      left-arrow
      fixed
      @click-left="$router.go(-1)"
    /> -->
    <!-- 搜索模块和类型筛选置顶 -->
    <div class="search-and-filter-section sticky top-0 bg-white z-10">
      <!-- 搜索模块 -->
      <div class="search-section">
        <van-search
          v-model="searchQuery"
          shape="round"
          placeholder="搜索你喜欢的店铺..."
          show-action
          @search="onSearch"
          @cancel="onCancel"
        >
          <template #action>
            <div @click="onSearch">搜索</div>
          </template>
        </van-search>
      </div>
      <!-- 类型筛选 -->
      <div class="filter-section">
        <van-tabs v-model="activeTab" swipeable>
          <van-tab
            v-for="type in storeTypes"
            :key="type"
            :title="type"
          />
        </van-tabs>
      </div>
    </div>
    <!-- 店面列表 -->
    <van-list
      v-model="loading"
      :finished="finished"
      finished-text="没有更多了"
      @load="onLoad"
    >
       <van-cell
          v-for="store in filteredStores"
          :key="store.id"
          class="store-card"
          @click="goToStoreDetail(store)"
        >
        <div class="store-content">
          <div class="store-cover">
            <van-image
              width="100%"
              height="160px"
              :src="store.cover"
              :alt="store.name"
              fit="cover"
            >
              <template #error>
                <div class="image-error">加载失败</div>
              </template>
              <template #loading>
                <van-loading type="spinner" size="20" />
              </template>
            </van-image>
            <van-tag class="sales-badge" color="rgba(0, 0, 0, 0.7)">
              月售{{ store.sales }}+
            </van-tag>
          </div>
          <div class="store-info">
            <h3 class="store-name">
              <van-tag v-if="store.isNew" type="danger" size="small">新店</van-tag>
              {{ store.name }}
            </h3>
            <div class="store-meta">
              <div class="rating">
                <van-rate
                  v-model="store.rating"
                  readonly
                  allow-half
                  :size="14"
                  color="#f59e0b"
                  void-icon="star"
                  void-color="#eee"
                />
                <span>{{ store.rating }}</span>
              </div>
              <div class="delivery-info">
                <span class="delivery-time">约{{ store.deliveryTime }}分钟</span>
                <span class="delivery-price">¥{{ store.deliveryPrice }}起送</span>
              </div>
            </div>
            <div v-if="store.discount" class="store-discount">
              <van-tag plain type="danger">{{ store.discount }}</van-tag>
            </div>
          </div>
        </div>
      </van-cell>
    </van-list>
    <!-- 空状态 -->
    <van-empty
      v-if="showEmpty"
      image="search"
      description="没有找到符合条件的店铺"
    >
      <van-button
        round
        type="primary"
        size="small"
        @click="resetFilters"
      >
        重置筛选条件
      </van-button>
    </van-empty>
	<van-tabbar v-model="active" route>
	  <van-tabbar-item to="/community" icon="fire-o">社区</van-tabbar-item>
	  <van-tabbar-item to="/analysis" icon="chart-trending-o">数据分析</van-tabbar-item>
	  <van-tabbar-item to="/home" icon="shop-o">首页</van-tabbar-item>
	  <van-tabbar-item to="/service" icon="user-circle-o">我的</van-tabbar-item>
	</van-tabbar>
  </div>
  
</template>

<script>
import {
  Search,
  Tab,
  Tabs,
  List,
  Cell,
  Image,
  Tag,
  Rate,
  Loading,
  Empty,
  Button,
  Toast
} from 'vant';

export default {
  components: {
    [Search.name]: Search,
    [Tab.name]: Tab,
    [Tabs.name]: Tabs,
    [List.name]: List,
    [Cell.name]: Cell,
    [Image.name]: Image,
    [Tag.name]: Tag,
    [Rate.name]: Rate,
    [Loading.name]: Loading,
    [Empty.name]: Empty,
    [Button.name]: Button
  },
  data() {
    return {
      searchQuery: '',
      activeTab: 0,
      loading: false,
      finished: false,
      storeTypes: ['全部', '米饭', '饮品', '零食', '快餐', '烘焙'],
      stores: [
        {
          id: 1,
          name: '元气寿司屋',
          sales: 1520,
          type: '米饭',
          cover: 'https://picsum.photos/300/200?random=1',
          rating: 4.8,
          deliveryTime: 30,
          deliveryPrice: 15,
          isNew: true,
          discount: '新客立减5元'
        },
        {
          id: 2,
          name: '星野奶茶工坊',
          sales: 2345,
          type: '饮品',
          cover: 'https://picsum.photos/300/200?random=2',
          rating: 4.7,
          deliveryTime: 25,
          deliveryPrice: 12,
          discount: '第二杯半价'
        },
        {
          id: 3,
          name: '零食博物馆',
          sales: 1890,
          type: '零食',
          cover: 'https://picsum.photos/300/200?random=3',
          rating: 4.5,
          deliveryTime: 35,
          deliveryPrice: 20
        },
        {
          id: 4,
          name: '麦香堡快餐',
          sales: 3200,
          type: '快餐',
          cover: 'https://picsum.photos/300/200?random=4',
          rating: 4.6,
          deliveryTime: 20,
          deliveryPrice: 10,
          discount: '满30减5'
        },
        {
          id: 5,
          name: '甜蜜烘焙坊',
          sales: 980,
          type: '烘焙',
          cover: 'https://picsum.photos/300/200?random=5',
          rating: 4.9,
          deliveryTime: 40,
          deliveryPrice: 25,
          isNew: true
        }
      ]
    };
  },
  computed: {
    filteredStores() {
      const typeFilter = this.activeTab === 0
       ? () => true
        : store => store.type === this.storeTypes[this.activeTab];

      return this.stores
       .filter(store => {
          const matchesSearch = this.searchQuery === '' ||
            store.name.toLowerCase().includes(this.searchQuery.toLowerCase());
          return matchesSearch && typeFilter(store);
        })
       .sort((a, b) => b.sales - a.sales);
    },
    showEmpty() {
      return !this.loading && this.filteredStores.length === 0;
    }
  },
  methods: {
    onSearch() {
      Toast(`搜索: ${this.searchQuery}`);
      this.loading = true;
      setTimeout(() => {
        this.loading = false;
      }, 500);
    },
    onCancel() {
      this.searchQuery = '';
    },
    onLoad() {
      // 模拟异步加载数据
      setTimeout(() => {
        this.finished = true;
        this.loading = false;
      }, 1000);
    },
    resetFilters() {
      this.searchQuery = '';
      this.activeTab = 0;
    },
	 goToStoreDetail(store) {
	      // 使用encodeURIComponent确保JSON字符串可以安全传递
	      const storeData = encodeURIComponent(JSON.stringify(store));
	      this.$router.push({
	        path: '/service/StoreDetail',
	        query: {
	          store: storeData
	        }
	      });
	    },
  }
};
</script>

<style scoped lang="scss">
.van-search {
  margin: 50px 15px 5px;
  box-shadow:  5px 5px 5px #888;
  border: 1px solid #bcbcbc;
  border-radius: 10px;
}
.search-and-filter-section {
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 10;
}
</style>