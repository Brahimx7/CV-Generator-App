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
    display: flex;
    flex-direction: column;
}
.resume:hover{ transform:scale(1.02); }


.header { background: #d9745b; color: #fff; padding: 14px; text-align: center; }
.header h1 { font-size: 19px; margin: 0; letter-spacing: -0.5px; }
.header p { font-size: 10px; margin: 2px 0 0 0; opacity: 0.9; letter-spacing: 1px;}

.content { display: flex; flex: 1; font-size: 10px; line-height: 1.35; overflow-y: auto; box-sizing:border-box;}
.left { width: 35%; padding: 10px; background: rgba(217, 116, 91, 0.06); }
.right { width: 65%; padding: 12px; }

h3 { font-size: 10px; margin: 0 0 4px 0; color: #d9745b; font-weight: bold; border-left: 2px solid #d9745b; padding-left: 4px; }
h4 { font-size: 10px; margin: 3px 0 1px 0; font-weight: bold; }
p, ul { margin: 0 0 6px 0; padding: 0; list-style: none;color:black;font-size: 8px; }
section { margin-bottom: 8px; }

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