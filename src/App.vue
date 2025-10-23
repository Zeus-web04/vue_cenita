<template>
  <div id="app">
    <AttendanceForm @attendance-marked="addAttendance" />
    <AttendanceList 
      :attendanceList="attendanceList" 
      @remove-attendance="removeAttendance"
    />
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import AttendanceForm from './components/AttendanceForm.vue';
import AttendanceList from './components/AttendanceList.vue';

export default {
  name: 'App',
  components: {
    AttendanceForm,
    AttendanceList
  },
  setup() {
    const attendanceList = ref(JSON.parse(localStorage.getItem('attendanceList')) || []);

    const addAttendance = (attendance) => {
      attendanceList.value.push(attendance);
      updateLocalStorage();
    };

    const removeAttendance = (index) => {
      attendanceList.value.splice(index, 1);
      updateLocalStorage();
    };

    const updateLocalStorage = () => {
      localStorage.setItem('attendanceList', JSON.stringify(attendanceList.value));
    };

    onMounted(() => {
      fetch('https://mockapi.com/attendance')
        .then(response => response.json())
        .then(data => {
          attendanceList.value = data;
        })
        .catch(error => console.error('Error fetching data:', error));
    });

    return {
      attendanceList,
      addAttendance,
      removeAttendance
    };
  }
};
</script>
