<template>
  <div id="home">
    <nav
      class="bg-gradient-to-r from-[#0d111c] to-[#010612] shadow-xl border-b border-[#b8c2d9] fixed top-0 z-50 w-full h-[12vh] p-4 flex justify-around items-center"
    >
      <div class="flex items-center">
        <div class="flex items-center mr-6">
          <img
            src="https://res.cloudinary.com/dwdekki8t/image/upload/v1754469820/d4ee9718-8691-4028-b074-74cb556c8a8c.png"
            alt="Hack Hazards"
            class="w-[25vw] md:w-[10vw] md:h-[8vh] pr-4 z-10"
          />
          <img
            src="https://res.cloudinary.com/dwdekki8t/image/upload/v1754469799/frame44_qnowhk.png"
            alt="Hack Hazards 2025 Purple Logo"
            class="w-[45vw] md:w-[14vw] md:h-[6vh] pl-2 pr-10"
          />
        </div>
        <div class="hidden md:block">
          <h1 class="text-white font-sans">Hacker registration closes in:</h1>
          <div class="flex text-white gap-2 text-center pt-2">
            <div class="bg-[#4b0082] p-1 rounded w-10 text-sm">{{ days }}d</div>
            <div class="bg-[#4b0082] p-1 rounded w-10 text-sm">
              {{ hours.toString().padStart(2, '0') }}h
            </div>
            <div class="bg-[#4b0082] p-1 rounded w-10 text-sm">
              {{ minutes.toString().padStart(2, '0') }}m
            </div>
            <div class="bg-[#4b0082] p-1 rounded w-10 text-sm">
              {{ seconds.toString().padStart(2, '0') }}s
            </div>
          </div>
        </div>
      </div>

      <div class="md:hidden" @click="toggleMenu">
        <i class="fa-solid fa-bars text-[30px] text-[#3007b8] cursor-pointer z-10"></i>
      </div>

      <div class="hidden md:flex text-white font-inter items-center space-x-5 gap-4">
        <a href="#home" class="nav">Home</a>
        <a href="#aboutsection" class="nav">About</a>
        <a href="#2024Editionsection" class="nav">2024 Edition</a>
        <a href="#themessection" class="nav">Themes</a>
        <a href="#problemstatementsection" class="nav">Problem Statement</a>
        <a href="#prizessection" class="nav">Prizes</a>
        <a href="#schedulesection" class="nav">Timeline</a>
        <a href="#badgesection" class="nav">Badges</a>
      </div>
    </nav>

    <div
      v-show="showMenu"
      class="md:hidden pt-6 fixed top-[50px] left-0 w-full z-50 transition-all duration-300 ease-in-out"
    >
      <div
        class="flex flex-col sm:flex-row justify-end font-Roboto text-white bg-gradient-to-r from-gray-900 via-black to-gray-900 font-semibold p-4 space-y-2 sm:space-y-0 sm:space-x-4"
      >
        <a href="#home" class="hover:underline" @click="closeMenu">Home</a>
        <a href="#aboutsection" class="hover:underline" @click="closeMenu">About</a>
        <a href="#2024Editionsection" class="hover:underline" @click="closeMenu">2024 Edition</a>
        <a href="#themessection" class="hover:underline" @click="closeMenu">Themes</a>
        <a href="#problemstatementsection" class="hover:underline" @click="closeMenu"
          >Problem Statement</a
        >
        <a href="#prizessection" class="hover:underline" @click="closeMenu">Prizes</a>
        <a href="#schedulesection" class="hover:underline" @click="closeMenu">Timeline</a>
        <a href="#badgesection" class="hover:underline" @click="closeMenu">Badges</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const showMenu = ref(false)

function toggleMenu() {
  showMenu.value = !showMenu.value
}
function closeMenu() {
  showMenu.value = !showMenu
}

const hackathonStartDate = new Date()
hackathonStartDate.setMonth(hackathonStartDate.getMonth() + 2)

const days = ref(0)
const hours = ref(0)
const minutes = ref(0)
const seconds = ref(0)

let intervalId

function updateCountdown() {
  const now = new Date()
  const distance = hackathonStartDate - now

  if (distance < 0) {
    clearInterval(intervalId)
    days.value = hours.value = minutes.value = seconds.value = 0
    return
  }

  days.value = Math.floor(distance / (1000 * 60 * 60 * 24))
  hours.value = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  minutes.value = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
  seconds.value = Math.floor((distance % (1000 * 60)) / 1000)
}

onMounted(() => {
  updateCountdown()
  intervalId = setInterval(updateCountdown, 1000)
})

onUnmounted(() => {
  clearInterval(intervalId)
})
</script>

<style scoped>
.nav:hover {
  text-decoration: underline;
  color: rgb(12, 104, 185);
}

.timer-box {
  padding: 13px;
  border-radius: 5px;
  font-size: 14px;
  height: 25px;
  font-family: sans-serif;
}
</style>
