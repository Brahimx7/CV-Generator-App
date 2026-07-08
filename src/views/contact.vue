<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'

</script>
<template>
  <div class="contact">
    <h2>Contact Us</h2>
    <p>Have questions or suggestions? We'd love to hear from you.</p>

    <div class="contact-info">
        <p>📧 resumecraft@gmail.com</p>
        <p>📞 +212 6 12 34 56 78</p>
        <p>📍 Rabat, Morocco</p>
    </div>

    <p class="copyright">
        © 2026 ResumeCraft. All rights reserved.
    </p>
</div>
</template>
<style >
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', system-ui, sans-serif;
}

.contact {
    width: 100%;
    margin-top: 80px;
    padding: 50px 20px;
    background: rgba(17, 24, 39, 0.9);
    border-top: 1px solid rgba(255,255,255,0.08);
    text-align: center;
    color: #d1d5db;
}

.contact h2 {
    font-size: 2rem;
    color: #8b5cf6;
    margin-bottom: 15px;
}

.contact > p {
    color: #9ca3af;
    margin-bottom: 30px;
}

.contact-info {
    display: flex;
    justify-content: center;
    gap: 50px;
    flex-wrap: wrap;
    margin-bottom: 35px;
}

.contact-info p {
    font-size: 1rem;
    color: #e5e7eb;
}

.copyright {
    font-size: 0.9rem;
    color: #6b7280;
}
</style>