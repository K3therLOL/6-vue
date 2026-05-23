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
import { useTodoStore } from '../stores/todo'

const store = useTodoStore()
const router = useRouter()

const title = ref('')

const addTodo = () => {
  if (!title.value.trim()) {
    return
  }

  store.add(title.value)
  title.value = ''
  router.push('/')
}
</script>
