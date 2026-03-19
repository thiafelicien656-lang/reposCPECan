<script setup lang="ts">
import sideBar from "@/UI/outils/sideBar.vue";

import Profil from "@/components/user/Profil.vue";

</script>

<template>
    <div class="flex flex-row  w-full h-full">
        <div class="w-1/6  h-full nav">
            <sideBar/>
        </div>
        <div class="w-5/6  h-full p-10 ">
            <Profil/>
        </div>
    </div>
</template>

<style scoped>
    .nav{
        height:  100vh;
        box-shadow: black  0 0 10px;
    }
</style>