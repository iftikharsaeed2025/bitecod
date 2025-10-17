import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../views/LoginPage.vue'
import DashboardPage from '../views/DashboardPage.vue'
import AccountsPage from '../views/AccountsPage.vue'
import CashFlowPage from '../views/CashFlowPage.vue'

const routes = [
  { path: '/', component: LoginPage },           // <-- default route is Login
  { path: '/dashboard', component: DashboardPage },
  { path: '/accounts', component: AccountsPage },
  { path: '/cashflow', component: CashFlowPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
