import { createRouter, createWebHistory } from 'vue-router';
import AttendanceForm from '../components/AttendanceForm.vue';
import AttendanceList from '../components/AttendanceList.vue';

const routes = [
  { path: '/', component: AttendanceList },
  { path: '/add', component: AttendanceForm },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
