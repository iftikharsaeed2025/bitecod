<template>
  <div class="staff-page">
    <h1 class="main-title">TOPNOTCH STAFF</h1>

    <!-- EXECUTIVE STAFF -->
    <section class="staff-section">
      <h2 class="section-title">EXECUTIVE STAFF</h2>
      <div class="heading-line"></div>
      <div
        v-for="(row, rIndex) in chunkArray(executiveStaff, 4)"
        :key="'exec-row-' + rIndex"
        class="staff-row-wrapper"
      >
        <div class="connector-line"></div>
        <div class="staff-row">
          <div
            v-for="(member, i) in row"
            :key="'exec-' + rIndex + '-' + i"
            class="staff-card"
            :style="{ borderColor: borderColors[(rIndex * 4 + i) % borderColors.length] }"
          >
            <div class="card-content">
              <div class="info">
                <h3>{{ member.designation }}</h3>
                <p><strong>Name:</strong> {{ member.name }}</p>
                <p><strong>ID No:</strong> {{ member.id }}</p>
                <p><strong>Joining Date:</strong> {{ member.joinDate }}</p>
                <p><strong>Salary:</strong> {{ member.salary }}</p>
              </div>
              <img :src="member.photo" alt="avatar" class="avatar" />

              <!-- Status badge (only one shown per card) -->
              <div class="status-badge" :class="member.status">
                <span class="status-dot"></span>
                <span class="status-text">{{ member.status === 'present' ? 'On Duty' : 'Absent' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FRONT STAFF -->
    <section class="staff-section">
      <h2 class="section-title">FRONT STAFF</h2>
      <div class="heading-line"></div>
      <div
        v-for="(row, rIndex) in chunkArray(frontStaff, 4)"
        :key="'front-row-' + rIndex"
        class="staff-row-wrapper"
      >
        <div class="connector-line"></div>
        <div class="staff-row">
          <div
            v-for="(member, i) in row"
            :key="'front-' + rIndex + '-' + i"
            class="staff-card"
            :style="{ borderColor: borderColors[(rIndex * 4 + i) % borderColors.length] }"
          >
            <div class="card-content">
              <div class="info">
                <h3>{{ member.designation }}</h3>
                <p><strong>Name:</strong> {{ member.name }}</p>
                <p><strong>ID No:</strong> {{ member.id }}</p>
                <p><strong>Joining Date:</strong> {{ member.joinDate }}</p>
                <p><strong>Salary:</strong> {{ member.salary }}</p>
              </div>
              <img :src="member.photo" alt="avatar" class="avatar" />

              <!-- Status badge -->
              <div class="status-badge" :class="member.status">
                <span class="status-dot"></span>
                <span class="status-text">{{ member.status === 'present' ? 'On Duty' : 'Absent' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- KITCHEN STAFF -->
    <section class="staff-section">
      <h2 class="section-title">KITCHEN STAFF</h2>
      <div class="heading-line"></div>
      <div
        v-for="(row, rIndex) in chunkArray(kitchenStaff, 4)"
        :key="'kitchen-row-' + rIndex"
        class="staff-row-wrapper"
      >
        <div class="connector-line"></div>
        <div class="staff-row">
          <div
            v-for="(member, i) in row"
            :key="'kitchen-' + rIndex + '-' + i"
            class="staff-card"
            :style="{ borderColor: borderColors[(rIndex * 4 + i) % borderColors.length] }"
          >
            <div class="card-content">
              <div class="info">
                <h3>{{ member.designation }}</h3>
                <p><strong>Name:</strong> {{ member.name }}</p>
                <p><strong>ID No:</strong> {{ member.id }}</p>
                <p><strong>Joining Date:</strong> {{ member.joinDate }}</p>
                <p><strong>Salary:</strong> {{ member.salary }}</p>
              </div>
              <img :src="member.photo" alt="avatar" class="avatar" />

              <!-- Status badge -->
              <div class="status-badge" :class="member.status">
                <span class="status-dot"></span>
                <span class="status-text">{{ member.status === 'present' ? 'On Duty' : 'Absent' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- OTHER STAFF -->
    <section class="staff-section">
      <h2 class="section-title">OTHER STAFF</h2>
      <div class="heading-line"></div>
      <div
        v-for="(row, rIndex) in chunkArray(otherStaff, 4)"
        :key="'other-row-' + rIndex"
        class="staff-row-wrapper"
      >
        <div class="connector-line"></div>
        <div class="staff-row">
          <div
            v-for="(member, i) in row"
            :key="'other-' + rIndex + '-' + i"
            class="staff-card"
            :style="{ borderColor: borderColors[(rIndex * 4 + i) % borderColors.length] }"
          >
            <div class="card-content">
              <div class="info">
                <h3>{{ member.designation }}</h3>
                <p><strong>Name:</strong> {{ member.name }}</p>
                <p><strong>ID No:</strong> {{ member.id }}</p>
                <p><strong>Joining Date:</strong> {{ member.joinDate }}</p>
                <p><strong>Salary:</strong> {{ member.salary }}</p>
              </div>
              <img :src="member.photo" alt="avatar" class="avatar" />

              <!-- Status badge -->
              <div class="status-badge" :class="member.status">
                <span class="status-dot"></span>
                <span class="status-text">{{ member.status === 'present' ? 'On Duty' : 'Absent' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Right-side transparent summary tabs (both tabs present) -->
    <div class="summary-tabs">
      <div class="summary-tab">
        <img src="https://cdn-icons-png.flaticon.com/512/1077/1077063.png" alt="Staff Icon" class="summary-icon" />
        <div class="summary-info">
          <p class="summary-title">TOTAL STAFF MEMBERS</p>
          <p class="summary-value">{{ totalStaffCount }}</p>
        </div>
      </div>

      <div class="summary-tab">
        <img src="https://cdn-icons-png.flaticon.com/512/1170/1170576.png" alt="Salary Icon" class="summary-icon" />
        <div class="summary-info">
          <p class="summary-title">TOTAL SALARY</p>
          <p class="summary-value">{{ formattedTotalSalary }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const borderColors = ["#3498db", "#2ecc71", "#f1c40f", "#ec4899", "#8b5cf6"];

const chunkArray = (arr, size) => {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

/* ---------- STAFF DATA (status added for every member) ---------- */
/* Executive Staff (4) */
const executiveStaff = [
  { designation: "Manager", name: "John Doe", id: "EX001", joinDate: "2020-02-15", salary: "120,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Chef", name: "CH M. KABIR", id: "EX002", joinDate: "2018-06-10", salary: "95,000 PKR", photo: "https://via.placeholder.com/60", status: "absent" },
  { designation: "Accountant", name: "AWAIS NAWAZ", id: "EX003", joinDate: "2019-03-22", salary: "80,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "System Supervisor", name: "MALIK IFTIKHAR", id: "EX004", joinDate: "2021-07-11", salary: "75,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
];

/* Front Staff (17) */
const frontStaff = [
  { designation: "Supervisor", name: "MOHAMMAD ANA", id: "FR001", joinDate: "2022-01-10", salary: "60,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Order Taker", name: "MOHAMMAD MOHIB", id: "FR002", joinDate: "2022-03-20", salary: "45,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Order Taker", name: "SYEDA KOMAL", id: "FR003", joinDate: "2022-04-05", salary: "45,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Order Taker", name: "ABDUL GHAFOOR", id: "FR004", joinDate: "2022-05-02", salary: "45,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Waiter", name: "MOHAMMAD FAIZAN", id: "FR005", joinDate: "2022-06-10", salary: "50,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Waiter", name: "NISAR AHMED", id: "FR006", joinDate: "2022-07-15", salary: "50,000 PKR", photo: "https://via.placeholder.com/60", status: "absent" },
  { designation: "Waiter", name: "NAJEEB ULLAH", id: "FR007", joinDate: "2022-08-01", salary: "50,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Guest Relation Officer", name: "SEERAT RIZWAN", id: "FR008", joinDate: "2022-09-05", salary: "55,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Cleaner", name: "RIZWAN ULLAH", id: "FR009", joinDate: "2022-10-02", salary: "35,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Cleaner", name: "ABID ULLAH", id: "FR010", joinDate: "2022-10-12", salary: "35,000 PKR", photo: "https://via.placeholder.com/60", status: "absent" },
  { designation: "Cleaner", name: "SHAHID ASHFAQ", id: "FR011", joinDate: "2022-11-01", salary: "35,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Sheesha Maker", name: "ALI IJAZ", id: "FR012", joinDate: "2022-11-10", salary: "48,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Sheesha Maker", name: "MOHAMMAD FAIZAN", id: "FR013", joinDate: "2023-01-05", salary: "48,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Sheesha Maker", name: "RASHID AWAN", id: "FR014", joinDate: "2023-02-14", salary: "48,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Sheesha Maker", name: "AQIB AMIN", id: "FR015", joinDate: "2023-03-02", salary: "48,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Cashier", name: "MOHAMMAD ARSALAN WAHEED", id: "FR016", joinDate: "2023-04-01", salary: "52,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Security Guard", name: "SHAH NAWAZ KHAN", id: "FR017", joinDate: "2023-05-10", salary: "40,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
];

/* Kitchen Staff (9) */
const kitchenStaff = [
  { designation: "Sous Chef", name: "MOHAMMAD AZAD", id: "KT001", joinDate: "2021-02-18", salary: "70,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Sous Chef", name: "SHOUKAR NAZAM", id: "KT002", joinDate: "2021-03-01", salary: "70,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Cook", name: "WASEEM AZAM", id: "KT003", joinDate: "2021-04-10", salary: "60,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Cook", name: "ARBAZ YOUSUF", id: "KT004", joinDate: "2021-05-20", salary: "60,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Cook", name: "SAJAWAL KABIR", id: "KT005", joinDate: "2021-06-12", salary: "60,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "BBQ Cook", name: "GULZAR SHAHEEN", id: "KT006", joinDate: "2021-07-01", salary: "65,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Helper", name: "MUZAMAL", id: "KT007", joinDate: "2021-08-05", salary: "35,000 PKR", photo: "https://via.placeholder.com/60", status: "absent" },
  { designation: "Dishwasher", name: "SULTAN SHAH", id: "KT008", joinDate: "2021-09-11", salary: "30,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
  { designation: "Dishwasher", name: "MOHAMMAD IKRAM", id: "KT009", joinDate: "2021-10-20", salary: "30,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
];

/* Other Staff (1) */
const otherStaff = [
  { designation: "Purchaser", name: "ALMAS", id: "OT001", joinDate: "2023-05-10", salary: "55,000 PKR", photo: "https://via.placeholder.com/60", status: "present" },
];

/* ---------- computed totals ---------- */
const allStaff = computed(() => [
  ...executiveStaff,
  ...frontStaff,
  ...kitchenStaff,
  ...otherStaff
]);

const totalStaffCount = computed(() => allStaff.value.length);

const parseSalaryToNumber = (salaryStr) => {
  if (!salaryStr) return 0;
  const digits = salaryStr.replace(/[^\d.]/g, '');
  const n = parseFloat(digits);
  return isNaN(n) ? 0 : n;
};

const totalSalaryNumber = computed(() => {
  return allStaff.value.reduce((sum, s) => sum + parseSalaryToNumber(s.salary), 0);
});

const formattedTotalSalary = computed(() => {
  const num = Math.round(totalSalaryNumber.value);
  return num.toLocaleString('en-US') + ' PKR';
});
</script>

<style scoped>
.staff-page {
  background: linear-gradient(135deg, #1a84c2, #450f50, #2768e0);
  color: #fff;
  min-height: 100vh;
  padding: 40px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  position: relative;
}

/* Title Styling */
.main-title {
  text-align: center;
  font-size: 34px;
  font-weight: bold;
  margin-bottom: 50px;
}

/* Glowing Section Heading */
.section-title {
  font-size: 26px;
  text-transform: uppercase;
  text-align: left;
  font-weight: 900;
  margin-bottom: 10px;
  letter-spacing: 1.5px;
  color: #ffffff;
  text-shadow:
    0 0 8px rgba(0, 200, 255, 0.8),
    0 0 14px rgba(50, 255, 255, 0.5),
    0 0 22px rgba(50, 150, 255, 0.6);
}

/* Line under heading */
.heading-line {
  width: 100%;
  height: 5px;
  background: rgba(255, 255, 255, 0.9);
  margin-bottom: 25px;
  border-radius: 3px;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
}

.staff-row-wrapper {
  position: relative;
  margin-bottom: 40px;
}

.connector-line {
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 5px;
  background: rgba(255, 255, 255, 0.4);
  z-index: 0;
  transform: translateY(-50%);
  border-radius: 4px;
}

.staff-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
  position: relative;
  z-index: 1;
}

/* Card styling (black inside, white text) */
.staff-card {
  background: #000;
  color: #fff;
  border: 6px solid transparent;
  border-radius: 12px;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.3);
}

.card-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 18px;
  position: relative; /* required for absolute-positioned status badge */
}

.info h3 {
  margin: 0 0 6px;
  font-size: 16px;
  font-weight: bold;
  color: #fff;
}

.info p {
  margin: 2px 0;
  font-size: 13px;
  color: #ddd;
}

.avatar {
  width: 55px;
  height: 55px;
  border-radius: 50%;
  object-fit: cover;
  margin-left: 12px;
  border: 2px solid #fff;
}

/* Status Badge */
.status-badge {
  position: absolute;
  bottom: 8px;
  right: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: bold;
  color: #fff;
  z-index: 5;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

/* Present (On Duty) - blinking green */
.status-badge.present .status-dot {
  background-color: #10b981;
  animation: blink 1.2s infinite;
}

.status-badge.present .status-text {
  color: #10b981;
}

/* Absent - steady red */
.status-badge.absent .status-dot {
  background-color: #ef4444;
}

.status-badge.absent .status-text {
  color: #ef4444;
}

@keyframes blink {
  0%, 50%, 100% { opacity: 1; }
  25%, 75% { opacity: 0.3; }
}

/* Transparent Summary Tabs */
.summary-tabs {
  position: absolute;
  right: 30px;
  top: 30px; /* moved up from 150px */
  display: flex;
  flex-direction: column;
  gap: 20px;
  z-index: 20;
}

.summary-tab {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  padding: 10px 15px;
  min-width: 230px;
  box-shadow: 0 0 12px rgba(255, 255, 255, 0.3);
}

.summary-icon {
  width: 45px;
  height: 45px;
  opacity: 0.95;
}

.summary-title {
  font-weight: bold;
  color: #fff;
  margin: 0;
  font-size: 14px;
}

.summary-value {
  font-size: 18px;
  color: #00ffff;
  font-weight: bold;
  margin: 3px 0 0 0;
}

/* responsive adjustments (keep your layout) */
@media (max-width: 1000px) {
  .staff-row {
    grid-template-columns: repeat(2, 1fr);
  }
  .summary-tabs {
    right: 12px;
    top: auto;
    bottom: 20px;
    flex-direction: row;
  }
  .summary-tab {
    min-width: 160px;
  }
}

@media (max-width: 600px) {
  .staff-row {
    grid-template-columns: 1fr;
  }
  .summary-tabs {
    display: none; /* hide on very small screens to avoid overlap */
  }
}
</style>
