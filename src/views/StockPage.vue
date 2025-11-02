<template>
  <div class="dashboard-page">
    <!-- Left: Tabs and Totals -->
    <main class="dashboard-content">
      <h1>STORE INVENTORY</h1>
      <p>Welcome to the Stock section.</p>

      <div class="tabs-wrapper">
        <div class="tabs">
          <!-- Tab 1 -->
          <div class="tab-group">
            <router-link to="/store-opening-stock" class="tab tab-blue" active-class="active-tab">
              <span class="tab-icon">🏪</span>
              <span class="tab-label">STORE OPENING STOCK</span>
            </router-link>
            <div class="vertical-line"></div>
            <div class="round-tab">Total $1250</div>
          </div>

          <div class="tab-line"></div>

          <!-- Tab 2 -->
          <div class="tab-group">
            <router-link to="/purchases" class="tab tab-green" active-class="active-tab">
              <span class="tab-icon">🧾</span>
              <span class="tab-label">PURCHASES</span>
            </router-link>
            <div class="vertical-line"></div>
            <div class="round-tab">Total $850</div>
          </div>

          <div class="tab-line"></div>

          <!-- Tab 3 -->
          <div class="tab-group">
            <router-link to="/issued-stock" class="tab tab-yellow" active-class="active-tab">
              <span class="tab-icon">📤</span>
              <span class="tab-label">ISSUED STOCK</span>
            </router-link>
            <div class="vertical-line"></div>
            <div class="round-tab">Total $600</div>
          </div>

          <div class="tab-line"></div>

          <!-- Tab 4 -->
          <div class="tab-group">
            <router-link to="/current-stock" class="tab tab-red" active-class="active-tab">
              <span class="tab-icon">📦</span>
              <span class="tab-label">CURRENT STOCK</span>
            </router-link>
            <div class="vertical-line"></div>
            <div class="round-tab">Total $1500</div>
          </div>
        </div>
      </div>

      <button class="back-button" @click="$router.push('/dashboard')">
        Back to Dashboard
      </button>
    </main>

    <!-- Right: Bar Chart -->
    <div class="chart-section">
      <canvas id="stockBarChart"></canvas>
    </div>
  </div>
</template>

<script>
import { onMounted } from 'vue'
import { Chart, BarController, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend } from 'chart.js'

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend)

export default {
  name: 'StockPage',
  setup() {
    onMounted(() => {
      const ctx = document.getElementById('stockBarChart')
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Store Opening Stock', 'Purchases', 'Issued Stock', 'Current Stock'],
          datasets: [
            {
              label: 'Stock Value ($)',
              data: [1250, 850, 600, 1500],
              backgroundColor: ['#3498db', '#2ecc71', '#f1c40f', '#e74c3c'],
              borderRadius: 10,
              borderWidth: 1
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            title: {
              display: true,
              text: 'Stock Overview',
              color: '#fff',
              font: { size: 18, weight: 'bold' }
            }
          },
          scales: {
            x: { ticks: { color: '#fff', font: { weight: '600' } }, grid: { color: 'rgba(255,255,255,0.1)' } },
            y: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } }
          }
        }
      })
    })
  }
}
</script>

<style scoped>
.dashboard-page {
  display: flex;
  flex-direction: row;
  height: 100vh;
  width: 100vw;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #6a11cb, #2575fc, #06b6d4);
  background-size: 200% 200%;
  animation: gradient-bg 10s ease infinite;
  overflow: hidden;
  color: white;
}

@keyframes gradient-bg {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.dashboard-content {
  flex: 0 0 65%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 60px;
  text-align: left;
}

h1 { font-size: 2rem; margin-bottom: 10px; }
p { margin-bottom: 40px; font-size: 1rem; opacity: 0.9; }

/* Tabs with glossy effect and hover animation */
.tabs-wrapper { width: 100%; display: flex; justify-content: flex-start; }
.tabs { display: flex; align-items: flex-start; gap: 20px; flex-wrap: nowrap; }

.tab-group { display: flex; flex-direction: column; align-items: center; position: relative; }
.vertical-line { width: 4px; height: 50px; background: rgba(255,255,255,0.6); margin: 8px 0; border-radius: 3px; }
.tab-line { height: 4px; width: 80px; background: rgba(255,255,255,0.5); margin-top: 30px; border-radius: 3px; }

.tab {
  min-width: 220px;
  padding: 1.2rem 1.2rem;
  color: white;
  font-weight: 700;
  font-size: 1.2rem;
  text-align: center;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  background: linear-gradient(135deg, #3498db, #2980b9);
  box-shadow: 0 6px 20px rgba(0,0,0,0.5), 0 0 10px rgba(52,152,219,0.6);
  transition: transform 0.3s, box-shadow 0.3s, background 0.3s;
}
.tab:hover {
  transform: translateY(-8px) scale(1.05);
  box-shadow: 0 10px 30px rgba(0,0,0,0.6), 0 0 20px rgba(52,152,219,0.8);
  background: linear-gradient(135deg, #6a11cb, #2575fc);
}
.tab-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  text-shadow: 0 0 8px rgba(255,255,255,0.7);
}
.tab-label { font-size: 1.2rem; font-weight: bold; }

.tab-blue { background: linear-gradient(135deg, #3498db, #2980b9); }
.tab-green { background: linear-gradient(135deg, #2ecc71, #27ae60); }
.tab-yellow { background: linear-gradient(135deg, #f1c40f, #f39c12); }
.tab-red { background: linear-gradient(135deg, #e74c3c, #c0392b); }

.active-tab {
  outline: 3px solid #fff;
  transform: scale(1.05);
}

.round-tab {
  margin-top: 12px;
  width: 100px;
  height: 100px;
  background: rgba(255,255,255,0.15);
  border: 3px solid rgba(255,255,255,0.3);
  border-radius: 50%;
  color: #fff;
  font-weight: 700;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.5);
}

.chart-section {
  flex: 0 0 35%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30px;
}
#stockBarChart { width: 100%; height: 400px; }

.back-button {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 25px;
  background: rgba(255, 255, 255, 0.25);
  border: none;
  border-radius: 12px;
  color: white;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}
.back-button:hover { background: rgba(255, 255, 255,0.5); transform: scale(1.05); }
</style>
