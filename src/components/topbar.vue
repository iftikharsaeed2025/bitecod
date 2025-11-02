<template>
  <div class="topbar">
    <!-- Left: Time, Day, Weather -->
    <div class="left-section">
      <div class="time-day">{{ currentTime }}</div>
      <div class="weather">☀️ 28°C</div> <!-- Replace with real API if needed -->
    </div>

    <!-- Center: Title -->
    <div class="title">TOPNOTCH CAFE</div>

    <!-- Right: Notification and Owner -->
    <div class="right-section">
      <i class="fas fa-bell notification-icon"></i>
      <span class="owner-name">WAQAS</span>
      <button class="logout-button" @click="handleLogout">Logout</button>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'

export default {
  name: "TopBar",
  setup() {
    const router = useRouter()
    const currentTime = ref("")

    const handleLogout = () => {
      router.push('/')
    }

    // Function to update time
    const updateTime = () => {
      const now = new Date()
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
      const hours = String(now.getHours()).padStart(2, "0")
      const minutes = String(now.getMinutes()).padStart(2, "0")
      currentTime.value = `${hours}:${minutes} - ${days[now.getDay()]}`
    }

    onMounted(() => {
      updateTime()
      setInterval(updateTime, 60000) // update every minute
    })

    return { handleLogout, currentTime }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Orbitron:wght@600;700;800&family=Pacifico&display=swap');

.topbar {
  height: 130px;
  background: linear-gradient(135deg, #25eefc, #25eefc, #2768e0);
  background-size: 200% 200%;
  animation: gradient 60s ease infinite;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  margin-left: 220px;
  width: calc(100% - 220px);
  font-family: "Poppins", sans-serif;
  font-weight: 700;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  color: white;
}

.left-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  font-size: 0.95rem;
  gap: 4px;
}

.time-day { font-weight: 600; }
.weather { font-weight: 500; }

.title {
  font-family: "Poppins", sans-serif; /* classic text */
  font-size: 1.8rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-align: center;
  color: white;
  flex: 1;
  display: flex;
  justify-content: center;
}


.right-section {
  display: flex;
  align-items: center;
  gap: 15px;
}

.notification-icon {
  font-size: 1.4rem;
  cursor: pointer;
  color: white;
  transition: color 0.3s;
}
.notification-icon:hover { color: #ffcc00; }

.owner-name {
  font-family: "Orbitron", sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: white;
}

.logout-button {
  background: white;
  color: black;
  border: none;
  padding: 6px 14px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s, color 0.3s;
  font-family: "Poppins", sans-serif;
  font-weight: 700;
}
.logout-button:hover {
  background: #ff4444;
  color: white;
}

@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
</style>

<!-- FontAwesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"/>
