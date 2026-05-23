import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [],
  }),

  actions: {
    load() {
      const data = localStorage.getItem('todos')
      this.todos = data ? JSON.parse(data) : []
    },

    save() {
      localStorage.setItem('todos', JSON.stringify(this.todos))
    },

    add(title) {
      const newTodo = {
        id: this.todos.length
          ? Math.max(...this.todos.map(t => t.id)) + 1
          : 1,
        title,
        completed: false,
      }

      this.todos.push(newTodo)
      this.save()
    },

    toggle(id) {
      const todo = this.todos.find(t => t.id === id)
      if (todo) {
        todo.completed = !todo.completed
        this.save()
      }
    },

    remove(id) {
      this.todos = this.todos.filter(t => t.id !== id)
      this.save()
    },
  },
})
