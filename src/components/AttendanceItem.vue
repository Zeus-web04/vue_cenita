<template>
  <tr>
    <td>{{ attendance.name }}</td>
    <td>{{ attendance.status }}</td>
    <td>
      <button class="btn btn-danger" @click="removeAttendance">Remove</button>
    </td>
  </tr>
</template>

<script>
export default {
  name: 'AttendanceItem',
  props: ['attendance'],
  methods: {
    removeAttendance() {
      // Emit event to parent to remove the item
      this.$emit('remove-attendance', this.attendance);
    }
  }
};
</script>
