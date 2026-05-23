<template>
  <div class="empty">
    {{ message }}
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const message = ref('')

onMounted(() => {
  const todos = JSON.parse(localStorage.getItem('todos') || '[]')

  const updatedTodos = todos.map(todo => {
    if (todo.id === Number(route.params.id)) {
      return {
        ...todo,
        completed: !todo.completed,
      }
    }

    return todo
  })

  localStorage.setItem('todos', JSON.stringify(updatedTodos))

  message.value = 'Task status has been changed'
})
</script>
