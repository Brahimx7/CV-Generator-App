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
.resume {
    width: 320px;
    min-height: 500px;
    max-height: 500px;
    background: #faf9f6;
    border-radius: 18px;
    overflow: hidden;
    font-family: Georgia, 'Times New Roman', serif;
    color: #2d2d2d;
    box-shadow: 0 15px 35px rgba(0,0,0,.18);
    transition: .3s;
    
   
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
}

.resume:hover {
    transform: scale(1.02);
}


.header {
    background-color: #34495e; 
    color: #faf9f6;
    padding: 14px 16px;
    text-align: center;
}

.header h1 {
    font-size: 20px;
    margin: 0 0 2px 0;
    font-weight: 600;
    letter-spacing: 0.5px;
}

.header p {
    font-size: 11px;
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    opacity: 0.9;
    font-family: 'Courier New', Courier, monospace; 
    color: black;
}


.content {
    display: flex;
    flex: 1;
    overflow: hidden; 
    font-size: 10px;
    line-height: 1.3;
}


h3 {
    font-size: 11px;
    margin: 0 0 6px 0;
    color: #34495e;
    border-bottom: 1px solid rgba(52, 73, 94, 0.2);
    padding-bottom: 2px;
    letter-spacing: 1px;
}

h4 {
    font-size: 10px;
    margin: 4px 0 2px 0;
    color: #4f5d75;
}

p, ul {
    margin: 0 0 8px 0;
    padding: 0;
}

section {
    margin-bottom: 10px;
}


.left {
    width: 38%;
    background-color: rgba(52, 73, 94, 0.05); 
    padding: 12px;
    border-right: 1px solid rgba(0, 0, 0, 0.05);
    box-sizing: border-box;
}

.left ul {
    list-style: none;
}

.left li {
    margin-bottom: 4px;
    word-break: break-all; 
}


.right {
    width: 62%;
    padding: 12px;
    box-sizing: border-box;
    overflow-y: auto; 
}


.right p strong {
    color: #1e3955;
}
ul{
    color: black;
}
.left p{
    color: #1e3955;
}

</style>