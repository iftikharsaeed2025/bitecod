<template>
  <div class="dashboard-page">
    <main class="dashboard-content">
      <h1>Cash Flow</h1>
      <p>This page now has the same gradient background as Dashboard/Accounts.</p>
    </main>
  </div>
</template>

<script>
export default {
  name: 'CashFlow'
}
</script>

<style>
/* GLOBAL styles needed for gradient to fill full viewport */
html, body, #app {
  height: 100%;
  margin: 0;
  padding: 0;
}

.dashboard-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100vw;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

  /* animated gradient background */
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
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
</style>
