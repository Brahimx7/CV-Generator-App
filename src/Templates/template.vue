<script></script>
<template>


<div class="preview">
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






<style scoped>
.preview {
    display: flex;
    justify-content: center;
    padding: 20px;
    overflow: hidden;
}
.preview .right {
    transform: scale(0.45);
    transform-origin: top center;
}

.right {
  background: black;
  border-radius: 12px;
  width: 744px;
    min-height: 900px;
    margin: 20px auto;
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


</style>