<template>
  <div>
    <h2>Estudiantes</h2>

    <form @submit.prevent="saveStudent">
      <input v-model="student.name" placeholder="Nombre" required>
      <input v-model="student.email" placeholder="Email" type="email" required>

      <select v-model.number="student.course_id" required>
        <option :value="null" disabled>Selecciona curso</option>
        <option v-for="c in courses" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>

      <button type="submit">{{ editing ? 'Actualizar' : 'Crear' }}</button>
    </form>

    <ul>
      <li v-for="s in students" :key="s.id">
        {{ s.name }} - {{ s.course?.name }}
        <button @click="editStudent(s)">Editar</button>
        <button @click="deleteStudent(s.id)">Eliminar</button>
      </li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  props: ['courses'], // cursos vienen del padre

  data() {
    return {
      students: [],
      student: { name: '', email: '', course_id: null },
      editing: false,
      editingId: null
    }
  },

  mounted() {
    this.getStudents()
  },

  methods: {
    getStudents() {
      axios.get('/api/students')
        .then(res => this.students = res.data)
    },

    saveStudent() {
        if (this.editing) {
            axios.put(`/api/students/${this.editingId}`, this.student)
            .then(res => {
                // actualizar el array local para que se refleje sin duplicar
                const index = this.students.findIndex(s => s.id === this.editingId)
                if (index !== -1) this.students.splice(index, 1, res.data)
                this.resetForm()
            })
            .catch(err => console.log(err))
        } else {
            axios.post('/api/students', this.student)
            .then(res => {
                this.students.push(res.data) // se añade correctamente
                this.resetForm()
            })
            .catch(err => console.log(err))
        }
    },

    editStudent(s) {
      this.student = { name: s.name, email: s.email, course_id: s.course_id }
      this.editing = true
      this.editingId = s.id
    },

    deleteStudent(id) {
      axios.delete(`/api/students/${id}`)
        .then(() => this.getStudents())
    },

    resetForm() {
        this.student = { name: '', email: '', course_id: null }
        this.editing = false
        this.editingId = null
    }

  }
}
</script>
