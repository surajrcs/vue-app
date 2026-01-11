<template>
    <div class="toggle-component">
        <div>Toggle Component Example</div>
        <button @click="toggle">Toggle Component</button>   
        <component :is="currentComponent"/>
    </div>
</template>

<script>
import DataStructures from './DataStructures.vue';  
import ButtonCounter from './ButtonCounter.vue';

export default {
    name: 'ToggleComponent',
    data() {
        return {
            currentComponent: 'DataStructures'
        }
    },
    components: {
        DataStructures,
        ButtonCounter,
    },
    methods: {
        toggle() {
            this.currentComponent = this.currentComponent === 'DataStructures' ? 'ButtonCounter' : 'DataStructures';
        }
    }
}
</script>

<style scoped>
.toggle-component {
    padding: 20px;
    text-align: center;
}

button {
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
}
</style>