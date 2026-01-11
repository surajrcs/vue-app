<template>
    <div>
        <button @click="count++">Count of {{ buttonLabel }} is: {{ count }}</button>
    </div>
</template>

<script>
export default {
    name: 'ButtonCounter',
    data() {
        return {
            count: 0
        };
    },
    props: ['buttonLabel']
}
</script>

<style scoped>
button {
    padding: 8px 16px;
    font-size: 16px;
    cursor: pointer;
    margin-top: 10px;
}
</style>