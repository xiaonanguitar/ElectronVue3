<template>
  <div class="home">
    <el-card class="box-card">
      <template #header>
        <div class="card-header">
          <span>欢迎使用 Electron Vue3 应用</span>
        </div>
      </template>
      <div class="content">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-statistic title="技术栈">
              <template #default>
                <div class="tech-stack">
                  <el-tag>Electron</el-tag>
                  <el-tag type="success">Vue3</el-tag>
                  <el-tag type="info">Vite</el-tag>
                  <el-tag type="warning">TypeScript</el-tag>
                </div>
              </template>
            </el-statistic>
          </el-col>
          <el-col :span="8">
            <el-statistic title="状态管理">
              <template #default>
                <el-tag type="success">Pinia</el-tag>
              </template>
            </el-statistic>
          </el-col>
          <el-col :span="8">
            <el-statistic title="UI组件库">
              <template #default>
                <el-tag type="info">ElementPlus</el-tag>
              </template>
            </el-statistic>
          </el-col>
        </el-row>
        
        <el-divider />
        
        <div class="info">
          <el-alert
            title="项目特点"
            type="info"
            :closable="false"
          >
            <ul>
              <li>统一的一套 package.json 构建</li>
              <li>支持开发模式和打包构建</li>
              <li>基于 Vue Router 的路由跳转</li>
              <li>SCSS 样式预处理</li>
            </ul>
          </el-alert>
        </div>
        
        <div class="navigation">
          <el-button type="primary" @click="$router.push('/todo')">
            进入待办事项
            <el-icon><ArrowRight /></el-icon>
          </el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight } from '@element-plus/icons-vue'
</script>

<style lang="scss" scoped>
.home {
  .box-card {
    max-width: 800px;
    margin: 0 auto;
  }
  
  .card-header {
    font-size: 20px;
    font-weight: bold;
  }
  
  .tech-stack {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  
  .info {
    margin: 20px 0;
    
    ul {
      margin: 10px 0 0 20px;
      padding: 0;
      
      li {
        margin: 5px 0;
      }
    }
  }
  
  .navigation {
    margin-top: 20px;
    text-align: center;
  }
}
</style>
