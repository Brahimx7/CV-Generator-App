<script setup>
import NavBar from '../components/NavBar.vue'
import { ref } from 'vue'
import t1 from '../Templates/template.vue'
import t2 from '../Templates/template copy.vue'
import t3 from '../Templates/template copy 2.vue'

import { useUserStore } from '../stores/user'

const userStore = useUserStore()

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
fullName.value = ''
profession.value = ''
email.value = ''
city.value = ''
tel.value = ''
School.value = ''
Degree.value = ''
Field.value = ''
Obj.value = ''
Experience.value ='' 
TS.value = ''
SS.value =''
Lang.value = ''
TU.value = ''
Description.value =''
PN= ''
}


</script>

<template>

     <NavBar />
 

    <div class="left">
      <h2 class="h1">Welcome {{ userStore.username  || "to ResumeCraft"}}</h2>

      <h2 id="name2">
       Build a Resume That Opens Doors
      </h2>

    </div>
    
    <div class="whychoose">
     
        <div class="reason">
            <h2>🖥️ Real-Time Preview</h2>
            <p>Watch your resume update instantly as you type. No need to refresh or regenerate your document</p>
        </div>
        <div class="reason">
            <h2>🎯 Simple & Intuitive Interface</h2>
            <p>Create your CV with an easy-to-use editor that guides you through every section.</p>
        </div>
        <div class="reason">
            <h2>📄 Professional Layouts</h2>
            <p>Generate resumes with clean, modern designs that recruiters can easily read.</p>
        </div>
        <div class="reason">
            <h2>⚡  Fast & Efficient</h2>
            <p>Build a complete resume in just a few minutes.</p>
        </div>
        <div class="reason">
            <h2>🔒 Secure Access</h2>
            <p>Sign in to save your work and continue editing whenever you want.</p>
        </div>
        <div class="reason">
            <h2>⬇️ Easy Export</h2>
            <p>Download your finished resume in a professional format ready to send to employers.</p>
        </div>
       
      </div>

    <h2 id="works">How It Works</h2>
    <div class="expl">
     <div class="expll">
        <h2>Fill in your information</h2>
        <p>Enter your personal details, education, skills, projects, and experience.</p>
     </div>
     <div class="expll">
     <h2>Preview instantly</h2>
     <p>See your resume update in real time while you edit.</p>
     </div>
     <div id="col3">
        <h2>Download and apply</h2>
        <p>Generate a professional CV and start applying for opportunities with confidence.</p>
     </div>
    </div>

  <h2 class="choose">Choose your template </h2>
  

<div class="slider">
    <div class="slides">
        <t1 class="slide"/>
        <t2 class="slide"/>
        <t3 class="slide"/>
    </div>
    <buton class="prev" @click="prevslide"><</buton>
    <button class="next" @click="nextslide">></button>

</div>



</template>

<style>
.slider{
    position: relative;
    width: 100%;
    overflow: hidden;
}
.slide{
    display: none;
    width: 100%;
}


body{
  background-color: hsl(0, 0%, 5%);
  margin-left: 10px;
}
.left{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 30px;
    color: white;
}
.left h2.h1{
    font-size: 50px;
    background: linear-gradient(to right , hsl(208, 39%, 53%),hsl(208, 39%, 18%));
     -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: bold;
}

#name2{
    font-size: 30px;
    background: linear-gradient(to left , hsl(208, 39%, 53%),hsl(208, 39%, 18%));
     -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: bold;
    padding: 10px;
}

.whychoose {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px; 
    padding: 10px;
    margin-top: 20px;
    margin-bottom: 20px;
}
.reason{
    background:linear-gradient(to right,hsl(0, 0%, 80%),hsl(0, 0%, 40%));
    border-radius: 15px;
    padding: 20px;
    cursor: pointer;
}
.reason:hover{
     transform: translateY(-8px);
    box-shadow: 0 5px 35px rgba(225, 216, 216, 0.797);
    opacity: 0.95;
}

#works{
    text-align: center;
   font-size: 1.8rem;
  font-weight: 800;
  background: linear-gradient(to right, #ffffff, #000000);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
    padding:10px;
    border-bottom: 5px solid white;
    border-width: 2px;
    margin-bottom: 20px;
    margin-top: 40px;
}
.expl{
    display: grid;
    grid-template-columns: repeat(2,1fr);
    gap: 20px;
    color: rgb(28, 17, 17);
}
#col3{
  position: relative;
  left:400px;
  background:linear-gradient(to right,hsl(0, 0%, 80%),hsl(0, 0%, 20%));
border-radius: 15px;
padding: 30px;
 cursor:pointer;
 margin-bottom: 140px;
}
#col3:hover{
     transform: translateY(-8px);
    box-shadow: 0 5px 35px rgba(225, 216, 216, 0.797);
    opacity: 0.95;
}
.expll{
    background:linear-gradient(to right,hsl(0, 0%, 80%),hsl(0, 0%, 20%));
    border-radius: 15px;
    padding: 30px;
    width: 600px;
    cursor:pointer;
    
}
.expll:hover{
     transform: translateY(-8px);
    box-shadow: 0 5px 35px rgba(225, 216, 216, 0.797);
    opacity: 0.95;
}

.choose{
      font-size: 50px;
    background: linear-gradient(to right , hsl(0, 0%, 100%),hsl(0, 0%, 0%));
     -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: bold;
    text-align: center;
    margin-bottom: 200px;
}



</style>