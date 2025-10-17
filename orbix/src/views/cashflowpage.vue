<template>
  <div class="dashboard-page">
    <main class="dashboard-content">
      <h1>Cash Flow Page</h1>
      <p>This is a simple Cash Flow page. No Excel or PDF is linked yet.</p>

      <button class="back-button" @click="$router.push('/accounts')">
        Back to Accounts
      </button>
    </main>
  </div>
</template>

<script>
export default {
  name: 'CashFlowPage'
}
</script>

<style scoped>
.dashboard-page {
  display: flex;
  height: 100vh;
  width: 100vw;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #6a11cb, #2575fc, #06b6d4);
  background-size: 200% 200%;
  animation: gradient-bg 10s ease infinite;
  overflow: hidden;
}

@keyframes gradient-bg {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.dashboard-content {
  margin: 50px auto;
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
  text-align: center;
}

.back-button {
  margin-top: 20px;
  padding: 12px 25px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s, transform 0.2s;
}

.back-button:hover {
  background: rgba(255, 255, 255, 0.4);
  transform: scale(1.05);
}
</style>
