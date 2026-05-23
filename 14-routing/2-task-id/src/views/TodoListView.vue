<template>
    <div>
        <h2>Все задачи</h2>

        <div v-if="todos.length === 0" class="empty">
            Список задач пуст
        </div>

        <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle="toggleTodo"
        @remove="removeTodo"
        />
    </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue'
    import TodoItem from '../components/TodoItem.vue'

    const todos = ref([])

    const loadTodos = () => {
      const data = localStorage.getItem('todos')
      todos.value = data ? JSON.parse(data) : []
    }

    const saveTodos = () => {
      localStorage.setItem('todos', JSON.stringify(todos.value))
    }

    const toggleTodo = (id) => {
      const todo = todos.value.find((item) => item.id === id)

      if (todo) {
        todo.completed = !todo.completed
        saveTodos()
      }
    }

    const removeTodo = (id) => {
      todos.value = todos.value.filter((item) => item.id !== id)
      saveTodos()
    }

    onMounted(() => {
      loadTodos()
    })
</script>
