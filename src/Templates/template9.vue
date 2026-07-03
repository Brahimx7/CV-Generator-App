<script setup>

</script>

<template>
<div class="resume">

    <div class="header">
        <h1>Sarah Johnson</h1>
        <p>Front-End Developer</p>
    </div>

    <div class="content">

        <div class="left">

            <section>
                <h3>CONTACT</h3>
                 <ul>
                    <li>Rabat, Morocco</li>
                    <li>📞 +212 612 345 678</li>
                    <li>✉ sarahj@gmail.com</li>
                 </ul>
                
            </section>

            <section>
                <h3>SKILLS</h3>

                <h4>Technical Skills</h4>
                <p>HTML, CSS, JavaScript, Vue.js, Git, GitHub</p>

                <h4>Soft Skills</h4>
                <p>Communication, Teamwork, Leadership, Problem Solving</p>
            </section>

            <section>
                <h3>LANGUAGES</h3>

                <p>Arabic, English, French</p>
            </section>

        </div>

        <div class="right">

            <section>
                <h3>PROFILE</h3>

                <p>Motivated profession Computer Science Student seeking opportunities to develop professional skills while contributing to innovative projects.
                
                </p>
            </section>

            <section>
                <h3>EDUCATION</h3>

                <h4>Mohammed V University</h4>

                <p>Bachelor's Degree</p>

                <p>Computer Science</p>

            </section>

            <section>
                <h3>EXPERIENCE</h3>

                <p>Experience Front-End Development Intern - TechSolutions Morocco. Developed responsive websites using HTML, CSS and JavaScript while collaborating with designers and improving website performance.
                </p>

            </section>

            <section>

                <h3>PROJECT</h3>

                <p><strong>Name:</strong> Online CV Generator</p>

                <p><strong>Technologies:</strong> HTML, CSS, JavaScript, Vue.js</p>

                <p>
                   <strong>Description:</strong> Developed a web application that allows users to create and export professional resumes as PDF files.
    
                </p>

            </section>

        </div>

    </div>

</div>
</template>


<style scoped>
/* YOUR BASE STYLES - DO NOT CHANGE */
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

/* NEW LAYOUT & THEME */
.header { padding: 18px 14px 10px 14px; border-bottom: 3px double #1b365d; }
.header h1 { font-size: 21px; margin: 0; color: #1b365d; font-weight: bold; }
.header p { font-size: 11px; margin: 1px 0 0 0; color: #5c768d; font-weight: bold; }

.content { display: flex; flex: 1; font-size: 9.5px; line-height: 1.4; }
.left { width: 36%; padding: 12px; }
.right { width: 64%; padding: 12px; }

h3 { font-size: 10px; margin: 0 0 4px 0; color: #1b365d; font-weight: bold; text-decoration: underline; text-underline-offset: 3px; }
h4 { font-size: 9.5px; margin: 4px 0 1px 0; font-weight: bold; color: #333; }
p, ul { margin: 0 0 6px 0; padding: 0; list-style: none; color:black;}
section { margin-bottom: 10px; }
</style>