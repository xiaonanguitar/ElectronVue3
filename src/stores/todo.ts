import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface TodoItem {
  id: number
  title: string
  completed: boolean
}

export const useTodoStore = defineStore('todo', () => {
  const todos = ref<TodoItem[]>([])
  const nextId = ref(1)

  const activeTodos = computed(() => todos.value.filter(t => !t.completed))
  const completedTodos = computed(() => todos.value.filter(t => t.completed))
  const totalCount = computed(() => todos.value.length)
  const completedCount = computed(() => completedTodos.value.length)

  function addTodo(title: string) {
    if (!title.trim()) return
    todos.value.push({
      id: nextId.value++,
      title: title.trim(),
      completed: false
    })
  }

  function removeTodo(id: number) {
    const index = todos.value.findIndex(t => t.id === id)
    if (index !== -1) {
      todos.value.splice(index, 1)
    }
  }

  function toggleTodo(id: number) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
    }
  }

  function clearCompleted() {
    todos.value = todos.value.filter(t => !t.completed)
  }

  return {
    todos,
    activeTodos,
    completedTodos,
    totalCount,
    completedCount,
    addTodo,
    removeTodo,
    toggleTodo,
    clearCompleted
  }
})
