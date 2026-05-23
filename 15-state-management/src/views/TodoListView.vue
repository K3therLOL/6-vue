<template>
  <div>
    <h2>All Todos</h2>

    <div v-if="store.todos.length === 0" class="empty">
      Todo list is empty
    </div>

    <TodoItem
      v-for="todo in store.todos"
      :key="todo.id"
      :todo="todo"
      @toggle="store.toggle"
      @remove="store.remove"
    />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTodoStore } from '../stores/todo'
import TodoItem from '../components/TodoItem.vue'

const store = useTodoStore()

onMounted(() => {
  store.load()
})
</script>
