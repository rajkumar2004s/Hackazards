<template>
  <div id="themessection">
    <div class="p-8 bg-[radial-gradient(ellipse_at_top_left,_#0b1a33,_#070b13)]">
      <div class="pt-[40px]">
        <h1
          class="theme text-center text-[60px] font-bold bg-gradient-to-r from-[#8A8DFF] to-[#E680FF] bg-clip-text text-transparent"
        >
          Themes & Tracks
        </h1>
        <p class="text-center text-white font-inter text-2xl pt-4">
          Choose your path to innovation and compete for amazing prizes!
        </p>
      </div>
      <div class="pt-[45px] p-4">
        <h1 class="text-[30px] text-center text-[#6387f2] theme">Hackathon Themes</h1>
        <div class="flex justify-center">
          <div>
            <p class="text-center text-white text-[18px] font-inter pt-4">
              The problem statements will be designed around these themes. There can be multiple
              themes in a single problem statement.
            </p>
            <p class="text-center text-white text-[18px] font-inter pt-2">
              Full details will be released along with the problem statements!!
            </p>
          </div>
        </div>
      </div>

      <div
        class="md:flex md:gap-6 md:justify-center md:items-center grid grid-col-1 pt-[40px] gap-4"
      >
        <div
          class="bg-[#161F2F] shadow-xl rounded-[20px] md:w-[26vw] md:h-[50vh] h-[40vh] p-4 flex flex-col justify-center items-center border-gray-500 border-[1px] bg-img-1"
        >
          <div class="img-1 flex justify-center">
            <img
              src="https://res.cloudinary.com/dwdekki8t/image/upload/v1744861785/Screenshot_2025-04-17_091838-removebg-preview_rs4rk7.png"
              class="w-24 h-22"
            />
          </div>
          <h3 class="text-white text-[30px] font-bold font-Roboto xsai">AI/ML</h3>
          <p class="text-[#bec4d1] text-[18px] text-center p-2 font-semibold font-inter xasaides">
            Harness the power of artififcial intelligence and machine learning to solve complex
            problems and create intelligent applications.
          </p>
        </div>

        <div
          class="bg-[#161F2F] shadow-xl rounded-[20px] md:w-[26vw] md:h-[50vh] h-[40vh] md:mt-0 mt-3 p-4 flex flex-col justify-center items-center border-gray-500 border-[1px] bg-img-2"
        >
          <div class="img-2 flex justify-center">
            <img
              src="https://res.cloudinary.com/dwdekki8t/image/upload/v1744884345/Screenshot_2025-04-17_153429-removebg-preview_pbjjzm.png"
              class="w-28 h-24 xsimg1"
            />
          </div>
          <h3 class="text-white text-[30px] xsai">Web3/Blockchain</h3>
          <p class="text-[#bec4d1] text-[18px] text-center p-2 font-semibold font-inter xasaides">
            Building decentralised applications and explore blockchain technology to create
            transparent, secure, and innovative solutions.
          </p>
        </div>

        <div
          class="bg-[#161F2F] shadow-xl rounded-[20px] md:w-[26vw] md:h-[50vh] h-[40vh] p-4 md:mt-0 mt-3 flex flex-col justify-center items-center border-gray-500 border-[1px] bg-img-3"
        >
          <div class="img-3 flex justify-center">
            <img
              src="https://res.cloudinary.com/dwdekki8t/image/upload/v1744860916/Screenshot_2025-04-17_090429-removebg-preview_o5fm0w.png"
              class="w-28 h-24 xsimg1"
            />
          </div>
          <h3 class="text-white text-[30px] font-bold font-Roboto xsai text-center">
            Software Development
          </h3>
          <p class="text-[#bec4d1] text-[18px] text-center p-2 font-semibold font-inter xasaides">
            Create cutting-edge software solutions using modern frameworks and techniques to solve
            real-world challenges.
          </p>
        </div>
      </div>

      <div class="pt-[45px] p-4">
        <h1 class="text-[30px] text-center text-[#6387f2] theme">Hackathon Tracks</h1>
        <div class="flex justify-center">
          <div>
            <p class="text-center text-white text-[18px] font-inter pt-4 md:w-[1200px]">
              The problem statements will be based on these tracks+ bonus points for choosing
              specific tracks. Full detila will be released along with the problem statements.
            </p>
          </div>
        </div>
      </div>

      <div class="grid md:flex md:flex-wrap gap-8 p-4 justify-center">
        <div
          :class="['card-1 md:w-[26vw] w-full', activeCard === index ? 'active' : '']"
          v-for="(item, index) in hackathonStore.tracks"
          :key="index"
        >
          <div class="flex p-4" @click="toggleCard(index)">
            <div
              class="relative w-16 h-16 flex items-center justify-center rounded-full p-2 border border-gray-700 shadow-md mr-[14px]"
            >
              <img :src="item.imgUrl" :alt="item.title" class="w-12 p-1" />
            </div>
            <div class="pl-4 pt-1">
              <h1 class="text-xl text-[white] font-bold font-inter">{{ item.title }}</h1>
              <p class="text-[#85878c] font-semibold font-inter text-md">
                View details <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </p>
            </div>
          </div>

          <div
            v-if="activeCard === index"
            class="pt-3 expand-content flex justify-center flex-col items-center gap-2"
          >
            <div
              class="bg-[radial-gradient(ellipse_at_top_left,_#034d61,_#040a29)] shadow-xl rounded-[12px] w-[90%] p-3 flex flex-col border-[1px] border-[#02082b] expandhover"
            >
              <p class="text-[17px] text-[#2f77eb] font-bold">Challenge description:</p>
              <p class="text-white text-[16px] font-semibold font-inter">
                {{ item.challenge }}
              </p>
            </div>
            <div
              class="bg-[radial-gradient(ellipse_at_top_left,_#10182b,_#1b0c26)] shadow-xl mt-3 rounded-[12px] w-[90%] p-3 flex flex-col border-[1px] border-[#02082b] expandhover"
            >
              <p class="text-[17px] text-[#5d07b3] font-bold">Prize:</p>
              <p class="text-white text-[16px] font-semibold font-inter">
                {{ item.prize }}
              </p>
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
.theme {
  font-weight: bold;
}
h3 {
  font-weight: bold;
}

.bg-img-1:hover {
  transform: scale(1.05);
  transition: all 1s;
  background-image: radial-gradient(#042462, #192237);
}

.img-1:hover {
  transition: all 1s;
  border: 2px dashed gray;
  width: 20vw;
  height: 15vh;
  border-radius: 20px;
  padding: 10px;
  background-image: radial-gradient(#2351b2, #142447);
}

.bg-img-2:hover {
  transform: scale(1.05);
  transition: all 1s;
  background-image: radial-gradient(#2d3d6a, #832c80);
}

.img-2:hover {
  transition: all 1s;
  border: 2px dashed gray;
  width: 20vw;
  height: 15vh;
  border-radius: 20px;
  padding: 10px;
  background-image: radial-gradient(#1d3041, #64275c);
}

.bg-img-3:hover {
  transform: scale(1.05);
  transition: all 1s;
  background-image: radial-gradient(#164141, #132b3a);
}

.img-3:hover {
  transition: all 1s;
  border: 2px dashed gray;
  width: 20vw;
  height: 15vh;
  border-radius: 20px;
  padding: 10px;
  background-image: radial-gradient(#1b1a3a, #244855);
}

.card-1 {
  background-color: #161f2f;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 12px;
  border: 1px solid #6b7280;
}

.card-1 .expand-content {
  display: none;
  transition: all 0.3s ease;
}

.card-1.active .expand-content {
  display: flex;
}

.expandhover:hover {
  transform: scale(1.05);
  transition: all 1s;
}
.card-1.active .nav-links {
  display: flex;
  flex-direction: column;
}
</style>
