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

  const filteredTodos = todos.filter(
    todo => todo.id !== Number(route.params.id)
  )

  localStorage.setItem('todos', JSON.stringify(filteredTodos))

  message.value = 'Task deleted'
})
</script>
