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
    background:#1f2937;
    color:white;
    padding:24px 20px;
    text-align:left;
}

.header h1{
    margin:0;
    font-size:22px;
    letter-spacing:1px;
}

.header p{
    margin-top:5px;
    color:#d1d5db;
    font-size:10px;
    font-style:italic;
}


.content{
    display:flex;
}

.left{
    width:38%;
    background:#f3f4f6;
    padding:14px;
    border-right:2px solid #d6d6d6;
}

.right{
    width:62%;
    padding:15px;
}


h3{
    font-size:10px;
    color:#111827;
    margin-bottom:8px;
    padding-bottom:4px;
    border-bottom:1px solid #9ca3af;
    letter-spacing:1px;
}

h4{
    font-size:8px;
    color:#374151;
    margin:8px 0 3px;
    font-weight:bold;
}


p{
    font-size:7px;
    color:#444;
    line-height:1.6;
    margin:3px 0;
}

strong{
    color:#111;
}


ul{
    list-style:none;
    padding:0;
    margin:0;
    color: black;
}

li{
    font-size:7px;
    margin-bottom:6px;
    padding-left:10px;
    position:relative;
}

li::before{
    content:"•";
    color:#374151;
    position:absolute;
    left:0;
}

section{
    margin-bottom:15px;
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