<template>
  <div>
    <h2>Cursos</h2>

    <form @submit.prevent="saveCourse">
      <input v-model="course.name" placeholder="Nombre" required>
      <input v-model="course.description" placeholder="Descripción">
      <button type="submit">{{ editing ? 'Actualizar' : 'Crear' }}</button>
    </form>

    <ul>
      <li v-for="c in courses" :key="c.id">
        {{ c.name }}
        <button @click="editCourse(c)">Editar</button>
        <button @click="deleteCourse(c.id)">Eliminar</button>
      </li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  props: ['courses'], // los cursos vienen del padre

  data() {
    return {
      course: { name: '', description: '' },
      editing: false,
      editingId: null
    };
  },

  methods: {
    saveCourse() {
      if (this.editing) {
        // PUT al curso que estamos editando
        axios.put(`/api/courses/${this.editingId}`, this.course)
          .then(res => {
            // actualizar el curso en el array sin duplicar
            const index = this.courses.findIndex(c => c.id === this.editingId)
            if (index !== -1) {
              this.courses.splice(index, 1, res.data)
            }
            this.resetForm()
          })
          .catch(err => console.log(err))
      } else {
        // POST para crear un nuevo curso
        axios.post('/api/courses', this.course)
          .then(res => {
            this.$emit('courseCreated', res.data)
            this.resetForm()
          })
          .catch(err => console.log(err))
      }
    },
    
    editCourse(c) {
      this.course = { name: c.name, description: c.description }
      this.editing = true
      this.editingId = c.id
    },

    deleteCourse(id) {
      axios.delete(`/api/courses/${id}`)
        .then(() => {
          // filtramos para eliminar del array del padre
          const index = this.courses.findIndex(c => c.id === id)
          if (index !== -1) this.courses.splice(index, 1)
        })
    },

    resetForm() {
      this.course = { name: '', description: '' }
      this.editing = false
      this.editingId = null
    }

  }
};
</script>
