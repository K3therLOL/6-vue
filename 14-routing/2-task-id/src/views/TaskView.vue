<template>
  <div v-if="todo">
    <h2>Task #{{ todo.id }}</h2>

    <div class="todo-item">
      <div class="todo-content">
        <input
          type="checkbox"
          :checked="todo.completed"
          disabled
        />

        <RouterLink
        :to="`/task/${todo.id}`"
        :class="{ completed: todo.completed }"
      >
        {{ todo.title }}
      </RouterLink>
      </div>
    </div>
  </div>

  <div v-else class="empty">
    Task not found
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const todo = ref(null)

onMounted(() => {
  const todos = JSON.parse(localStorage.getItem('todos') || '[]')

  todo.value = todos.find(
    item => item.id === Number(route.params.id)
  )
})
</script>
