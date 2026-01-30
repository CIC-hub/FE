<template>
    <h2>AboutView</h2>
    <label>
        Search: <input v-model.trim="search" maxlength="20">
    </label>
</template>

<script setup>
    import { computed } from 'vue';
    import { useRoute,useRouter } from 'vue-router';

    const route = useRoute();
    const router = useRouter();

    const search = computed({
        get() {
            return route.query.search ?? ''
        },
        set(search) {
            router.replace({ query: { search } })
        }
    })//TODO: get、set
</script>