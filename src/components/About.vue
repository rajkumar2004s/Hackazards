<template>
  <div id="aboutsection">
    <div class="bg-[#0D1320] flex min-h-screen p-4 flex-col items-center">
      <h1
        class="xsabout abouthack p-[42px] md:text-[60px] text-[50px] font-Roboto font-bold text-center bg-gradient-to-r from-[#8A8DFF] to-[#E680FF] bg-clip-text text-transparent"
      >
        About HACKHAZARDS
      </h1>

      <div class="pl-12 md:pl-0">
        <div class="pb-4">
          <div
            class="bg-[#161F2F] w-[90%] md:w-[80vw] p-[28px] shadow-xl border-[1px] border-purple-900 rounded-[30px] card1"
          >
            <p class="text-white text-center font-bold text-[25px]">
              A fully-digital 210-hour kong beginner-friendly hackathon
            </p>
          </div>
        </div>

        <div class="pb-4">
          <div
            class="bg-[#161F2F] mt-[40px] w-[90%] md:w-[80vw] p-[28px] shadow-xl rounded-[20px] card1 border-gray-500 border-[1px]"
          >
            <p class="text-white text-center font-Roboto text-[25px] xsdec">
              HACKHAZARDS is India's premier national-level hackathon,a celebration of innovation
              and technological excellence. It stands as a testament to the incredible tech talent
              flourishing across our nation, bringing together the brightest minds from every corner
              of india to forge solutions that resonate globally.
            </p>
          </div>
        </div>
      </div>
      <div class="grid md:grid-cols-2 grid-col-1 gap-8 mt-[30px]">
        <div
          v-for="item in hackathonStore.cardDetails"
          :key="item.name"
          class="bg-[#161F2F] shadow-xl rounded-[20px] p-4 flex md:w-[39vw] w-[90vw] border-gray-500 border-[1px] card1"
        >
          <img :src="item.imgUrl" class="w-26 h-24" />
          <div class="pt-[20px]">
            <h3 class="text-white text-[22px] font-bold font-Roboto">{{ item.name }}</h3>
            <p class="text-[#bec4d1] text-[18px] font-semibold">{{ item.data }}</p>
          </div>
        </div>
      </div>

      <div class="pt-6">
        <div
          class="mt-[70px] w-[80vw] p-[30px] shadow-xl rounded-[20px] border-gray-500 border-[1px]"
        >
          <p
            class="bg-gradient-to-r from-[#8A8DFF] to-[#E680FF] bg-clip-text text-transparent text-center font-Roboto font-bold text-[38px] xshaz"
          >
            HACKHAZARDS'25 celebrates India, its developers, and their spirit of innovation.
          </p>
          <p
            class="text-[50px] text-center bg-gradient-to-r from-[blue] to-[pink] bg-clip-text text-transparent rounded-[50px] card-bar"
          >
            ______
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useHackathonStore } from '@/stores/useHackathonStore'
const hackathonStore = useHackathonStore()
</script>

<style scoped>
.abouthack {
  font-weight: bold;
}
.card1:hover {
  transform: scale(1.03);
  transition: all 1s;
  border: 1px solid rgb(63, 63, 187);
}

.card2:hover {
  transform: scale(1.03);
  transition: all 1s;
  border: 1px solid rgb(179, 78, 187);
}

.card3:hover {
  transform: scale(1.03);
  transition: all 1s;
  border: 1px solid rgb(12, 68, 33);
}

.card4:hover {
  transform: scale(1.03);
  transition: all 1s;
  border: 1px solid rgb(111, 105, 13);
}

@media (max-width: 576px) {
  .small {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
}
</style>
