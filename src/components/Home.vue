<template>
  <div>
    <section class="video w-full">
      <video autoplay muted loop playsinline class="w-full h-full object-cover bg">
        <source
          src="https://res.cloudinary.com/dwdekki8t/video/upload/v1744738099/yx1f9p3oqbc16t79t9fa.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <div class="description-card">
        <h1
          class="hack pt-4 xs:text-[20px] md:text-[80px] text-[40px] w-[100vw] bg-gradient-to-r from-[white] to-[#891191] bg-clip-text text-transparent"
        >
          HACKHAZARD'S 25
        </h1>

        <p class="md:text-[35px] text-[20px] mt-4 font-semibold font-sans text-[#bbcca1] para1">
          Build in <span>INDIA</span>, for the World !!
        </p>
        <p class="md:text-[30px] text-[25px] mt-4 font-inter w-[100vw] text-[#72bbd6] para2 pt-2">
          India's largest community-run online hackathon
        </p>

        <div class="flex flex-col justify-center items-center mt-12 pt-6">
          <a href="https://discord.com/invite/z2fTnXjKMm" target="_blank">
            <div
              class="bg-[#5047EA] md:w-[16vw] w-[34vw] md:h-[8vh] h-[7vh] rounded-[10px] flex justify-center items-center part xsjoin"
            >
              <i class="fab fa-discord mr-[3px] text-[white]"></i>
              <p class="text-[#ffffff] font-semibold font-[GG Sans]">Join Discord</p>
            </div>
          </a>
          <a href="https://hackhazards25.devfolio.co/" target="_blank" class="pt-4">
            <div
              class="bg-gradient-to-r from-[#4F46E5] to-[#E4405F] mt-4 md:w-[16vw] w-[34vw] md:h-[8vh] h-[7vh] flex justify-center items-center flex rounded-[10px] part xsdev"
            >
              <img
                src="https://res.cloudinary.com/dezeyddao/image/upload/v1743195334/devfolio_logo-removebg-preview_1_iviqxc.png"
                class="w-[50px] h-[35px]"
              />
              <p class="text-[#ffffff] font-semibold font-[GG Sans] font-semibold">
                Apply with Devfolio
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
<style scoped>
.description-card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: whitesmoke;
}

.video {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.bg {
  background-size: cover;
  height: 100vh;
  width: 100vw;
}
.hack {
  font-weight: bold;
}
</style>
