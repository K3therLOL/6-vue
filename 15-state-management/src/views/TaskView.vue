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
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTodoStore } from '../stores/todo'

const route = useRoute()
const store = useTodoStore()

onMounted(() => {
  store.load()
})

const todo = computed(() =>
  store.todos.find(
    item => item.id === Number(route.params.id)
  )
)
</script>
