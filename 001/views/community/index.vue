<template>
  <div class="community-page">
    <!-- 顶部导航 -->
    <van-nav-bar title="娱乐社区" fixed placeholder>
      <template #right>
        <van-icon name="search" size="18" @click="showSearch = true" />
      </template>
    </van-nav-bar>
    <!-- 搜索框 -->
    <div v-show="showSearch" class="search-container">
      <van-search
        v-model="searchQuery"
        :placeholder="searchPlaceholder"
        @blur="hideSearch"
        ref="searchRef"
        class="search-box"
      />
      <van-dropdown-menu>
        <van-dropdown-item v-model="searchCategory" :options="searchCategories" />
      </van-dropdown-menu>
    </div>
    <!-- 分类标签 - 按内容类型分组 -->
    <van-tabs v-model="activeTab" sticky offset-top="46px" swipeable>
      <!-- 综合类 -->
      <van-tab title="推荐"></van-tab>
      <van-tab title="热点"></van-tab>
      <!-- 影视类 -->
      <van-tab title="电影"></van-tab>
      <van-tab title="电视剧"></van-tab>
      <van-tab title="动漫"></van-tab>
      <!-- 音乐类 -->
      <van-tab title="华语音乐"></van-tab>
      <van-tab title="欧美音乐"></van-tab>
      <van-tab title="日韩音乐"></van-tab>
      <!-- 综艺类 -->
      <van-tab title="选秀综艺"></van-tab>
      <van-tab title="真人秀"></van-tab>
      <van-tab title="脱口秀"></van-tab>
      <!-- 其他 -->
      <van-tab title="明星动态"></van-tab>
      <van-tab title="娱乐八卦"></van-tab>
    </van-tabs>
    <!-- 新闻列表 -->
    <div class="news-list">
      <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
        <van-list
          v-model="loading"
          :finished="finished"
          finished-text="没有更多了"
          @load="onLoad"
        >
          <template v-if="loading &&!finished">
            <div class="loading-text">加载中...</div>
          </template>
          <div
            v-for="item in filteredNewsList"
            :key="item.id"
            class="news-item"
            @click="viewNewsDetail(item)"
          >
            <div class="news-content">
              <h3>{{ item.title }}</h3>
              <div class="news-meta">
                <span class="source">{{ item.source }}</span>
                <span class="time">{{ item.time }}</span>
                <span class="comment-count">{{ item.commentCount }}评论</span>
              </div>
            </div>
            <div class="news-image">
              <img :src="item.image" alt="" />
            </div>
          </div>
        </van-list>
      </van-pull-refresh>
    </div>
    <!-- 底部导航栏 -->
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
      active: '/community',
      activeTab: 0,
      newsList: [],
      filteredNewsList: [],
      loading: false,
      finished: false,
      refreshing: false,
      cacheKey: 'community_news_cache',
      cacheExpiryKey: 'community_cache_expiry',
      cacheDuration: 30 * 60 * 1000, // 缓存30分钟
      // 分类标签映射
      tabCategories: {
        // 综合类
        0: { name: '推荐', type: 'recommend' },
        1: { name: '热点', type: 'hot' },
        // 影视类
        2: { name: '电影', type: 'movie' },
        3: { name: '电视剧', type: 'tv' },
        4: { name: '动漫', type: 'anime' },
        // 音乐类
        5: { name: '华语音乐', type: 'chinese' },
        6: { name: '欧美音乐', type: 'western' },
        7: { name: '日韩音乐', type: 'japan_korea' },
        // 综艺类
        8: { name: '选秀综艺', type: 'talent_show' },
        9: { name: '真人秀', type: 'reality_show' },
        10: { name: '脱口秀', type: 'talk_show' },
        // 其他
        11: { name: '明星动态', type: 'celebrity' },
        12: { name: '娱乐八卦', type: 'gossip' }
      },
      // 假数据
      mockData: [
        // 电影类
        {
          id: 1,
          title: '《流浪地球3》正式开机，吴京刘德华领衔主演',
          source: '电影日报',
          time: '2小时前',
          commentCount: 1245,
          viewCount: 56000,
          image: 'https://picsum.photos/200/150?random=1',
          content: '《流浪地球3》今日在北京正式开机...',
          publishDate: '2023-06-15',
          category: 'movie',
          tags: ['科幻', '动作']
        },
        // 音乐类
        {
          id: 2,
          title: '周杰伦官宣新专辑《最伟大的作品》7月15日发行',
          source: '音乐先锋',
          time: '5小时前',
          commentCount: 8921,
          viewCount: 120000,
          image: 'https://picsum.photos/200/150?random=2',
          content: '周杰伦今日在社交媒体宣布...',
          publishDate: '2023-06-14',
          category: 'chinese',
          tags: ['流行']
        },
        // 综艺类
        {
          id: 3,
          title: '《乘风破浪的姐姐4》首播收视破2',
          source: '综艺快报',
          time: '昨天',
          commentCount: 6532,
          viewCount: 98000,
          image: 'https://picsum.photos/200/150?random=3',
          content: '《乘风破浪的姐姐4》昨晚首播...',
          publishDate: '2023-06-13',
          category: 'talent_show',
          tags: ['选秀', '音乐']
        },
        // 更多数据...
      ],
      showSearch: false,
      searchQuery: '',
      searchPlaceholder: '请输入搜索关键词',
      searchCategory: 'all',
      searchCategories: [
        { text: '全部', value: 'all' },
        { text: '电影', value: 'movie' },
        { text: '音乐', value: 'music' },
        { text: '综艺', value: 'talent_show' },
        { text: '明星动态', value: 'celebrity' },
        { text: '娱乐八卦', value: 'gossip' }
      ]
    };
  },
  created() {
    this.loadCachedData();
  },
  watch: {
    activeTab(newVal) {
      this.filterNewsByCategory();
    },
    '$route'(to) {
      if (!to.path.startsWith('/community')) {
        this.clearCache();
      }
    },
    searchQuery(newVal) {
      this.filterNewsBySearch(newVal);
    },
    searchCategory(newVal) {
      this.filterNewsBySearch(this.searchQuery);
    },
    showSearch(newVal) {
      if (newVal) {
        this.$nextTick(() => {
          this.$refs.searchRef.focus();
        });
      }
    }
  },
  methods: {
    // 按分类过滤新闻
    filterNewsByCategory() {
      const categoryType = this.tabCategories[this.activeTab]?.type;
      if (categoryType === 'recommend') {
        // 推荐逻辑：综合排序
        this.filteredNewsList = [...this.newsList].sort((a, b) => b.commentCount - a.commentCount);
      } else if (categoryType === 'hot') {
        // 热点逻辑：按浏览量排序
        this.filteredNewsList = [...this.newsList].sort((a, b) => b.viewCount - a.viewCount);
      } else {
        // 其他分类：按类别筛选
        this.filteredNewsList = this.newsList.filter(item => item.category === categoryType);
      }
      this.filterNewsBySearch(this.searchQuery);
    },
    // 按搜索关键词过滤新闻
    filterNewsBySearch(query) {
      let tempList = [...this.filteredNewsList];
      if (this.searchCategory!== 'all') {
        tempList = tempList.filter(item => item.category === this.searchCategory);
      }
      if (query === '') {
        this.filteredNewsList = tempList;
      } else {
        this.filteredNewsList = tempList.filter(item => {
          return item.title.toLowerCase().includes(query.toLowerCase());
        });
      }
    },
    // 加载缓存数据
    loadCachedData() {
      const cachedData = localStorage.getItem(this.cacheKey);
      const expiryTime = localStorage.getItem(this.cacheExpiryKey);
      if (cachedData && expiryTime && Date.now() < Number(expiryTime)) {
        this.newsList = JSON.parse(cachedData);
        this.filteredNewsList = [...this.newsList];
        this.finished = true;
        this.filterNewsByCategory();
      } else {
        this.clearCache();
        this.onLoad();
      }
    },
    // 保存数据到缓存
    saveToCache() {
      localStorage.setItem(this.cacheKey, JSON.stringify(this.newsList));
      localStorage.setItem(this.cacheExpiryKey, (Date.now() + this.cacheDuration).toString());
    },
    // 清除缓存
    clearCache() {
      localStorage.removeItem(this.cacheKey);
      localStorage.removeItem(this.cacheExpiryKey);
    },
    // 加载更多数据
    onLoad() {
      this.loading = true;
      setTimeout(() => {
        if (this.refreshing) {
          this.newsList = [];
          this.refreshing = false;
        }
        // 模拟API分页加载
        const start = this.newsList.length;
        const end = start + 5;
        for (let i = start; i < end; i++) {
          if (i < this.mockData.length) {
            this.newsList.push(this.mockData[i]);
          }
        }
        this.loading = false;
        if (this.newsList.length >= this.mockData.length) {
          this.finished = true;
          this.saveToCache();
        }
        // 应用当前分类过滤
        this.filterNewsByCategory();
      }, 1000);
    },
    // 下拉刷新
    onRefresh() {
      this.finished = false;
      this.loading = true;
      this.onLoad();
    },
    // 查看新闻详情
    viewNewsDetail(item) {
      localStorage.setItem('cachedNewsDetail', JSON.stringify(item));
      this.$router.push({ name: 'NewsDetail', params: item });
    },
    // 显示搜索框
    showSearchBox() {
      this.showSearch = true;
    },
    // 隐藏搜索框
    hideSearch() {
      this.showSearch = false;
      this.searchQuery = '';
      this.searchCategory = 'all';
      this.filterNewsByCategory();
    }
  }
};
</script>

<style scoped lang="scss">
.community-page {
  background-color: #f5f5f5;
  min-height: 100vh;

  // 搜索框样式
 .search-container {
    position: fixed;
    top: 44px;
    left: 0;
    right: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    background-color: white;
    padding: 5px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

 .search-box {
    flex: 1;
    margin-right: 5px;
  }

  // 分类标签样式优化
 .van-tabs {
    ::v-deep.van-tabs__wrap {
      height: 44px;
    }
    ::v-deep.van-tab {
      font-size: 14px;
      padding: 0 12px;
    }
  }

 .news-list {
    padding: 10px;
	border: 1px solid #888;
	box-shadow: 2px 2px 2px #888;
   .news-item {
      display: flex;
      margin-bottom: 15px;
      padding: 12px;
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      &:active {
        transform: scale(0.98);
      }
      .news-content {
        flex: 1;
        padding-right: 10px;
        h3 {
          font-size: 16px;
          font-weight: normal;
          margin: 0 0 8px 0;
          line-height: 1.4;
          color: #333;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .news-meta {
          font-size: 12px;
          color: #999;
          span {
            margin-right: 10px;
            &.comment-count {
              color: #ff6b6b;
            }
          }
        }
      }
      .news-image {
        width: 100px;
        height: 75px;
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 4px;
        }
      }
    }
   .loading-text {
      text-align: center;
      color: #999;
      padding: 10px;
    }
  }

 .van-tabbar {
    border-top: 1px solid #f0f0f0;
  }
}