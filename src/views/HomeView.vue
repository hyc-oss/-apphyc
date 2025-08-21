<template>
  <div class="container">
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
        <van-tabs v-model="activeTab" swipeable @click="onTabChange">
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
        v-for="store in displayedStores"
        :key="store.id"
        class="store-card"
        @click="goToStoreDetail(store)"
      >
        <div class="store-content">
          <div class="store-cover">
            <van-image
              width="100%"
              height="160px"
              :src="store.store.coverImg"
              alt="store.store.shopName"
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
              月售{{ store.store.monthlySales || 0 }}+
            </van-tag>
          </div>
          <div class="store-info">
            <h3 class="store-name">
              <van-tag v-if="store.isNew" type="danger" size="small">新店</van-tag>
              {{ store.store.shopName }}
            </h3>
            <div class="store-meta">
              <div class="rating">
                <van-rate
                  :value="parseFloat(store.store.rating)" 
                  readonly
                  allow-half
                  :size="14"
                  color="#f59e0b"
                  void-icon="star"
                  void-color="#eee"
                />
              </div>
              <div class="delivery-info">
                <span class="delivery-time">约{{ store.store.deliveryTime || '30' }}分钟</span>
                <span class="delivery-price">¥{{ store.store.minOrder || '15' }}起送</span>
              </div>
            </div>
            <div v-if="store.discount" class="store-discount">
              <van-tag plain type="danger">{{ store.store.discount }}</van-tag>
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
    <!-- 修复后的Tabbar -->
    <van-tabbar route>
      <van-tabbar-item to="/community" icon="fire-o">社区</van-tabbar-item>
      <van-tabbar-item to="/analysis" icon="chart-trending-o">分析</van-tabbar-item>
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
  Toast,
  Tabbar,
  TabbarItem
} from 'vant';

import { getData } from '../api/server';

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
    [Button.name]: Button,
    [Tabbar.name]: Tabbar,
    [TabbarItem.name]: TabbarItem
  },
  data() {
    return {
      searchQuery: '',
      activeTab: 0,
      loading: false,
      finished: false,
      storeTypes: ['全部', '水果', '饮品', '零食', '快餐', '早餐'],
      allStores: [],        // 所有店铺数据
      filteredStores: [],   // 筛选后的店铺数据
      displayedStores: [],  // 当前显示的店铺数据
      page: 1,
      pageSize: 10          // 每页显示数量
    }; 
  },
  computed: {
    showEmpty() {
      return !this.loading && this.filteredStores.length === 0;
    }
  },
  watch: {
    // 当筛选条件变化时重置分页
    activeTab() {
      this.applyFilters();
    },
    searchQuery() {
      this.applyFilters();
    }
  },
  created() {
    this.fetchStoreData();
  },
  methods: {
    async fetchStoreData() {
      try {
        const res = await getData();
        this.allStores = res.data || [];
        
        // 调试：检查数据结构
        if (this.allStores.length > 0) {
          console.log('店铺数据结构:', this.allStores[0]);
          console.log('类型字段:', this.allStores[0].store?.type || '未找到type字段');
        }
        
        this.applyFilters();
      } catch (error) {
        console.error("数据获取失败:", error);
        Toast('获取店铺数据失败');
      }
    },
    
    // 修复的筛选方法
    applyFilters() {
      // 1. 过滤类型 - 修复字段路径
      const typeFiltered = this.activeTab === 0
        ? this.allStores
        : this.allStores.filter(store => {
            // 兼容不同字段名和大小写
            const typeValue = store.store?.type || store.store?.category || '';
            return typeValue.toLowerCase() === this.storeTypes[this.activeTab].toLowerCase();
          });
      
      // 2. 搜索过滤 - 添加空值保护
      if (!this.searchQuery) {
        this.filteredStores = typeFiltered;
      } else {
        const query = this.searchQuery.toLowerCase().trim();
        this.filteredStores = typeFiltered.filter(store => {
          const name = store.store?.shopName || '';
          return name.toLowerCase().includes(query);
        });
      }
      
      // 重置分页状态
      this.resetPagination();
      
      // 调试输出
      console.log(`筛选结果: 类型=${this.storeTypes[this.activeTab]}, 搜索=${this.searchQuery}, 数量=${this.filteredStores.length}`);
    },
    
    onSearch() {
      this.applyFilters();
    },
    
    onCancel() {
      this.searchQuery = '';
      this.applyFilters();
    },
    
    onTabChange() {
      this.applyFilters();
    },
    
    // 滚动加载数据
    onLoad() {
      // 计算本次加载的条数
      const start = (this.page - 1) * this.pageSize;
      const end = start + this.pageSize;
      
      // 获取当前页的数据
      const pageStores = this.filteredStores.slice(start, end);
      
      // 添加到显示列表
      this.displayedStores = [...this.displayedStores, ...pageStores];
      
      // 检查是否还有更多数据
      this.loading = false;
      if (end >= this.filteredStores.length) {
        this.finished = true;
      } else {
        this.page++;
      }
    },
    
    // 重置筛选条件
    resetFilters() {
      this.searchQuery = '';
      this.activeTab = 0;
      this.applyFilters();
    },
    
    // 重置分页状态
    resetPagination() {
      this.page = 1;
      this.displayedStores = [];
      this.finished = false;
      this.loading = true;
      
      // 立即触发加载
      this.onLoad();
    },
    
    goToStoreDetail(store) {
      this.$router.push({
        path: '/service/StoreDetail',
        query: { 
          shopId: store.store.id,
        },
		// console.log("传递的 shopId:", store.store.shopId)
      });
    }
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

.store-card {
  margin-bottom: 15px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.store-content {
  padding: 12px;
}

.store-cover {
  position: relative;
  margin-bottom: 10px;
}

.sales-badge {
  position: absolute;
  bottom: 10px;
  right: 10px;
  font-size: 12px;
  padding: 2px 5px;
}

.store-name {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 8px;
}

.store-meta {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
  
  .rating {
    display: flex;
    align-items: center;
    
    span {
      margin-left: 5px;
      color: #f59e0b;
      font-weight: bold;
    }
  }
}

.delivery-info {
  display: flex;
  gap: 12px;
}

.store-discount {
  margin-top: 5px;
}

.van-tabbar {
  box-shadow: 0 -2px 5px rgba(0,0,0,0.1);
}
</style>