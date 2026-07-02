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
</style>