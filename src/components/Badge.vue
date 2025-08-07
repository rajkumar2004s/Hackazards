<template>
  <div id="badgesection">
    <div
      class="min-h-screen bg-gradient-to-r from-[#0b0b0d] via-[#220842] to-[#260e42] p-6 text-white font-sans"
    >
      <h1
        class="text-center text-[50px] md:text-[62px] font-bold bg-gradient-to-r from-[#5d4ecf] to-[#13a4e8] bg-clip-text text-transparent"
      >
        Create Your Badge
      </h1>
      <p class="text-center text-[#c2b9b8] pt-2 text-[20px]">
        Generate your personalized hackathon badge and share it with the world!
      </p>

      <div class="pt-12 flex flex-col md:flex-row justify-center items-center gap-10">
        <div class="bg-[#21262b] border border-gray-500 p-6 rounded-2xl">
          <canvas ref="badgeCanvas" class="rounded" width="400" height="600"></canvas>
        </div>

        <div class="flex flex-col items-center gap-6">
          <input
            v-model="userName"
            type="text"
            placeholder="Enter Your Name"
            class="p-3 rounded-lg text-black w-[280px] md:w-[300px]"
          />

          <label
            class="cursor-pointer bg-gradient-to-r from-[#0f5cbf] to-[#732470] p-3 rounded-xl text-center w-[280px] md:w-[300px]"
          >
            <input type="file" accept="image/*" hidden @change="handleImageUpload" />
            <i class="fa-solid fa-arrow-up-from-bracket mr-2"></i> Upload Your Photo
          </label>

          <div class="flex gap-4">
            <button
              @click="downloadBadge"
              class="bg-[#0f7d2c] px-5 py-3 rounded-xl w-[130px] flex items-center justify-center gap-2"
            >
              <i class="fa-solid fa-download"></i> Download
            </button>

            <button
              @click="shareBadge"
              class="bg-[#7d0f4d] px-5 py-3 rounded-xl w-[130px] flex items-center justify-center gap-2"
            >
              <i class="fa-solid fa-share-from-square"></i> Share
            </button>
          </div>

          <p
            class="bg-[#21262b] p-4 rounded-xl text-center mt-4 text-[18px] font-caveat max-w-[300px]"
          >
            <span class="text-[#15a1d4]">Please Note:</span> There are bonus points if all your team
            members share their badges on social media. 😜
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'

const userName = ref('')
const userImage = ref(null)
const badgeCanvas = ref(null)

function drawBadge() {
  const canvas = badgeCanvas.value
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#1a1a2e'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  ctx.strokeStyle = '#13a4e8'
  ctx.lineWidth = 6
  ctx.strokeRect(0, 0, canvas.width, canvas.height)

  if (userImage.value) {
    const img = new Image()
    img.onload = () => {
      ctx.drawImage(img, 100, 60, 200, 200)
      drawText(ctx)
    }
    img.src = userImage.value
  } else {
    drawText(ctx)
  }
}

function drawText(ctx) {
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 26px Arial'
  ctx.textAlign = 'center'
  ctx.fillText(userName.value || 'Your Name', 200, 300)

  ctx.fillStyle = '#13a4e8'
  ctx.font = '20px Arial'
  ctx.fillText('Hackathon 2025', 200, 350)
}

function handleImageUpload(event) {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = () => {
      userImage.value = reader.result
    }
    reader.readAsDataURL(file)
  }
}

watch([userName, userImage], () => {
  drawBadge()
})

onMounted(() => {
  drawBadge()
})

function downloadBadge() {
  const canvas = badgeCanvas.value
  const link = document.createElement('a')
  link.download = 'badge.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
}

async function shareBadge() {
  const canvas = badgeCanvas.value
  canvas.toBlob(async (blob) => {
    const file = new File([blob], 'badge.png', { type: 'image/png' })
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: 'Hackathon Badge',
          text: 'Check out my awesome badge!',
        })
      } catch (err) {
        alert('Sharing failed.')
      }
    } else {
      alert('Sharing is not supported on this browser.')
    }
  })
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Caveat&display=swap');
h1 {
  font-weight: bold;
}
input {
  font-family: sans-serif;
  outline: none;
}
input[type='text'] {
  padding: 12px;
  background-color: #53585e;
  border: none;
  color: white;
  border-radius: 10px;
  font-size: 16px;
}
</style>
