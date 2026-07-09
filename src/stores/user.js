import { defineStore } from 'pinia'

import { ref } from 'vue'

export const userSigned = defineStore('user', () => {
  const username = ref('')
  const mail = ref ('')
  const password = ref ('')
  return { username,mail,password }
})