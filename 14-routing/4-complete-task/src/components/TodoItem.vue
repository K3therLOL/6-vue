<template>
  <div class="todo-item">
    <div class="todo-content">
      <input
        type="checkbox"
        :checked="todo.completed"
        @change="$emit('toggle', todo.id)"
      />

      <span :class="{ completed: todo.completed }">
        {{ todo.title }}
      </span>
    </div>

    <button
      class="delete-btn"
      @click="$emit('remove', todo.id)"
    >
      Удалить
    </button>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  todo: {
    type: Object,
    required: true,
  },
})

defineEmits(['toggle', 'remove'])
</script>
