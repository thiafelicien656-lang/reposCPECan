<script setup lang="ts">
import miniChoiComponent from '@/UI/users/miniChoiComponent.vue';

const week : string[] = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi","Samedi"];
const OpenDetermination = (day : string) : boolean=>{
    if (day == "Samedi"){
        return false;
    }
    return true;
}

</script>

<template>
    <div class="p-10">
        <div class=" h-200  grid grid-cols-3 gap-4">
            <miniChoiComponent v-for="(day, index) in week" :key="index" :Dayname="day" :Open="OpenDetermination(day)"/>
        </div>
        <button class="btn btn-primary"> Confirmer !?</button>
    </div>
</template>
    
<script>

</script>