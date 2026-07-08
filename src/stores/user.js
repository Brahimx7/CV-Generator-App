import { defineStore } from 'pinia'

import { ref } from 'vue'

export const userUsername = defineStore('user', () => {
  const username = ref('')
 
  return { username }
})