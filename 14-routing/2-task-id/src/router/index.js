import { createRouter, createWebHistory } from 'vue-router'
import TodoListView from '../views/TodoListView.vue'
import AddTodoView from '../views/AddTodoView.vue'
import TaskView from '../views/TaskView.vue'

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
  {
    path: '/task/:id',
    name: 'task',
    component: TaskView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
