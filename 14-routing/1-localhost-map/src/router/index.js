import { createRouter, createWebHistory } from 'vue-router'
import TodoListView from '../views/TodoListView.vue'
import AddTodoView from '../views/AddTodoView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: TodoListView,
  },
  {
    path: '/add',
    name: 'add',
    component: AddTodoView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
