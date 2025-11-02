<template>
  <div class="dashboard-page">
    <Sidebar />
    <TopBar />

    <main class="dashboard-content">
      <div class="tabs-wrapper">
        <div class="connector-line"></div>

        <div class="tabs">
          <!-- Current Staff -->
          <div class="tab-container">
            <router-link
              to="/front/current-staff"
              class="tab tab-blue"
              active-class="active-tab"
            >
              <UserCheck class="tab-icon" />
              <span class="tab-label">CURRENT STAFF</span>
            </router-link>
            <div class="tooltip-line blue-line"></div>
            <div class="tooltip-box blue-box">
              All Sales data, current sales item-wise and detailed sales graphs.
            </div>
          </div>

          <!-- Staff Performance -->
          <div class="tab-container">
            <router-link
              to="/front/staff-performance"
              class="tab tab-green"
              active-class="active-tab"
            >
              <BarChart2 class="tab-icon" />
              <span class="tab-label">STAFF PERFORMANCE</span>
            </router-link>
            <div class="tooltip-line green-line"></div>
            <div class="tooltip-box green-box">
              All staff data including job designation, salary, and personal information.
            </div>
          </div>

          <!-- Staff Daily Report -->
          <div class="tab-container">
            <router-link
              to="/front/staff-daily-report"
              class="tab tab-yellow"
              active-class="active-tab"
            >
              <ClipboardList class="tab-icon" />
              <span class="tab-label">STAFF DAILY REPORT</span>
            </router-link>
            <div class="tooltip-line yellow-line"></div>
            <div class="tooltip-box yellow-box">
              All data regarding store stock, monthly openings, new purchases, and issuances.
            </div>
          </div>

          <!-- RM Daily Report -->
          <div class="tab-container">
            <router-link
              to="/front/rm-daily-report"
              class="tab tab-purple"
              active-class="active-tab"
            >
              <FileText class="tab-icon" />
              <span class="tab-label">RM DAILY REPORT</span>
            </router-link>
            <div class="tooltip-line purple-line"></div>
            <div class="tooltip-box purple-box">
              All accounting data, cash flow, payments, and profit/loss sheets.
            </div>
          </div>
        </div>
      </div>

      <div class="center-area">
      </div>
    </main>
  </div>
</template>

<script>
import Sidebar from '../components/Sidebar.vue'
import TopBar from '../components/TopBar.vue'
import { UserCheck, BarChart2, ClipboardList, FileText } from 'lucide-vue-next'

export default {
  components: { Sidebar, TopBar, UserCheck, BarChart2, ClipboardList, FileText }
}
</script>

<style scoped>
.dashboard-page {
  display: flex;
  height: 100vh;
  width: 100vw;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #1a84c2, #25eefc, #2768e0);
  background-size: 200% 200%;
  animation: gradient-bg 10s ease infinite;
  position: relative;
  overflow: hidden;
}

@keyframes gradient-bg {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.dashboard-content {
  flex: 1;
  margin-left: 220px;
  margin-top: 130px;
  padding: 50px;
  color: white;
  position: relative;
}

.tabs-wrapper {
  position: relative;
  width: 100%;
}

.connector-line {
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 5px;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 3px;
  z-index: 0;
}

.tabs {
  display: flex;
  gap: 2.2in; /* previously 1.7in + 0.5in more */
  justify-content: flex-start;
  position: relative;
  z-index: 1;
}

.tab-container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.tab {
  width: 150px; /* reduced size by 0.20 inch */
  height: 80px; /* reduced height slightly */
  padding: 1rem;
  color: white;
  font-weight: 700;
  font-size: 1rem;
  text-align: center;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35);
  transition: transform 0.25s, box-shadow 0.25s;
  transform: skew(-15deg);
  border-radius: 8px;
}

.tab > * {
  transform: skew(15deg);
}

.tab:hover {
  transform: skew(-15deg) translateY(-8px) scale(1.05);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
}

.tab-icon {
  font-size: 1.8rem;
  margin-bottom: 0.3rem;
}

.tab-label {
  font-size: 1rem;
  font-weight: bold;
}

.tab-blue { background: linear-gradient(135deg, #3498db, #2980b9); }
.tab-green { background: linear-gradient(135deg, #2ecc71, #27ae60); }
.tab-yellow { background: linear-gradient(135deg, #f1c40f, #f39c12); }
.tab-purple { background: linear-gradient(135deg, #9b59b6, #8e44ad); }

.active-tab {
  outline: 3px solid #fff;
  transform: skew(-15deg) scale(1.05);
}

/* Tooltip & line animation */
.tooltip-line {
  width: 3px;
  height: 25px;
  opacity: 0;
  border-radius: 2px;
  transform: translateY(0);
  transition: all 0.3s ease;
}

.tooltip-box {
  position: absolute;
  bottom: -90px;
  left: 50%;
  transform: translateX(-50%) translateY(0);
  opacity: 0;
  visibility: hidden;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  padding: 12px 18px;
  border-radius: 12px;
  font-size: 0.9rem;
  width: 230px;
  text-align: center;
  backdrop-filter: blur(8px);
  transition: all 0.4s ease;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.25);
}

.tab-container:hover .tooltip-line {
  opacity: 1;
  transform: translateY(10px) rotate(10deg);
}

.tab-container:hover .tooltip-box {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(15px);
}

/* Colored glow per tab */
.blue-line, .blue-box { box-shadow: 0 0 8px #3498db; background: rgba(52, 152, 219, 0.15); }
.green-line, .green-box { box-shadow: 0 0 8px #2ecc71; background: rgba(46, 204, 113, 0.15); }
.yellow-line, .yellow-box { box-shadow: 0 0 8px #f1c40f; background: rgba(241, 196, 15, 0.15); }
.purple-line, .purple-box { box-shadow: 0 0 8px #9b59b6; background: rgba(155, 89, 182, 0.15); }

.center-area {
  margin-top: 80px;
  text-align: center;
}
</style>
