<template>
  <div class="todo-page">
    <el-card class="box-card">
      <template #header>
        <div class="card-header">
          <span>待办事项</span>
          <el-badge :value="store.activeTodos.length" type="primary">
            <span>进行中</span>
          </el-badge>
        </div>
      </template>
      
      <div class="todo-input">
        <el-input
          v-model="newTodo"
          placeholder="添加新的待办事项..."
          @keyup.enter="handleAdd"
        >
          <template #append>
            <el-button :icon="Plus" @click="handleAdd" />
          </template>
        </el-input>
      </div>
      
      <el-tabs v-model="activeTab" class="todo-tabs">
        <el-tab-pane label="全部" name="all">
          <div class="todo-list">
            <TransitionGroup name="list">
              <div
                v-for="todo in store.todos"
                :key="todo.id"
                class="todo-item"
              >
                <el-checkbox
                  :model-value="todo.completed"
                  @change="store.toggleTodo(todo.id)"
                >
                  <span :class="{ completed: todo.completed }">
                    {{ todo.title }}
                  </span>
                </el-checkbox>
                <el-button
                  type="danger"
                  :icon="Delete"
                  circle
                  size="small"
                  @click="store.removeTodo(todo.id)"
                />
              </div>
            </TransitionGroup>
            <el-empty v-if="store.todos.length === 0" description="暂无待办事项" />
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="进行中" name="active">
          <div class="todo-list">
            <div
              v-for="todo in store.activeTodos"
              :key="todo.id"
              class="todo-item"
            >
              <el-checkbox
                :model-value="todo.completed"
                @change="store.toggleTodo(todo.id)"
              >
                <span>{{ todo.title }}</span>
              </el-checkbox>
              <el-button
                type="danger"
                :icon="Delete"
                circle
                size="small"
                @click="store.removeTodo(todo.id)"
              />
            </div>
            <el-empty v-if="store.activeTodos.length === 0" description="暂无进行中的事项" />
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="已完成" name="completed">
          <div class="todo-list">
            <div
              v-for="todo in store.completedTodos"
              :key="todo.id"
              class="todo-item"
            >
              <el-checkbox
                :model-value="todo.completed"
                @change="store.toggleTodo(todo.id)"
              >
                <span class="completed">{{ todo.title }}</span>
              </el-checkbox>
              <el-button
                type="danger"
                :icon="Delete"
                circle
                size="small"
                @click="store.removeTodo(todo.id)"
              />
            </div>
            <el-empty v-if="store.completedTodos.length === 0" description="暂无已完成的事项" />
          </div>
        </el-tab-pane>
      </el-tabs>
      
      <div class="todo-footer">
        <span>已完成 {{ store.completedCount }} / {{ store.totalCount }}</span>
        <el-button
          v-if="store.completedCount > 0"
          type="danger"
          size="small"
          @click="store.clearCompleted"
        >
          清除已完成
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todo'
import { Plus, Delete } from '@element-plus/icons-vue'

const store = useTodoStore()
const newTodo = ref('')
const activeTab = ref('all')

function handleAdd() {
  if (newTodo.value.trim()) {
    store.addTodo(newTodo.value)
    newTodo.value = ''
  }
}
</script>

<style lang="scss" scoped>
.todo-page {
  max-width: 800px;
  margin: 0 auto;
  
  .box-card {
    min-height: 500px;
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: bold;
  }
  
  .todo-input {
    margin-bottom: 20px;
  }
  
  .todo-tabs {
    min-height: 300px;
  }
  
  .todo-list {
    .todo-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px;
      border-bottom: 1px solid #eee;
      transition: all 0.3s;
      
      &:hover {
        background-color: #f5f7fa;
      }
      
      .completed {
        text-decoration: line-through;
        color: #999;
      }
    }
  }
  
  .todo-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 20px;
    border-top: 1px solid #eee;
    margin-top: 20px;
    color: #666;
  }
}

.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
