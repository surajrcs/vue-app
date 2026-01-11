<template>
    <div>
        <ul>
            <li>OG Array: {{ itemsArray }}</li>
            <li>Sort: {{ sort(itemsArray) }}</li>
            <li>Reverse: {{ reverse(itemsArray) }}</li>
            <li>Splice array Index - (0,3): {{ splice(itemsArray, 0, 3) }}</li>
        </ul>
    </div>
</template>

<script>

export default {
    name: 'ArrayOps',
    data() {
        return {
            itemsArray: [10, 20, 90, 200, 100]
        }
    },
    methods: {
        sort(itemsArray) { return [...itemsArray].sort((a,b) => a - b) },
        reverse(itemsArray) {return [...itemsArray].reverse()},
        splice(itemsArray) {return [...itemsArray].splice(0, 3)}
    }
}
</script>

<style scoped>
/* Add your styles here */
</style>