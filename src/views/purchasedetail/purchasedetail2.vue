<template>
  <div class="purchase-detail-page">
    <!-- Title Section -->
    <div class="title-section">
      <h1 class="main-title">PURCHASE DETAIL</h1>
      <h3 class="date-title">1 OCT 2025</h3>
    </div>

    <!-- Summary Table (stays on the right) -->
    <div class="summary-table-wrap">
      <h4 class="summary-title">Purchaser Cash Detail</h4>
      <table class="summary-table">
        <tbody>
          <tr>
            <td>Purchaser Name</td>
            <td><input v-model="summary.name" class="summary-input" @input="saveData" /></td>
          </tr>
          <tr>
            <td>Total Cash</td>
            <td><input v-model="summary.cash" class="summary-input" @input="saveData" /></td>
          </tr>
          <tr>
            <td>Total Card</td>
            <td><input v-model="summary.card" class="summary-input" @input="saveData" /></td>
          </tr>
          <tr>
            <td>Total Balance</td>
            <td><input v-model="summary.balance" class="summary-input" @input="saveData" /></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Purchase Items Table -->
    <div class="items-table-container">
      <h4 class="items-title">Purchase Items</h4>
      <table class="items-table">
        <thead>
          <tr>
            <th>Serial</th>
            <th>Item Name</th>
            <th>Description</th>
            <th>Vendor Name</th>
            <th>Amount</th>
            <th>Evidence</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in items" :key="row.id">
            <td>{{ index + 1 }}</td>
            <td><input v-model="row.itemName" class="cell-input" @input="saveData" /></td>
            <td><input v-model="row.description" class="cell-input" @input="saveData" /></td>
            <td><input v-model="row.vendorName" class="cell-input" @input="saveData" /></td>
            <td><input v-model="row.amount" class="cell-input" @input="saveData" /></td>
            <td><input v-model="row.evidence" class="cell-input" @input="saveData" /></td>
          </tr>
        </tbody>
      </table>

      <!-- Action Buttons -->
      <div class="actions">
        <button class="add-btn" @click="addItemRow">+ Add Row</button>
        <button class="add-btn" @click="uploadImage">+ Add Image</button>
      </div>
    </div>

    <!-- Draggable & Resizable Images -->
    <div
      v-for="img in images"
      :key="img.id"
      class="draggable-image"
      :style="{ top: img.top + 'px', left: img.left + 'px', width: img.width + 'px', height: img.height + 'px' }"
      @mousedown.prevent="startDrag($event, img)"
      @dblclick="openModal(img.src)"
    >
      <div class="resize-handle" @mousedown.stop.prevent="startResize($event, img)"></div>
      <img :src="img.src" />
    </div>

    <!-- Full-Screen Modal for Viewing Images -->
    <div v-if="showModal" class="modal" @click.self="closeModal">
      <div
        class="modal-content"
        @wheel.prevent="handleZoom"
        @mousedown="startModalDrag"
        @mouseup="stopModalDrag"
        @mouseleave="stopModalDrag"
        @mousemove="handleModalDrag"
      >
        <img
          :src="selectedImage"
          class="modal-img"
          :style="{
            transform: 'scale(' + zoomLevel + ') translate(' + offsetX + 'px,' + offsetY + 'px)'
          }"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, onBeforeUnmount } from 'vue'

/* -------------------------------
   DATA
--------------------------------- */
const summary = reactive({
  name: '',
  cash: '',
  card: '',
  balance: ''
})

const items = ref([])
const images = ref([])
let nextImgId = 1

/* -------------------------------
   IMAGE MODAL STATES
--------------------------------- */
const showModal = ref(false)
const selectedImage = ref(null)
const zoomLevel = ref(1)
const offsetX = ref(0)
const offsetY = ref(0)
let isModalDragging = false
let dragStartX = 0
let dragStartY = 0

/* -------------------------------
   INIT
--------------------------------- */
const newItemRow = (id) => ({
  id,
  itemName: '',
  description: '',
  vendorName: '',
  amount: '',
  evidence: ''
})

const addItemRow = () => {
  const nextId = items.value.length + 1
  items.value.push(newItemRow(nextId))
  saveData()
}

const saveData = () => {
  localStorage.setItem('purchaseSummary', JSON.stringify(summary))
  localStorage.setItem('purchaseItems', JSON.stringify(items.value))
  localStorage.setItem('purchaseImages', JSON.stringify(images.value))
}

onMounted(() => {
  const savedSummary = localStorage.getItem('purchaseSummary')
  if (savedSummary) Object.assign(summary, JSON.parse(savedSummary))

  const savedItems = localStorage.getItem('purchaseItems')
  items.value = savedItems ? JSON.parse(savedItems) : [newItemRow(1)]

  const savedImages = localStorage.getItem('purchaseImages')
  images.value = savedImages ? JSON.parse(savedImages) : []

  window.addEventListener('keydown', handleDelete)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleDelete)
})

/* -------------------------------
   IMAGE UPLOAD & DRAG/RESIZE
--------------------------------- */
const uploadImage = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.onchange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (evt) => {
      images.value.push({
        id: nextImgId++,
        src: evt.target.result,
        top: 200,
        left: 200,
        width: 150,
        height: 150
      })
      saveData()
    }
    reader.readAsDataURL(file)
  }
  input.click()
}

let dragging = null
let resizing = null
let offsetDragX = 0
let offsetDragY = 0
let startWidth = 0
let startHeight = 0
let startX = 0
let startY = 0

const startDrag = (e, img) => {
  dragging = img
  offsetDragX = e.clientX - img.left
  offsetDragY = e.clientY - img.top
  window.addEventListener('mousemove', dragMove)
  window.addEventListener('mouseup', dragEnd)
}

const dragMove = (e) => {
  if (dragging) {
    dragging.left = e.clientX - offsetDragX
    dragging.top = e.clientY - offsetDragY
  }
  if (resizing) {
    resizing.width = startWidth + (e.clientX - startX)
    resizing.height = startHeight + (e.clientY - startY)
  }
}

const dragEnd = () => {
  dragging = null
  resizing = null
  window.removeEventListener('mousemove', dragMove)
  window.removeEventListener('mouseup', dragEnd)
  saveData()
}

const startResize = (e, img) => {
  resizing = img
  startWidth = img.width
  startHeight = img.height
  startX = e.clientX
  startY = e.clientY
  window.addEventListener('mousemove', dragMove)
  window.addEventListener('mouseup', dragEnd)
}

/* -------------------------------
   MODAL (ZOOM + DRAG)
--------------------------------- */
const openModal = (src) => {
  selectedImage.value = src
  showModal.value = true
  zoomLevel.value = 1
  offsetX.value = 0
  offsetY.value = 0
}

const closeModal = () => {
  showModal.value = false
  selectedImage.value = null
}

const handleZoom = (e) => {
  if (e.deltaY < 0) zoomLevel.value = Math.min(zoomLevel.value + 0.1, 5)
  else zoomLevel.value = Math.max(zoomLevel.value - 0.1, 0.5)
}

const startModalDrag = (e) => {
  if (zoomLevel.value > 1) {
    isModalDragging = true
    dragStartX = e.clientX - offsetX.value
    dragStartY = e.clientY - offsetY.value
  }
}

const stopModalDrag = () => {
  isModalDragging = false
}

const handleModalDrag = (e) => {
  if (isModalDragging) {
    offsetX.value = e.clientX - dragStartX
    offsetY.value = e.clientY - dragStartY
  }
}

/* -------------------------------
   DELETE IMAGE WITH KEYBOARD
--------------------------------- */
const handleDelete = (e) => {
  if (e.key === 'Delete' && images.value.length) {
    images.value.pop()
    saveData()
  }
}
</script>

<style scoped>
.purchase-detail-page {
  width: 100vw;
  min-height: 100vh;
  background: linear-gradient(135deg, #1b1b2f, #2c2c42, #3a3a60, #4b4b7d);
  color: #fff;
  font-family: "Roboto", sans-serif;
  position: relative;
}

/* Title Section */
.title-section {
  text-align: center;
  margin-top: 40px;
}

.main-title {
  font-size: 4rem;
  font-weight: 900;
  background: linear-gradient(90deg, #ffd600, #fff700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.date-title {
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(90deg, #ffd600, #fff700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-top: 10px;
}

/* Summary Table (Right side) */
.summary-table-wrap {
  position: absolute;
  top: 150px;
  right: 50px;
  text-align: center;
}

.summary-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 10px;
  background: linear-gradient(90deg, #ffd600, #fff700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.summary-table {
  border-collapse: collapse;
  background: linear-gradient(135deg, #2c2c42, #353555, #3d3d6e, #48488a);
  border-radius: 8px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.3);
}

.summary-table td {
  padding: 12px 20px;
  font-weight: 600;
}

.summary-input {
  width: 100%;
  border: none;
  background: rgba(255, 255, 255, 0.05);
  text-align: center;
  font-weight: 600;
  color: #fff;
}

/* Items Table */
.items-table-container {
  margin-top: 220px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.items-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 15px;
  background: linear-gradient(90deg, #ffd600, #fff700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.items-table {
  border-collapse: collapse;
  background: linear-gradient(135deg, #2c2c42, #353555, #3d3d6e, #48488a);
  border-radius: 8px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.3);
  min-width: 70%;
}

.items-table th,
.items-table td {
  padding: 12px 15px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.cell-input {
  width: 100%;
  border: none;
  background: rgba(255, 255, 255, 0.05);
  text-align: center;
  font-weight: 600;
  color: #fff;
  padding: 4px;
}

/* Action Buttons */
.actions {
  margin-top: 15px;
}

.add-btn {
  padding: 8px 15px;
  font-weight: 700;
  border: none;
  border-radius: 6px;
  background-color: #00bcd4;
  color: #042;
  cursor: pointer;
  margin: 5px;
}

/* Draggable Images */
.draggable-image {
  position: absolute;
  cursor: move;
  border: 2px dashed #fff;
}

.draggable-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.resize-handle {
  width: 12px;
  height: 12px;
  background: #00ffff;
  border: 2px solid #fff;
  position: absolute;
  right: 0;
  bottom: 0;
  cursor: se-resize;
}

/* Full-Screen Modal */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 9999;
}

.modal-content {
  max-width: 90%;
  max-height: 90%;
  overflow: auto;
  cursor: grab;
}

.modal-content:active {
  cursor: grabbing;
}

.modal-img {
  display: block;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.1s ease;
}
</style>
