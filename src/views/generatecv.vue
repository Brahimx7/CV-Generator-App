<script setup>
import { useRouter } from 'vue-router'
import { useInfo } from '../stores/userinfo.js'
import {onMounted , ref } from 'vue'
import t1 from '../Templates/template1.vue'
import t2 from '../Templates/template2.vue'
import t3 from '../Templates/template3.vue'
import t4 from '../Templates/template4.vue'
import t5 from '../Templates/template5.vue'
import t6 from '../Templates/template6.vue'
import t7 from '../Templates/template7.vue'
import t8 from '../Templates/template8.vue'
import t9 from '../Templates/template9.vue'

import t1pdf from '../Templatespdf/Template1pdf.vue'
import t2pdf from '../Templatespdf/Template2pdf.vue'
import t3pdf from '../Templatespdf/Template3pdf.vue'
import t4pdf from '../Templatespdf/Template4pdf.vue'
import t5pdf from '../Templatespdf/Template5pdf.vue'
import t6pdf from '../Templatespdf/Template6pdf.vue'
import t7pdf from '../Templatespdf/Template7pdf.vue'
import t8pdf from '../Templatespdf/Template8pdf.vue'
import t9pdf from '../Templatespdf/Template9pdf.vue'

const templates = {
    t1,
    t2,
    t3,
    t4,
    t5,
    t6,
    t7,
    t8,
    t9
}
import { useTemplate } from '../stores/template'
const templateStore = useTemplate()


const usernameinput = ref(null)

onMounted(() => {
usernameinput.value.focus()
})


const use =useInfo()

import { jsPDF } from "jspdf"
import html2canvas from "html2canvas"

const pdfResume = ref(null)

const pdfTemplates = {
    t1: t1pdf,
    t2: t2pdf,
    t3: t3pdf,
    t4: t4pdf,
    t5: t5pdf,
    t6: t6pdf,
    t7: t7pdf,
    t8: t8pdf,
    t9: t9pdf
  
}


const downloadPDF = async () => {
  const element = pdfResume.value

  if (!element) return

  const canvas = await html2canvas(element, {
    scale: 3,
    useCORS: true,
    backgroundColor: "#ffffff"
  })

  const imgData = canvas.toDataURL("image/png")

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  })

  const pdfWidth = pdf.internal.pageSize.getWidth()
  const pdfHeight = pdf.internal.pageSize.getHeight()

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight)

  pdf.save("ResumeCraft.pdf")
}
</script>
<template>
   <div class="name"> <h2 id="webname"><RouterLink to="/">ResumeCraft  </RouterLink></h2>  </div>
  
  
<div class="evr">

    <div class="middle">
      <form class="formulaire" @submit.prevent>
          <fieldset>
           <legend>👤 Personal Information</legend>
           <label for="FullName">Full Name</label><br>
          <input type="text" id="FullName" required placeholder="Ahmed chakir" v-model="use.fullName" ref="usernameinput"><br><br>
          <label for="Profession">Profession</label><br>
          <input type="text" id="Profession" required placeholder="Computer Science Student" v-model="use.profession"><br><br>
         <label for="Email">Email</label><br>
         <input type="email" id="Email" required placeholder="ahmed39@gmail.com" v-model="use.email"><br><br>
          <label for="AddressCity">Address / City</label><br>
          <input type="text" id="AddressCity" required placeholder=" Kenitra, Morocco" v-model="use.city"><br><br>
          <label for="PN">Phone number</label><br>
          <input type="tele" id="PN" required placeholder="+212 762 728 353" v-model="use.tel"> <br><br>
        </fieldset>
        <fieldset>
              <legend>🎓 Education</legend>
                <label for="school">School / University Name</label><br>
                <input type="text" id="school" v-model="use.School"><br><br>
                <label for="degree">Degree</label><br>
                <input type="text" id="degree" v-model="use.Degree"><br><br>
                <label for="FS">Field of Study</label><br>
                <input type="text" id="FS" v-model="use.Field"><br><br>
        </fieldset>

        <fieldset>
            <legend>Objective</legend>
            <textarea v-model="use.Obj"></textarea>
        </fieldset>

          <fieldset>
                <legend>Experience</legend>
                <textarea v-model="use.Experience"></textarea>
          </fieldset>

          <fieldset>
             <legend>Skills / Languages</legend>
                <label for="technical">Technical Skills</label><br>
                <input type="text" id="technical" placeholder=" C, JavaScript, HTML, CSS, Vue.js" v-model="use.TS"><br><br>
                <label for="soft">Soft Skills</label><br>
                <input type="text" id="soft" placeholder="Teamwork, Communication, Problem Solving" v-model="use.SS"><br><br>
                <label for="lang">Languages</label><br>
                <input type="text" id="lang" placeholder="English (Intermediate), French (Intermediate)" v-model="use.Lang"><br><br>
          </fieldset>

           <fieldset>
                <legend>🚀 Projects</legend>
                <label for="Pname">Project Name</label><br>
                <input type="text" id="Pname" v-model="use.PN"><br><br>
                <label for="TU">Technologies Used</label><br>
                <input type="text" id="TU" v-model="use.TU"><br><br>
                <label for="desc">Description</label><br>
                <textarea id="desc" v-model="use.Description"></textarea>
            </fieldset>

        <button type="submit"  @click="downloadPDF">Generate My CV</button>
        <button type="reset" @click="use.reset()"">Reset</button>
      </form>
    </div>

   




     <div class="right" ref="resume" >
      <component 
            :is="templates[templateStore.selectedTemplate]"
        />
    </div>

   <div ref="pdfResume" class="pdf-wrapper">
     <component :is="pdfTemplates[templateStore.selectedTemplate]" />
     </div>
 
</div>

</template>





<style >
.pdf-wrapper {
  position: fixed;
  left: -9999px;
  top: 0;
  background: white;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', system-ui, sans-serif;
}


#webname {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(to right, #7d8796, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  width: 350px; 
  margin: 30px auto 40px auto; 
  
  display: block;
  text-align: center;
  border-bottom: 2px solid white;
  padding: 20px;
}

#webname a {
   text-decoration: none;
    color: inherit; 
    display: block;
}


.evr {
  min-height: 100vh;
  padding: 40px 20px;
  color: white;

  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 100px;
  margin-left:30px;
}




#name2 {
  font-size: 2.8rem;
  margin-top: 15px;
}









.formulaire {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.middle fieldset {
  border: none;
} 
.middle{
  max-height: 85vh;
  overflow: auto;
  background: rgba(17, 24, 39, 0.7);
  border-radius: 16px;
  padding: 25px;
}

.left::-webkit-scrollbar{
  width:6px;
}
.middle::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
}
.middle legend{
  font-size: 1.1rem;
    font-weight: bold;
    color: #3b82f6;
    padding: 0 5px;
    margin-bottom: 15px;
}
.middle label {
    font-size: 0.85rem;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    display: inline-block;
    margin-bottom: 6px;
}
.middle input,textarea{
  width: 100%;
    padding: 12px 16px;
    background: #1f2937;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    color: #e4d8d8;
    font-size: 0.95rem;
    transition: border-color 0.2s;
    margin-bottom: 15px;
}
.middle input:focus, textarea:focus {
    outline: none;
    border-color: #8b5cf6;
    box-shadow: 1px 2px hsl(258, 90%, 80%);
}
.middle button {
  padding: 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.middle button[type='submit'] {
  background: linear-gradient(to right, #9cacc7, #8b5cf6);
  color: white;
}
.middle button[type="submit"]:hover {
    opacity: 0.95;
    box-shadow: 0 4px 20px rgba(139, 92, 246, 0.3);
  
}
.middle button[type='reset'] {
  background: transparent;
  border: 1px solid #374151;
  color: white;
}
.middle button[type="reset"]:hover {
    background: rgba(189, 12, 12, 0.1);
    color: #ef4444;
    border-color: rgba(239, 68, 68, 0.2);
}


@media (max-width: 768px) {

  #webname {
    font-size: 2rem;
    width: 100%;
    margin: 20px auto;
    padding: 15px;
    border-bottom: none;
  }

  .evr {
    grid-template-columns: 1fr;
    gap: 30px;
    margin-left: 0;
    padding: 20px 15px;
  }

  .middle {
    max-height: none;
    overflow: visible;
    width: 100%;
    padding: 20px;
    border-radius: 12px;
  }

  .formulaire {
    gap: 18px;
  }

  .middle fieldset {
    width: 100%;
  }

  .middle legend {
    font-size: 1rem;
  }

  .middle label {
    font-size: .8rem;
  }

  .middle input,
  .middle textarea {
    font-size: .95rem;
    padding: 12px;
    width: 100%;
  }

  .middle textarea {
    min-height: 120px;
    resize: vertical;
  }

  .middle button {
    width: 100%;
    padding: 14px;
    font-size: 1rem;
  }

  .right {
    width: 100%;
    display: flex;
    justify-content: center;
    overflow-x: auto;
    padding-bottom: 10px;
  }

  .right > * {
    transform: scale(0.65);
    transform-origin: top center;
  }

  .pdf-wrapper {
    left: -99999px;
  }

}

</style>