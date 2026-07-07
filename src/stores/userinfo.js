import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

export const useInfo = defineStore('userInfo', () => {

    const fullName = ref('')
    const profession = ref('')
    const email = ref('')
    const city = ref('')
    const tel = ref('')
    const School = ref('')
    const Degree = ref('')
    const Field = ref('')
    const Obj = ref('')
    const Experience = ref('')
    const TS = ref('')
    const SS = ref('')
    const Lang = ref('')
    const TU = ref('')
    const Description = ref('')
    const PN = ref('')

   
    const savedData = JSON.parse(localStorage.getItem('cvData'))

    if (savedData) {
        fullName.value = savedData.fullName || ''
        profession.value = savedData.profession || ''
        email.value = savedData.email || ''
        city.value = savedData.city || ''
        tel.value = savedData.tel || ''
        School.value = savedData.School || ''
        Degree.value = savedData.Degree || ''
        Field.value = savedData.Field || ''
        Obj.value = savedData.Obj || ''
        Experience.value = savedData.Experience || ''
        TS.value = savedData.TS || ''
        SS.value = savedData.SS || ''
        Lang.value = savedData.Lang || ''
        TU.value = savedData.TU || ''
        Description.value = savedData.Description || ''
        PN.value = savedData.PN || ''
    }


    watch(
        () => ({
            fullName: fullName.value,
            profession: profession.value,
            email: email.value,
            city: city.value,
            tel: tel.value,
            School: School.value,
            Degree: Degree.value,
            Field: Field.value,
            Obj: Obj.value,
            Experience: Experience.value,
            TS: TS.value,
            SS: SS.value,
            Lang: Lang.value,
            TU: TU.value,
            Description: Description.value,
            PN: PN.value
        }),
        
        (newData) => {
            localStorage.setItem('cvData', JSON.stringify(newData))
        },
    )

    function reset() {
        fullName.value = ''
        profession.value = ''
        email.value = ''
        city.value = ''
        tel.value = ''
        School.value = ''
        Degree.value = ''
        Field.value = ''
        Obj.value = ''
        Experience.value = ''
        TS.value = ''
        SS.value = ''
        Lang.value = ''
        TU.value = ''
        Description.value = ''
        PN.value = ''

        localStorage.removeItem('cvData')
    }

    return {
        fullName,
        profession,
        email,
        city,
        tel,
        School,
        Degree,
        Field,
        Obj,
        Experience,
        TS,
        SS,
        Lang,
        TU,
        Description,
        PN,
        reset
    }
})