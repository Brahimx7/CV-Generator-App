<script setup>
import { useRoute } from 'vue-router';

const route = useRoute()
</script>



<template>

 <nav class="nav">
<h2 id="name"><RouterLink to="/">ResumeCraft  </RouterLink></h2>
<ul>
  <li><RouterLink to="/signin">Sign In</RouterLink></li>
  <li v-if="route.path !== '/signin'"><RouterLink to="/#contact"> Contact us </RouterLink></li>

</ul>
  </nav>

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
  background: linear-gradient(to right, hsl(240, 22%, 65%),hsl(240, 25%, 37%));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 30px;
  font-weight: bold;
  cursor: pointer;
  padding: 10px;
}
.nav ul li:hover{
  opacity: 0.95;
  box-shadow: 0px 4px 20px hsl(0, 0%, 85%);
  border-radius: 6px;
}
#name {
  font-size: 1.8rem;
  font-weight: 800;
  background: linear-gradient(to right, #7d8796, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 40px;
}
#name a{
    text-decoration: none;
    color: inherit; 
    display: block;
}
li a {
   text-decoration: none;
    color: inherit; 
    display: block;
}


@media (max-width:768px){

.nav{
    padding:15px 20px;
}

#name{
    font-size:24px;
    margin-bottom:0;
   
}

.nav ul{
    gap:15px;
}

.nav ul li{
    font-size:20px;
    padding:0;
}

}

</style>