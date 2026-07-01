<script setup>
import { useRouter } from 'vue-router'
import {onMounted, ref } from 'vue'
import Navbar from '../components/Navbar.vue'
import { useUserStore } from '../stores/user'

const Username = ref ('')
const mail = ref ('')
const password = ref ('')
const showPassword= ref(false)

const userStore = useUserStore()
const router=useRouter()
function submitForm() {
  userStore.username = Username.value

  console.log(userStore.username)

  router.push('/')
}
const usernameinput = ref(null)
onMounted(()=>{
    usernameinput.value.focus()
})

</script>


<template>
    <Navbar />

    <div class="SU"> 
        <form class="signup-form" @submit.prevent="submitForm">
            <fieldset>
                <label for="username">Username : </label>
                <input type="text" required v-model="Username" ref="usernameinput"><br>
                <label for="email">Email:</label>
                <input type="email" required v-model="mail"><br>
                <label for="pass">Password : </label>
                <input :type="showPassword ? 'text' : 'password' " minlength="8" v-model="password">
                <label>
                <input type="checkbox" v-model="showPassword">
                Show Password
               </label><br>
                <button type="submit">Submit</button>
                <button type="reset">Reset</button>
            </fieldset>
        </form>
    </div>
</template>



<style>
body{
    background:#0f0f0f;
}

.SU{
    margin-top: 50px;
    margin-bottom: 50px;
    display:flex;
    justify-content:center;
    align-items:center;
    min-height:85vh;
    color:white;
}

.signup-form{
    width:420px;
}

fieldset{
    border:none;
    background:#151b29;
    padding:35px;
    border-radius:18px;
    box-shadow:0 10px 30px rgba(0,0,0,.45);
}

legend{
    font-size:30px;
    font-weight:bold;
    color:#7c5cff;
    margin-bottom:20px;
}

label{
    display:block;
    margin-top:18px;
    margin-bottom:8px;
    font-size:15px;
    color:#d4d4d4;
}

input[type="text"],
input[type="email"],
input[type="password"]{
    width:100%;
    padding:14px;
    border:none;
    border-radius:10px;
    background:#242d3d;
    color:white;
    font-size:16px;
    transition:.3s;
}

input:focus{
    outline:none;
    border:2px solid #5d7cff;
    box-shadow:0 0 15px rgba(93,124,255,.4);
}

input[type="checkbox"]{
    margin-right:8px;
}

button{
    width:100%;
    margin-top:18px;
    padding:14px;
    border:none;
    border-radius:10px;
    font-size:16px;
    font-weight:bold;
    cursor:pointer;
    transition:.3s;
}

button[type="submit"]{
    background:linear-gradient(90deg,#4f6cff,#7c5cff);
    color:white;
}

button[type="submit"]:hover{
    transform:translateY(-2px);
    box-shadow:0 8px 18px rgba(93,124,255,.4);
}

button[type="reset"]{
    background:#2c3444;
    color:white;
}

button[type="reset"]:hover{
    background:#3a4357;
}
</style>