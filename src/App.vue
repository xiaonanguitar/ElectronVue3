<template>
  <div id="app">
    <el-container>
      <el-header>
        <div class="header-content">
          <h2>Electron Vue3 应用</h2>
          <el-menu
            mode="horizontal"
            :router="true"
            :default-active="route.path"
          >
            <el-menu-item index="/">首页</el-menu-item>
            <el-menu-item index="/todo">待办事项</el-menu-item>
          </el-menu>
        </div>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style lang="scss" scoped>
#app {
  height: 100vh;
}

.el-container {
  height: 100%;
}

.el-header {
  background-color: #545c64;
  color: #fff;
  line-height: 60px;
  padding: 0 20px;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  h2 {
    margin: 0;
  }
  
  .el-menu {
    background-color: transparent;
    border: none;
  }
  
  :deep(.el-menu-item) {
    color: #fff;
    
    &:hover {
      background-color: #4a5058;
    }
    
    &.is-active {
      background-color: #3a3f46;
    }
  }
}

.el-main {
  padding: 20px;
  background-color: #f5f5f5;
}
</style>
