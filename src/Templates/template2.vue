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
</style>