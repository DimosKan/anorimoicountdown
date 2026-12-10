<script setup lang="ts">

const testimonials = [
  { quote: 'Πάντοτε το \'χα όνειρο να αυτοπιπωθώ, με εμπόδιζαν οι πάνες μου γιατί ήμουνα μωρό.', name: 'Άρτουρ Σοπενχάουερ' },
  { quote: 'Άνθρωπε άκουσε με , ο Βούδας σου μιλάει μπορεί να ήμουν ήρεμος μα άλλο πια δεν πάει πάντα με κορόιδευες γιατί ήμουνα χοντρός Να δω ποιος θα γελάει τώρα που θα τον τρως!', name: 'Σιντάρτα Γκαουτάμα' },
  { quote: 'Αισθάνεσαι τη γκαντεμιά σε όλα σου τα μόρια η χειρότερη μέρα ξεκινά γκαντεμιά που δεν έχει όρια', name: 'Το μουστάκι του Φρίντριχ Νίτσε' },
  { quote: 'Το πλοίο της αγάπης μου άνοιξε πανιά και πλέει στου στομάχου σου τα γαστρικά υγρά.', name: 'Γουίλιαμ Μπλεϊκ' },
  { quote: 'Σε κάθε της πατημασιά τα ρίχτερ ήταν δέκα πότε μου δεν αντίκρισα ξανά τέτοια γυναίκα. Σε χειμερία έπεφτε Σεπτέμβρη με Απρίλιο και σαν καθόταν όρθια μου έκρυβε τον ήλιο.', name: 'Σιμόν ντε Μποβουάρ' },
]
</script>

<template>
  <section class="mb-10 sm:mb-20">
    <h2 class="font-metal font-bold tracking-wide text-amber-50 text-3xl sm:text-4xl text-center px-4 mb-6">
      Κλασικά αποφθέγματα που έκλεψαν διάφοροι φιλόσοφοι ανά τα έτη από τραγούδια των Anorimoi
    </h2>


    <div class="marquee overflow-hidden">
      <ul class="track flex w-max gap-6 py-4">
        <li v-for="(t, i) in [...testimonials, ...testimonials]" :key="i"
            :aria-hidden="i >= testimonials.length"
            class="w-72 sm:w-80 shrink-0 rounded-xl border border-[#D5AD41]/40 bg-zinc-950/80 p-5 text-white shadow-[0_0_25px_rgba(218,229,70,0.15)] transition-colors hover:border-[#ff7b02]">
          <p class="text-4xl leading-none text-[#ff7b02] font-metal" aria-hidden="true">“</p>
          <blockquote class="mt-1 text-gray-200">{{ t.quote }}</blockquote>
          <p class="mt-4 text-sm font-semibold tracking-wide text-[#D5AD41]">— {{ t.name }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.marquee {
  /* this fades the cards on edges*/
  mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
}

.track {
  animation: scroll 40s linear infinite;
}

.marquee:hover .track {
  animation-play-state: paused;
}

@keyframes scroll {
  to { transform: translateX(calc(-50% - 0.75rem)); }
}

@media (prefers-reduced-motion: reduce) {
  .track { animation: none; }
}
</style>
