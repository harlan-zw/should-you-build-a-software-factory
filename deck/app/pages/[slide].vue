<script setup lang="ts">
import { useDeck } from '~/composables/useDeck'
import { useDeckKeys } from '~/composables/useDeckKeys'

const deck = useDeck('stage')
useDeckKeys(deck)
deck.normalize()
</script>

<template>
  <div class="h-screen w-screen">
    <DeckStage>
      <DeckSlide :meta="deck.current.value" :click="deck.position.value.click" footer />
    </DeckStage>
  </div>
</template>
