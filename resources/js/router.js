import { createRouter, createWebHistory } from 'vue-router'
import CoursesList from './components/courses/CoursesList.vue'
import StudentsList from './components/students/StudentsList.vue'

const routes = [
  { path: '/', redirect: '/cursos' },
  { path: '/cursos', component: CoursesList },
  { path: '/estudiantes', component: StudentsList }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
