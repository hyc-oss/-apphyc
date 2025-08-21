<template>
  <div class="news-detail">
    <van-nav-bar 
      title="详情" 
      left-text="返回" 
      left-arrow 
      @click-left="goBack"
      fixed
      placeholder
    />
    
    <div class="detail-content">
      <h1>{{ newsDetail.title }}</h1>
      
      <div class="meta-info">
        <span class="source">{{ newsDetail.source }}</span>
        <span class="date">{{ formatDate(newsDetail.publishDate) }}</span>
        <span class="views">{{ newsDetail.viewCount }}浏览</span>
      </div>
      
      <div class="content-image">
        <van-image 
          :src="newsDetail.image" 
          fit="cover"
          :lazy-load="true"
          @click="previewImage(newsDetail.image)"
        >
          <template v-if="newsDetail.video" #loading>
            <van-icon name="play-circle-o" size="40" color="#fff" />
          </template>
        </van-image>
      </div>
      
      <div class="content-text">
        <p v-html="formatContent(newsDetail.content)"></p>
      </div>
      
      <div class="action-bar">
        <van-button 
          round 
          size="small" 
          :icon="isLiked ? 'good-job' : 'good-job-o'"
          @click="toggleLike"
        >
          {{ newsDetail.likeCount || 0 }}
        </van-button>
        <van-button 
          round 
          size="small" 
          icon="star-o"
          @click="toggleCollect"
        >
          {{ isCollected ? '已收藏' : '收藏' }}
        </van-button>
        <van-button 
          round 
          size="small" 
          icon="share-o"
          @click="showShareSheet"
        >
          分享
        </van-button>
      </div>
      
      <div class="comment-section">
        <div class="comment-header">
          <h3>评论 {{ newsDetail.commentCount }}</h3>
          <van-icon name="comment-o" size="18" />
        </div>
        
        <div class="comment-input">
          <van-field
            v-model="comment"
            placeholder="写下你的评论..."
            rows="1"
            autosize
            type="textarea"
            maxlength="200"
            show-word-limit
          >
            <template #button>
              <van-button 
                size="small" 
                type="primary" 
                @click="submitComment"
                :disabled="!comment.trim()"
              >
                发布
              </van-button>
            </template>
          </van-field>
        </div>
        
        <div class="comment-list">
          <div 
            v-for="(item, index) in comments" 
            :key="item.id" 
            class="comment-item"
          >
            <div class="user-avatar">
              <van-image 
                :src="item.avatar" 
                round
                width="40"
                height="40"
              />
            </div>
            <div class="comment-content">
              <div class="user-info">
                <span class="user-name">{{ item.user }}</span>
                <span class="user-level" v-if="item.level">Lv.{{ item.level }}</span>
              </div>
              <div class="comment-text">{{ item.text }}</div>
              <div class="comment-footer">
                <span class="comment-time">{{ item.time }}</span>
                <div class="comment-actions">
                  <van-icon 
                    name="good-job-o" 
                    size="14" 
                    @click="likeComment(item)"
                  />
                  <span class="action-text">回复</span>
                </div>
              </div>
            </div>
          </div>
          
          <van-empty
            v-if="comments.length === 0"
            description="暂无评论，快来抢沙发~"
          />
        </div>
      </div>
    </div>
    
    <!-- 分享面板 -->
    <van-share-sheet
      v-model="showShare"
      title="分享到"
      :options="shareOptions"
      @select="onShare"
    />
    
    <!-- 图片预览 -->
    <van-image-preview
      v-model="showPreview"
      :images="[newsDetail.image]"
    />
  </div>
</template>

<script>
import { ImagePreview, Toast } from 'vant';

export default {
  data() {
    return {
      newsDetail: {},
      comment: '',
      comments: [
        {
          id: 1,
          user: '用户123',
          avatar: 'https://picsum.photos/40/40?random=11',
          text: '这部电影真的很棒，期待上映！',
          time: '1小时前',
          level: 5,
          likeCount: 12
        },
        // 其他评论...
      ],
      isLiked: false,
      isCollected: false,
      showShare: false,
      showPreview: false,
      shareOptions: [
        { name: '微信', icon: 'wechat' },
        { name: '朋友圈', icon: 'wechat-moments' },
        { name: '微博', icon: 'weibo' },
        { name: 'QQ', icon: 'qq' },
        { name: '复制链接', icon: 'link' },
      ]
    }
  },
  created() {
    this.loadNewsDetail();
    this.checkUserAction();
  },
  beforeRouteLeave(to, from, next) {
    localStorage.removeItem('cachedNewsDetail');
    next();
  },
  methods: {
    loadNewsDetail() {
      // 从路由参数获取新闻详情
      this.newsDetail = this.$route.params;
      
      // 增加浏览计数
      this.newsDetail.viewCount = (parseInt(this.newsDetail.viewCount) + 1).toLocaleString();
      
      // 格式化内容
      if (!this.newsDetail.content) {
        this.newsDetail.content = '暂无详细内容';
      }
    },
    
    formatDate(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      return `${date.getFullYear()}年${date.getMonth()+1}月${date.getDate()}日`;
    },
    
    formatContent(content) {
      // 简单格式化内容，实际项目中可能需要更复杂的处理
      return content.replace(/\n/g, '<br>');
    },
    
    checkUserAction() {
      // 检查用户是否点赞/收藏过
      const likedNews = JSON.parse(localStorage.getItem('likedNews') || '[]');
      const collectedNews = JSON.parse(localStorage.getItem('collectedNews') || '[]');
      
      this.isLiked = likedNews.includes(this.newsDetail.id);
      this.isCollected = collectedNews.includes(this.newsDetail.id);
    },
    
    goBack() {
      this.$router.go(-1);
    },
    
    toggleLike() {
      this.isLiked = !this.isLiked;
      if (this.isLiked) {
        this.newsDetail.likeCount = (this.newsDetail.likeCount || 0) + 1;
        Toast.success('点赞成功');
      } else {
        this.newsDetail.likeCount = Math.max(0, (this.newsDetail.likeCount || 0) - 1);
      }
      this.saveUserAction('likedNews', this.isLiked);
    },
    
    toggleCollect() {
      this.isCollected = !this.isCollected;
      Toast(this.isCollected ? '收藏成功' : '已取消收藏');
      this.saveUserAction('collectedNews', this.isCollected);
    },
    
    saveUserAction(type, isAdd) {
      const key = type;
      let items = JSON.parse(localStorage.getItem(key) || '[]');
      
      if (isAdd) {
        if (!items.includes(this.newsDetail.id)) {
          items.push(this.newsDetail.id);
        }
      } else {
        items = items.filter(id => id !== this.newsDetail.id);
      }
      
      localStorage.setItem(key, JSON.stringify(items));
    },
    
    submitComment() {
      if (!this.comment.trim()) return;
      
      const newComment = {
        id: Date.now(),
        user: '当前用户',
        avatar: 'https://picsum.photos/40/40?random=14',
        text: this.comment,
        time: '刚刚',
        level: 3
      };
      
      this.comments.unshift(newComment);
      this.newsDetail.commentCount++;
      this.comment = '';
      
      Toast.success('评论发布成功');
    },
    
    likeComment(comment) {
      comment.likeCount = (comment.likeCount || 0) + 1;
      Toast('点赞+1');
    },
    
    showShareSheet() {
      this.showShare = true;
    },
    
    onShare(option) {
      this.showShare = false;
      Toast(`已分享到${option.name}`);
      // 实际项目中这里调用分享API
    },
    
    previewImage(image) {
      if (!image) return;
      this.showPreview = true;
    }
  }
}
</script>

<style scoped lang="scss">
.news-detail {
  background-color: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 50px;
  
  .detail-content {
    padding: 15px;
    background-color: #fff;
    
    h1 {
      font-size: 22px;
      line-height: 1.4;
      margin: 10px 0 15px;
      color: #333;
      font-weight: 500;
    }
    
    .meta-info {
      display: flex;
      align-items: center;
      font-size: 12px;
      color: #999;
      margin-bottom: 15px;
      
      span {
        margin-right: 10px;
        
        &.source {
          color: #ff6b6b;
        }
        
        &.views {
          color: #666;
        }
      }
    }
    
    .content-image {
      margin-bottom: 20px;
      border-radius: 8px;
      overflow: hidden;
      
      .van-image {
        width: 100%;
        max-height: 300px;
      }
    }
    
    .content-text {
      font-size: 16px;
      line-height: 1.8;
      color: #333;
      margin-bottom: 20px;
      
      p {
        margin: 0;
        word-break: break-word;
      }
    }
    
    .action-bar {
      display: flex;
      justify-content: space-around;
      margin: 20px 0 30px;
      
      .van-button {
        flex: 1;
        margin: 0 5px;
      }
    }
    
    .comment-section {
      border-top: 1px solid #f0f0f0;
      padding-top: 20px;
      
      .comment-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
        
        h3 {
          font-size: 18px;
          margin: 0;
          color: #333;
        }
      }
      
      .comment-input {
        margin-bottom: 20px;
        
        .van-field {
          background-color: #f7f8fa;
          border-radius: 18px;
          padding: 8px 15px;
        }
      }
      
      .comment-item {
        display: flex;
        margin-bottom: 20px;
        
        .user-avatar {
          margin-right: 12px;
        }
        
        .comment-content {
          flex: 1;
          
          .user-info {
            display: flex;
            align-items: center;
            margin-bottom: 5px;
            
            .user-name {
              font-size: 14px;
              color: #666;
              margin-right: 8px;
            }
            
            .user-level {
              font-size: 10px;
              color: #fff;
              background-color: #ff6b6b;
              padding: 1px 4px;
              border-radius: 4px;
            }
          }
          
          .comment-text {
            font-size: 15px;
            line-height: 1.5;
            margin-bottom: 8px;
            color: #333;
          }
          
          .comment-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            
            .comment-time {
              font-size: 12px;
              color: #999;
            }
            
            .comment-actions {
              display: flex;
              align-items: center;
              
              .van-icon {
                margin-right: 15px;
                color: #666;
              }
              
              .action-text {
                font-size: 12px;
                color: #666;
              }
            }
          }
        }
      }
    }
  }
}
</style>