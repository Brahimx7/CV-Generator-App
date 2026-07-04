import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useInfo = defineStore ('userInfo' ,  () => {
const fullName = ref('')
const profession = ref('')
const email = ref('')
const city = ref('')
const tel = ref('')
const School = ref('')
const Degree = ref('')
const Field = ref('')
const Obj= ref('')
const Experience = ref('')
const TS= ref('')
const SS= ref('')
const Lang= ref('')
const TU= ref('')
const Description= ref('')
const PN= ref('')

function reset(){
 fullName.value=''
 profession.value=''
 email.value=''
 city.value=''
 tel.value=''
 School.value=''
 Degree.value=''
 Field.value=''
 Obj.value=''
 Experience.value=''
 TS.value=''
 SS.value=''
 Lan.value=''
 TU.value=''
 Description.value=''
 PN.value=''

}
return {
 fullName, profession ,email ,city , tel, School, Degree, Field,  Obj, Experience , TS, SS , Lang, TU, Description, PN,
 reset 
}

}

)