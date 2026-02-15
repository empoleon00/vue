<template>
  <div>
    <h1>Gestión de Cursos y Estudiantes</h1>

    <nav>
      <router-link to="/cursos">Cursos</router-link> |
      <router-link to="/estudiantes">Estudiantes</router-link>
    </nav>

    <router-view :courses="courses" @courseCreated="addCourse"></router-view>
  </div>
</template>

<script>
import axios from 'axios'
import router from './router.js'

export default {
  data() {
    return {
      courses: []
    }
  },

  mounted() {
    this.getCourses()
  },

  methods: {
    getCourses() {
      axios.get('/api/courses')
        .then(res => this.courses = res.data)
        .catch(err => console.log(err))
    },

    addCourse(course) {
      this.courses.push(course)
    }
  },

  router
}
</script>
