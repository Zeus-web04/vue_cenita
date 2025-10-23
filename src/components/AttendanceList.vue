<template>
  <div class="container">
    <table class="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <AttendanceItem
          v-for="(attendance, index) in attendanceList"
          :key="index"
          :attendance="attendance"
          @remove-attendance="removeAttendance(index)"
        />
      </tbody>
    </table>
  </div>
</template>

<script>
import AttendanceItem from './AttendanceItem.vue';

export default {
  name: 'AttendanceList',
  components: {
    AttendanceItem
  },
  props: ['attendanceList'],
  methods: {
    removeAttendance(index) {
      // Emit event to parent to remove item
      this.$emit('remove-attendance', index);
    }
  }
};
</script>
