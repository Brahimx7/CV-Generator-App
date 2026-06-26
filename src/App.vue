<script setup>
import { ref } from 'vue'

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
  <nav class="nav">
<h2 id="name">ResumeCraft</h2>
<ul>
  <li>Sign in</li>
  <li>Contact us</li>
</ul>
  </nav>
  <div class="evr">

    <div class="left">
      <h2>Welcome</h2>

      <h2 id="name2">
        Real-Time <br />
        CV Generator
      </h2>

      <p>
        A website that can help you build your professional identity with a
        powerful portfolio and CV generator.
      </p>
    </div>

    
    <div class="middle">
      <form class="formulaire" @submit.prevent><!--Prevent the browser's default form submission behavior equal to preventdefault()-->
          <fieldset>
           <legend>Personal Information</legend>
           <label for="FullName">Full Name</label><br>
          <input type="text" id="FullName" required placeholder="Ahmed chakir" v-model="fullName"><br><br>
          <label for="Profession">Profession</label><br>
          <input type="text" id="Profession" required placeholder="Computer Science Student" v-model="profession"><br><br>
         <label for="Email">Email</label><br>
         <input type="email" id="Email" required placeholder="ahmed39@gmail.com" v-model="email"><br><br>
          <label for="AddressCity">Address / City</label><br>
          <input type="text" id="AddressCity" required placeholder=" Kenitra, Morocco" v-model="city"><br><br>
          <label for="PN">Phone number</label><br>
          <input type="tele" id="PN" required placeholder="+212 762 728 353" v-model="tel"> <br><br>
        </fieldset>
        <fieldset>
              <legend>Education</legend>
                <label for="school">School / University Name</label><br>
                <input type="text" id="school" v-model="School"><br><br>
                <label for="degree">Degree</label><br>
                <input type="text" id="degree" v-model="Degree"><br><br>
                <label for="FS">Field of Study</label><br>
                <input type="text" id="FS" v-model="Field"><br><br>
        </fieldset>

        <fieldset>
            <legend>Objective</legend>
            <textarea v-model="Obj"></textarea>
        </fieldset>

          <fieldset>
                <legend>Experience</legend>
                <textarea v-model="Experience"></textarea>
          </fieldset>

          <fieldset>
             <legend>Skills / Languages</legend>
                <label for="technical">Technical Skills</label><br>
                <input type="text" id="technical" placeholder=" C, JavaScript, HTML, CSS, Vue.js" v-model="TS"><br><br>
                <label for="soft">Soft Skills</label><br>
                <input type="text" id="soft" placeholder="Teamwork, Communication, Problem Solving" v-model="SS"><br><br>
                <label for="lang">Languages</label><br>
                <input type="text" id="lang" placeholder="English (Intermediate), French (Intermediate)" v-model="Lang"><br><br>
          </fieldset>

           <fieldset>
                <legend>Projects</legend>
                <label for="Pname">Project Name</label><br>
                <input type="text" id="Pname" v-model="PN"><br><br>
                <label for="TU">Technologies Used</label><br>
                <input type="text" id="TU" v-model="TU"><br><br>
                <label for="desc">Description</label><br>
                <textarea id="desc" v-model="Description"></textarea>
            </fieldset>

        <button type="submit">Generate My CV</button>
        <button type="reset" @click="reset">Reset</button>
      </form>
    </div>

   




<div class="right">
   <h2 class="cv-name">
  {{ fullName || "Sarah Johnson" }}
</h2>

    <div class="cv-body">

        <div class="r1">
            <h2>CONTACT</h2>
           <p><strong> Address / City </strong></p>
            <p>
              {{ city || "Rabat, Morocco" }}
                
            </p>

             <p><strong>  Phone Number </strong></p>
            <p>
               {{tel || "+212 612 345 678" }}
                
            </p>

             <p><strong>  Email</strong></p>
            <p>
               {{ email || "sarahj@gmail.com" }}
                
            </p>

            <h2>SKILLS</h2>
             
            <p><strong>Technical Skills</strong></p>
            <p>
                
                {{ TS || "HTML, CSS, JavaScript, Vue.js, Git, GitHub" }}
                
            </p>

            <p><strong>Soft Skills</strong></p>
            <p>
                
                 {{ SS || "Teamwork, Communication, Problem Solving, Time Management, Adaptability" }}
                
            </p>

            <h2>LANGUAGES</h2>

            <p>
                {{ Lang || "Arabic (Native), English (Advanced), French (Intermediate)" }}
                
            </p>
        </div>

        <div class="r2">
            <h2>OBJECTIVE</h2>

           <p>
                  {{
                    Obj ||
                        'Motivated ' +
                                      (profession || 'Computer Science Student') +
                                                                                  ' seeking a front-end development position where I can apply my programming skills and contribute to innovative web applications while continuing to grow professionally.'
                  }}
</p>

            <h2>EDUCATION</h2>

            <p><strong>School / University Name:</strong></p>
            <p>
                {{ School || " Mohammed V University" }}
                
            </p>

            <p><strong>Degree:</strong></p>
            <p>
               {{Degree || " Bachelor's Degree" }}
                
            </p>

            <p><strong>Field of Study:</strong></p>
            <p>
               {{ Field || " Computer Science" }}
                
            </p>

            <h2>EXPERIENCE</h2>

            <p>
                    {{
    Experience ||
    "Front-End Development Intern - TechSolutions Morocco Developed responsive web pages using HTML, CSS, and JavaScript. Collaborated with designers to improve user experience. Fixed bugs and optimized website performance. Participated in daily team meetings and code reviews."
                }}</p>

            <h2>PROJECTS</h2>

            <p><strong>Project Name:</strong> </p>
            <p>
                
                {{ PN || "Online CV Generator" }}
            </p>

            <p><strong>Technologies Used:</strong></p>
            <p>
               {{ TU || " HTML, CSS, JavaScript" }}
                
            </p>

            <p>
               {{ Description || " Developed a web application that allows users to create professional   CVs by filling out a form and exporting the generated CV as a PDF document." }}
                
            </p>
        </div>

    </div>
</div>

</div>
  

</template>







<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', system-ui, sans-serif;
}

.nav{
  display: flex;
  justify-content: space-between;
  align-items: center;
   padding: 18px 50px;
  background: rgba(15, 15, 15, 0.95);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
.nav ul {
    display: flex;
    gap: 35px;

    list-style: none;

}

.nav ul li{
  background: linear-gradient(to right, hsl(240, 100%, 50%),hsl(240, 100%, 30%));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 30px;
  font-weight: bold;
  cursor: pointer;
  padding: 10px;
}
.nav ul li:hover{
  opacity: 0.95;
  box-shadow: 0px 4px 20px hsl(0, 0%, 20%);
  
}
body{
  background-color: hsl(0, 0%, 5%);
}

.evr {
  min-height: 100vh;
  padding: 40px 20px;
  color: white;

  display: grid;
  grid-template-columns: 1fr 1.2fr 1.3fr;
  gap: 30px;
}

.left p {
  margin-top: 20px;
  color: #9ca3af;
}

#name {
  font-size: 1.8rem;
  font-weight: 800;
  background: linear-gradient(to right, #7d8796, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 40px;
}

#name2 {
  font-size: 2.8rem;
  margin-top: 15px;
}




.right {
  background: black;
  border-radius: 12px;
  
}

.cv-name {
  text-align: center;
  color: white;
  padding: 20px;
  font-size: 25px;
}

.cv-body {
  display: flex;
}

.r1 {
  width: 35%;
  background: #333;
  padding: 20px;
}
.r1 p{
     overflow-wrap: break-word;
    word-break: break-word;
}
.r2 {
  width: 65%;
  padding: 20px;
}
.r2 p{
    overflow-wrap: break-word;
    word-break: break-word;
}

.right h2:not(.cv-name) {
  color: #b3c5ec;
  margin-bottom: 10px;
  font-size: 20px;
}

.right p {
  margin-bottom: 15px;
  color: white;
  font-size: 15px;
}

.right ul {
    padding-left: 16px;
    margin-bottom: 14px;
}

.right li {
    font-size: 0.85rem;
    color: #eaecee;
    margin-bottom: 6px;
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

.middle::-webkit-scrollbar{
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


</style>