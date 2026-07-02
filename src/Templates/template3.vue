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

.preview{
    width:320px;
    min-height:500px;
max-height:500px;
    background:#fdfcf9;
    border-radius:16px;
    overflow:hidden;
    font-family:"Segoe UI", Arial, sans-serif;
    box-shadow:0 15px 35px rgba(0,0,0,.18);
    color:#333;
}

.right{
    padding:18px;
}

.cv-name{
    margin:0;
    font-size:22px;
    font-weight:700;
    color:#1e293b;
    text-align:center;
    letter-spacing:.5px;
}

.cv-name::after{
    content:"";
    display:block;
    width:55px;
    height:3px;
    background:#2563eb;
    margin:8px auto 18px;
    border-radius:20px;
}

.cv-body{
    display:grid;
    grid-template-columns:36% 64%;
    gap:16px;
}

/* LEFT SIDE */

.r1{
    padding-right:12px;
    border-right:1px solid #d9d9d9;
}

/* RIGHT SIDE */

.r2{
    padding-left:2px;
}

h2{
    margin:0 0 8px;
    font-size:11px;
    color:#1e3a8a;
    font-weight:700;
    letter-spacing:1px;
    text-transform:uppercase;
    border-bottom:1px solid #d6d6d6;
    padding-bottom:4px;
}

p{
    margin:0 0 6px;
    font-size:7px;
    line-height:1.55;
    color:#444;
    overflow-wrap:break-word;
}

strong{
    color:#111827;
    font-size:7px;
}

.r1 h2{
    margin-top:12px;
}

.r1 h2:first-child{
    margin-top:0;
}

.r2 h2{
    margin-top:12px;
}

.r2 h2:first-child{
    margin-top:0;
}

/* Nice spacing between groups */

.r1 p:last-child,
.r2 p:last-child{
    margin-bottom:0;
}

/* Subtle paper look */

.preview{
    background:
    linear-gradient(to bottom,#ffffff,#fcfbf8);
}

/* Hover */

.preview{
    transition:.25s;
}

.preview:hover{
    transform:translateY(-5px);
}

</style>