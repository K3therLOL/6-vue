<template>
  <div class="empty">
    {{ message }}
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTodoStore } from '../stores/todo'

const route = useRoute()
const store = useTodoStore()

const message = ref('')

onMounted(() => {
  const id = Number(route.params.id)
  store.toggle(id)
  message.value = 'Task status has been changed'
})
</script>
