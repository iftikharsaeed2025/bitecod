import { createRouter, createWebHistory } from 'vue-router'

// Main pages
import LoginPage from '../views/LoginPage.vue'
import DashboardPage from '../views/DashboardPage.vue'
import AccountsPage from '../views/AccountsPage.vue'
import CashflowPage from '../views/CashflowPage.vue'
import PurchaseDetail1 from '../views/purchasedetail/PurchaseDetail1.vue'
import PurchaseDetail2 from '../views/purchasedetail/PurchaseDetail2.vue' // ✅ newly added

// ✅ Import StockPage
import StockPage from '../views/StockPage.vue'

const routes = [
  { path: '/', component: LoginPage },
  { path: '/dashboard', component: DashboardPage },
  { path: '/accounts', component: AccountsPage },
  { path: '/cashflow', component: CashflowPage },
  { path: '/purchasedetail/1', component: PurchaseDetail1 },
  { path: '/purchasedetail/2', component: PurchaseDetail2 }, // ✅ added new route
  { path: '/stockpage', component: StockPage } // ✅ already added route
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
