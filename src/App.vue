<template>
  <div class="overflow-x-hidden w-full">
    <Navbar />
    <Home />
    <About />
    <Edition />
    <Theme />
    <Problemstatement />
    <Prize />
    <Schedule />
    <Whyparticipate />
    <Badge />
    <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Home from './components/Home.vue'
import About from './components/About.vue'
import Theme from './components/Theme.vue'
import Problemstatement from './components/Problemstatement.vue'
import Prize from './components/Prize.vue'
import Schedule from './components/Schedule.vue'
import Whyparticipate from './components/Whyparticipate.vue'
import Badge from './components/Badge.vue'
import Footer from './components/Footer.vue'
import Edition from './components/Edition.vue'
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Bree+Serif&family=Caveat:wght@400;700&family=Lobster&family=Monoton&family=Open+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Playfair+Display+SC:ital,wght@0,400;0,700;1,700&family=Playfair+Display:ital,wght@0,400;0,700;1,700&family=Roboto:ital,wght@0,400;0,700;1,400;1,700&family=Source+Sans+Pro:ital,wght@0,400;0,700;1,700&family=Work+Sans:ital,wght@0,400;0,700;1,700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Inter&display=swap');
html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', sans-serif;
}

.but:hover {
  transform: scale(1.07);
  transition: all 1s ease-in;
}

.xyz:hover {
  transform: scale(1.08);
  transition: all 0.8s;
  border: 2px solid #79c70d;
}

a:hover {
  color: linear-gradient(to right, #d8b4fe, #e879f9, #a855f7);
}

button {
  cursor: pointer;
}

.nav-card {
  background-color: #161f2f;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  width: 26vw;
  padding: 12px;
  border: 1px solid #6b7280;
}

.nav-card .nav-links {
  display: none;
  transition: all 0.3s ease;
}
button {
  outline: none !important;
}

@media (max-width: 576px) {
  .head {
    font-size: 25px !important;
  }

  .para1 {
    font-size: 20px !important;
  }

  .para2 {
    font-size: 18px !important;
    padding: 5px;
  }

  .xsjoin {
    width: 60vw !important;
    height: 10vh !important;
  }

  .xsdev {
    width: 70vw !important;
    height: 10vh !important;
  }

  .burger {
    font-size: 20px !important;
  }

  .xsnav {
    padding: 10px !important;
  }

  .xsabout {
    font-size: 30px !important;
  }

  .xshaz {
    font-size: 25px !important;
  }

  .xsnotjust {
    font-size: 30px !important;
  }

  .xspart {
    font-size: 18px !important;
  }

  .xsai {
    font-size: 20px !important;
  }

  .xasaides {
    font-size: 10px !important;
  }

  .xsimg1 {
    width: 90px !important;
    height: 60px !important;
  }

  .xsproblem {
    font-size: 35px !important;
    font-weight: bold;
  }

  .xswave {
    font-size: 10px !important;
  }

  .xshead {
    font-size: 12px !important;
  }

  .xsdec {
    font-size: 16px !important;
  }
  html,
  body,
  #app {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    height: 100vh;
    width: 100vw;
  }
}
</style>
