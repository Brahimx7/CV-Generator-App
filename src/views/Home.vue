<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

import NavBar from '../components/NavBar.vue'
import contact from './contact.vue'
import { ref } from 'vue'
import t1 from '../Templates/template1.vue'
import t2 from '../Templates/template2.vue'
import t3 from '../Templates/template3.vue'
import t4 from '../Templates/template4.vue'
import t5 from '../Templates/template5.vue'
import t6 from '../Templates/template6.vue'
import t7 from '../Templates/template7.vue'
import t8 from '../Templates/template8.vue'
import t9 from '../Templates/template9.vue'

import { userSigned } from '../stores/user'
import { useTemplate } from '../stores/template.js'
import { useInfo } from '../stores/userinfo.js'


const userstore=useInfo()
const userStore = userSigned()


import { onMounted } from 'vue'

onMounted(() => {
  console.log(userStore.username)
  console.log(userStore.mail)
   console.log(userStore.password)
   console.log(localStorage.getItem('cvData'))
})


const template = useTemplate()

function chooseTemplate(number){
template.selectTemplate(number)
router.push('/generate')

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
        <h2>Choose a Template </h2>
        <p>Select the resume template that best matches your style and preferences.</p>
       </div>
      <div class="expll">
        <h2>Fill in your information</h2>
        <p>Enter your personal details, education, skills, projects, and experience.</p>
      </div>
       <div class="expll">
         <h2>Preview instantly</h2>
         <p>See your resume update in real time while you edit.</p>
       </div>
     <div class="expll">
         <h2>Download and apply</h2>
         <p>Generate a professional CV and start applying for opportunities with confidence.</p>
       </div>
    </div>

  <h2 class="choose">Choose your template </h2>
 




<div class="slides">

  <div class="template-card">
    <t1 class="slide" />
    
<button
    class="use-btn"
    @click="chooseTemplate('t1')">
    Use this Template
</button>    
  </div>

  <div class="template-card">
    <t2 class="slide" />
    
<button
    class="use-btn"
    @click="chooseTemplate('t2')">
    Use this Template
</button>    
  </div>

  <div class="template-card">
    <t3 class="slide" />
    
<button
    class="use-btn"
    @click="chooseTemplate('t3')">
    Use this Template
</button>    
  </div>

  <div class="template-card">
    <t4 class="slide" />
   
<button
    class="use-btn"
    @click="chooseTemplate('t4')">
    Use this Template
</button>    
  </div>

  <div class="template-card">
    <t5 class="slide" />
    
<button
    class="use-btn"
    @click="chooseTemplate('t5')">
    Use this Template
</button>    
  </div>

  <div class="template-card">
    <t6 class="slide" />
    
<button
    class="use-btn"
    @click="chooseTemplate('t6')">
    Use this Template
</button>    
  </div>

  <div class="template-card">
    <t7 class="slide" />
    
<button
    class="use-btn"
    @click="chooseTemplate('t7')">
    Use this Template
</button>   
  </div>

  <div class="template-card">
    <t8 class="slide" />
   
<button
    class="use-btn"
    @click="chooseTemplate('t8')">
    Use this Template
</button>    
  </div>

  <div class="template-card">
    <t9 class="slide" />
    
<button
    class="use-btn"
    @click="chooseTemplate('t9')">
    Use this Template
</button>    
  </div>

</div>

<div id="contact">
    <contact />
</div>

</template>

<style>

.slides{
    display:grid;
   grid-template-columns: repeat(3,1fr);
    gap: 40px;
}

.template-card {
    position: relative;
    display: inline-block;
    border-radius: 15px;
    
}





.template-card:hover .use-btn {
    opacity: 1;
}


.use-btn {
    padding: 12px 24px;
    font-size: 14px;
    border: none;
    border-radius: 8px;
    background: linear-gradient(to right,hsl(0, 0%, 50%),hsl(0, 0%, 20%));
    cursor: pointer;
    transition: 0.2s;
    width: 180px;
    position: absolute;
    left: 20%;
    top: 44%;
    opacity: 0;
    font-weight:bold;
}

.use-btn a {
    text-decoration: none;
    color: inherit; 
    display: block;
}

.use-btn:hover {
    transform: scale(1.30);
    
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
    margin-bottom: 80px;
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


@media (max-width: 768px) {

body{
    margin:0;
    overflow-x:hidden;
}

/* Hero */
.left{
    padding:40px 20px;
    text-align:center;
}

.left h2.h1{
    font-size:2.3rem;
    line-height:1.2;
}

#name2{
    font-size:1.4rem;
    padding:10px 0;
}

/* Why Choose */
.whychoose{
    grid-template-columns:1fr;
    gap:20px;
    padding:20px;
}

.reason{
    padding:20px;
}

/* How it Works */
#works{
    font-size:2rem;
}

.expl{
    grid-template-columns:1fr;
    gap:20px;
    padding:20px;
    justify-items:center;
}

.expll{
    width:100%;
    max-width:100%;
    padding:20px;
    box-sizing:border-box;
}

/* Choose Template */
.choose{
    font-size:2.2rem;
    margin-bottom:50px;
}

/* Templates */
.slides{
    grid-template-columns:1fr;
    gap:35px;
    justify-items:center;
}

.template-card{
    width:100%;
    display:flex;
    justify-content:center;
}

.slide{
    transform:scale(.8);
    transform-origin:top center;
}

/* Button */
.use-btn{
    position: absolute;
    left: 49%;
    top: 38%;
    transform:translate(-50%,-50%);
    width:130px;
    border-radius: 20px;
    opacity:1;
}

.use-btn:hover{
    transform:translate(-50%,-50%) scale(1.1);
}

#contact{
    margin-top:40px;
}

}




</style>