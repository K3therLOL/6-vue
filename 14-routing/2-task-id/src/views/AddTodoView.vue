<template>
  <div>
    <h2>Add task</h2>

    <form @submit.prevent="addTodo" class="form">
      <input
        v-model="title"
        type="text"
        placeholder="Enter task"
      />

      <button type="submit">
        Add
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const title = ref('')

const addTodo = () => {
  if (!title.value.trim()) return

  const todos = JSON.parse(localStorage.getItem('todos') || '[]')

  todos.push({
    id: todos.length
      ? Math.max(...todos.map(todo => todo.id)) + 1
      : 1,
    title: title.value,
    completed: false,
  })

  localStorage.setItem('todos', JSON.stringify(todos))

  title.value = ''

  router.push('/')
}
</script>
