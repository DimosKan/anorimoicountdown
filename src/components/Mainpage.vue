<script setup lang="ts">
import Footer from './Footer.vue'
import Header from './Header.vue'
import Counter from './Counter.vue'
import Testimonials from './Testimonials.vue'
import Musicplayer from './Musicplayer.vue'

</script>

<template>
<div class="fixed inset-0 -z-10 bg-black pointer-events-none">
  <img
    class="h-full w-full object-cover opacity-30"
    src="../assets/Anorimoi-art-3000x3000px-scaled.jpg"
    alt=""
  />
  <div class="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black"></div>
</div>
  <Header />
  <div class = "flex justify-center px-4 mb-10 sm:mb-20">
        <h1 class="font-metal font-bold tracking-wide text-amber-50 drop-shadow-blue-900 text-3xl sm:text-4xl text-center">Η (όχι και τόσο) επίσημη αντίστροφη μέτρηση</h1>
  </div>
  <div>
  </div>
  <Counter target-date="2027-01-09T20:00:00+02:00" />
      <div class = "flex justify-center px-4 mb-10 sm:mb-20">
        <h1 class="font-metal font-bold tracking-wide text-amber-50 drop-shadow-blue-900 text-3xl sm:text-4xl text-center mt-5">ANORIMOI ΓΥΡΟΒΥΖΙΟΝ TOUR 2027</h1>
  </div>
        <div class = "flex justify-center px-4 mb-10 sm:mb-20">
        <h1 class="font-metal font-bold tracking-wide text-amber-50 drop-shadow-blue-900 text-3xl sm:text-4xl text-center">Από τους βόθρους του υπόκοσμου μέχρι την σκηνή του Gagarin205, μόνο για σένα μόνο στις 09 Ιανουαρίου 2027, 8 το βράδυ ανοίγουν οι πόρτες της κωλάσεως εσύ έλα από τις 5 μπας και βρεις καλή θέση για να γευτείς τον ιδρώτα τους.</h1>
  </div>
  <Musicplayer />
  <Testimonials />
  <Footer/>

</template>
