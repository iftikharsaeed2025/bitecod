import { createRouter, createWebHistory } from 'vue-router'

// Main pages
import LoginPage from '../views/LoginPage.vue'
import DashboardPage from '../views/DashboardPage.vue'
import AccountsPage from '../views/AccountsPage.vue'
import CashflowPage from '../views/CashflowPage.vue'
import PurchaseDetail1 from '../views/purchasedetail/PurchaseDetail1.vue'
import PurchaseDetail2 from '../views/purchasedetail/PurchaseDetail2.vue'
import StockPage from '../views/StockPage.vue'

// ✅ Front section pages
import FrontPage from '../views/FrontPage.vue'
import CurrentStaff from '../views/front/CurrentStaff.vue'
import StaffPerformance from '../views/front/StaffPerformance.vue'
import StaffDailyReport from '../views/front/StaffDailyReport.vue'
import RMDailyReport from '../views/front/RMDailyReport.vue'

const routes = [
  { path: '/', component: LoginPage },
  { path: '/dashboard', component: DashboardPage },
  { path: '/accounts', component: AccountsPage },
  { path: '/cashflow', component: CashflowPage },
  { path: '/purchasedetail/1', component: PurchaseDetail1 },
  { path: '/purchasedetail/2', component: PurchaseDetail2 },
  { path: '/stockpage', component: StockPage },

  // ✅ Front section routes
  { path: '/front', component: FrontPage },
  { path: '/front/current-staff', component: CurrentStaff },
  { path: '/front/staff-performance', component: StaffPerformance },
  { path: '/front/staff-daily-report', component: StaffDailyReport },
  { path: '/front/rm-daily-report', component: RMDailyReport }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
