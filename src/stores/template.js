

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTemplate = defineStore('template', () => {

    const selectedTemplate = ref(null)

    function selectTemplate(template) {
        selectedTemplate.value = template
    }

    return {
        selectedTemplate,
        selectTemplate
    }

})