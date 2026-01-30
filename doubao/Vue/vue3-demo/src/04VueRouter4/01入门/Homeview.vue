<template>
    <h2>HomewView</h2>
    <button @click="goToAbout">Go to About</button>
</template>

<script setup>
    import { useRouter } from 'vue-router';
    const router = useRouter();
    function goToAbout(){
        router.push('/about')
    }
</script>