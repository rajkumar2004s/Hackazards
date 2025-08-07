<template>
  <div id="problemstatementsection">
    <div class="bg-gradient-to-r from-[#132545] to-[#000000] p-6">
      <div class="pt-[40px]">
        <h1
          class="prob text-center md:text-[80px] text-[70px] font-bold bg-gradient-to-r from-[#8A8DFF] to-[#E680FF] bg-clip-text text-transparent xsproblem"
        >
          Problem Statements
        </h1>
        <p class="text-center text-[#c2b9b8] font-inter text-[20px]">
          Choose your challenge, innovate, and create impactful solutions more problem statements
          might be added before the hackathon!
        </p>
      </div>

      <div class="flex justify-center pt-6 doc">
        <div
          class="flex justify-center justify-center bg-gradient-to-r from-[#4f8dff] via-[#5987de] via-[#924fff] to-[#7a09e3] md:p-4 p-5 md:rounded-full rounded-2xl text-center w-full md:w-[83%]"
        >
          <a
            href="https://docs.google.com/document/d/1yuwgeEVT6q6cUaQd-vof4ckVydK_Y1y43B4N8sKUrb8/edit?tab=t.0"
            target="_blank"
            class="font-semibold font-inter text-[16px] text-white"
          >
            The problem statement descriptions given below are in concise form. Go to the detailed
            problem statement doc to learn more.
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>

      <div class="flex flex-col items-center justify-center gap-4 pt-[70px]">
        <div v-for="(item, index) in hackathonStore.problemStatements" :key="index">
          <div
            class="problemstatement-card-1"
            :class="{ active: activeCard === index }"
            @click="toggleCard(index)"
          >
            <div class="flex justify-between flex-row">
              <div class="flex p-4">
                <div
                  class="bg-[radial-gradient(#171717,#030203)] w-full md:w-24 md:h-24 h-[70px] w-40 flex items-center justify-center rounded-[10px] p-2 mr-4 shadow-xl"
                >
                  <img :src="item.imgUrl" alt="logo" class="w-16 h-15" />
                </div>
                <div class="pl-4 pt-1">
                  <h1 class="md:text-[24px] text-sm text-[white] font-bold font-inter">
                    {{ item.title }}
                  </h1>
                  <p class="text-[#85878c] font-semibold font-inter text-[10px] md:text-[17px]">
                    {{ item.data }}
                  </p>
                </div>
              </div>
              <div>
                <i class="fa-solid fa-angle-down text-blue-500 text-2xl"></i>
              </div>
            </div>

            <div v-if="activeCard === index" class="pt-3 expand-content-1">
              <div
                class="bg-[#364254] shadow-xl rounded-[12px] w-[100%] p-3 border-[1px] m-4 border-[#02082b]"
              >
                <p class="text-[16px] text-[#2f77eb] font-inter font-bold">About this challenge:</p>
                <p class="text-white text-[10px] md:text-[17px] font-inter pt-2">
                  {{ item.challenge }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="pt-8 flex justify-center items-center p-4">
        <div
          class="bg-[#161F2F] shadow-xl rounded-[20px] md:w-[50vw] w-full md:h-[45vh] h-[65vh] p-4 flex flex-col justify-center items-center border-gray-500 border-[1px]"
        >
          <h3
            class="bg-gradient-to-r from-[#8A8DFF] to-[#E680FF] pt-2 text-center bg-clip-text text-transparent text-[30px] font-bold font-inter"
          >
            Ready to Take on the Challenge?
          </h3>
          <p class="text-center font-inter text-[#bcc2e8] pt-2 text-[16px]">
            Get all the details you need to participate in the hackathon and start building your
          </p>
          <p class="text-center font-inter text-[#bcc2e8] pt-2 text-[16px]">Solutions !!</p>
          <div class="pt-3">
            <div
              class="bg-gradient-to-r from-[#4287f5] to-[#55388f] pt-[15px] md:w-[30vw] w-full p-3 rounded-full flex justify-center items-center doc2"
            >
              <a
                href="https://docs.google.com/document/d/1yuwgeEVT6q6cUaQd-vof4ckVydK_Y1y43B4N8sKUrb8/edit?tab=t.0"
                target="_blank"
                class="text-center text-white font-inter text-md font-bold"
              >
                <i class="fa-regular fa-file"></i> View detailed problem statements
                <i class="ml-2 fa-solid fa-arrow-up-right-from-square font-normal"></i>
              </a>
            </div>
          </div>
          <div class="pt-2">
            <div
              class="bg-[#161f2f] w-[30vw] p-3 pt-[15px] m-4 rounded-full flex justify-center items-center doc02 border-[1px] border-gray-500 doc2 md:w-[30vw] w-[95%]"
            >
              <a
                href="http://127.0.0.1:5500/rk.html"
                target="_blank"
                class="text-center text-white font-inter text-[14px] font-semibold"
              >
                <i class="fa-solid fa-book-open text-[#4a208a] text-[16px] mr-1"></i>
                Participation guidelines & rules Will be updated soon..
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useHackathonStore } from '@/stores/useHackathonStore'
const hackathonStore = useHackathonStore()
const activeCard = ref(null)

const toggleCard = (index) => {
  activeCard.value = activeCard.value === index ? null : index
}
</script>

<style scoped>
.prob {
  font-weight: bold;
}
.problemstatement-card-1 {
  background-color: #161f2f;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  width: 80vw;
  padding: 12px;
  border: 1px solid #6b7280;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.problemstatement-card-1 .expand-content-1 {
  display: none;
  transition: all 0.3s ease;
}

.problemstatement-card-1.active .expand-content-1 {
  display: flex;
}

.problemstatement-card-1:hover {
  border: 1px solid rgb(12, 73, 194);
}

.doc:hover {
  transform: scale(1.03);
  transition: all 1s;
}

.doc2:hover {
  transform: scale(1.03);
  transition: all 1s;
}
</style>
