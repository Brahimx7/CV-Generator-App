<script setup>
import { useInfo } from '../stores/userinfo.js'
const use = useInfo()
</script>

<template>
<div class="resume">

    <div class="header">
        <h1> 
            {{ use.fullName || "Sarah Johnson" }}
        </h1>
        
        
          <p>
              {{ use.city || "Rabat, Morocco" }}
                
          </p>

    </div>

    <div class="content">

        <div class="left">

            <section>
                <h3>CONTACT</h3>
                 <ul>
                    <li>{{ use.city || "Rabat, Morocco" }}</li>
                    <li>📞 {{use.tel || "+212 612 345 678" }}</li>
                    <li>✉ {{ use.email || "sarahj@gmail.com" }}</li>
                 </ul>
                
            </section>

            <section>
                <h3>SKILLS</h3>

                <h4>Technical Skills</h4>
                <p>
                    {{ use.TS || "HTML, CSS, JavaScript, Vue.js, Git, GitHub" }}
                </p>

                <h4>Soft Skills</h4>
                <p> {{ use.SS || "Teamwork, Communication, Problem Solving, Time Management, Adaptability" }}</p>
            </section>

            <section>
                <h3>LANGUAGES</h3>

                <p>{{ use.Lang || "Arabic (Native), English (Advanced), French (Intermediate)" }}</p>
            </section>

        </div>

        <div class="right">

            <section>
                <h3>PROFILE</h3>

                <p>
                    {{
                    use.Obj ||
                        'Motivated ' +
                                      (use.profession || 'Computer Science Student') +
                                                                                  ' seeking a front-end development position where I can apply my programming skills and contribute to innovative web applications while continuing to grow professionally.'
                  }}
                
                </p>
            </section>

            <section>
                <h3>EDUCATION</h3>

                <h4> {{ use.School || " Mohammed V University" }}</h4>

                <p> {{use.Degree || " Bachelor's Degree" }}</p>

                <p>{{ use.Field || " Computer Science" }}</p>

            </section>

            <section>
                <h3>EXPERIENCE</h3>

                <p>
                      {{
                       use.Experience ||
                       "Front-End Development Intern - TechSolutions Morocco Developed responsive web pages using HTML, CSS, and JavaScript. Collaborated with designers to improve user experience. Fixed bugs and optimized website performance. Participated in daily team meetings and code reviews."
                }}
                </p>

            </section>

            <section>

                <h3>PROJECT</h3>

                <p><strong>Name:</strong>  {{ use.PN || "Online CV Generator" }}</p>

                <p><strong>Technologies:</strong>{{ use.TU || " HTML, CSS, JavaScript" }}</p>

                <p>
                   <strong>Description:</strong> 
                                  {{ use.Description || " Developed a web application that allows users to create professional   CVs by filling out a form and exporting the generated CV as a PDF document." }}
                                  
                </p>

            </section>

        </div>

    </div>

</div>
</template>


<style scoped>
.resume{
    width:320px;
     min-height:500px;
max-height:500px;
    background:#faf9f6;
    border-radius:18px;
    overflow:hidden;
    font-family:Georgia, 'Times New Roman', serif;
    color:#2d2d2d;
    box-shadow:0 15px 35px rgba(0,0,0,.18);
    transition:.3s;
}



.resume:hover{
    transform:scale(1.02);
}

.header{
    background:#2563eb;
    color:white;
    text-align:center;
    padding:18px;
}

.header h1{
    margin:0;
    font-size:18px;
}

.header p{
    margin-top:5px;
    font-size:10px;
    letter-spacing:1px;
    color: white;
    font-weight: 400px;
}

.content{
    display:flex;
}

.left{
    width:34%;
    background:hsl(220, 14%, 90%);
    padding:10px;
}

.right{
    width:66%;
    padding:10px;
}

section{
    margin-bottom:12px;
}
ul{
    display: block;
    color: black;
    font-size: 8px;
}

h3{
    color:#2563eb;
    font-size:10px;
    border-bottom:2px solid hsl(0, 0%, 60%);
    padding-bottom:3px;
    margin-bottom:6px;
}

h4{
    font-size:8px;
    margin:5px 0;
   color:#356de7;
}

p{
    font-size:7px;
    line-height:1.5;
    margin:3px 0;
    word-break:break-word;
    color: black;
}

strong{
    font-size:7px;
    color: black;
}

@media (max-width: 768px) {

  .resume {
    width: 280px;
    min-height: auto;
    max-height: none;
    transform: scale(1);
    margin: 0 auto;
  }

  .resume:hover {
    transform: scale(1);
  }

  .header {
    padding: 15px;
  }

  .header h1 {
    font-size: 20px;
  }

  .header p {
    font-size: 15px;
  }

  .content {
    display: flex;
  }

  .left {
    width: 40%;
    padding: 8px;
  }

  .right {
    width: 60%;
    padding: 8px;
    display: flex;
    flex-direction: column;
  }

  section {
    margin-bottom: 10px;
  }

  h3 {
    font-size: 13px;
    margin-bottom: 5px;
  }

  h4 {
    font-size: 13px;
  }

 
  ul {
    font-size: 6.5px;
    line-height: 1.35;
  }
 p,
  strong{
    font-size: 11px;
  }
  ul {
    padding-left: 12px;
  }
}
</style>