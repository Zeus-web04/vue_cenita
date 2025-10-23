<template>
  <div class="container">
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label for="name">Name</label>
        <input type="text" id="name" class="form-control" v-model="name" required />
      </div>
      <div class="form-group">
        <label for="status">Status</label>
        <select id="status" class="form-control" v-model="status" required>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
      </div>
      <button type="submit" class="btn btn-primary mt-2">Mark Attendance</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'AttendanceForm',
  data() {
    return {
      name: '',
      status: 'Present',
    };
  },
  methods: {
    submitForm() {
      // Emit an event to parent with the form data
      this.$emit('attendance-marked', { name: this.name, status: this.status });
      this.name = ''; // Reset form
      this.status = 'Present';
    }
  }
};
</script>

<style scoped>
.container {
  margin-top: 20px;
}
</style>
