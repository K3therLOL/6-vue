import { createRouter, createWebHistory } from 'vue-router'
import TodoListView from '../views/TodoListView.vue'
import AddTodoView from '../views/AddTodoView.vue'
import TaskView from '../views/TaskView.vue'
import DeleteTaskView from '../views/DeleteTaskView.vue'
import CompleteTaskView from '../views/CompleteTaskView.vue'
import AboutView from '../views/AboutView.vue'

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
    {
        path: '/task/:id/delete',
        name: 'delete-task',
        component: DeleteTaskView,
    },
    {
        path: '/task/:id/complete',
        name: 'complete-task',
        component: CompleteTaskView,
    },
    {
        path: '/about',
        name: 'about',
        component: AboutView,
    },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
