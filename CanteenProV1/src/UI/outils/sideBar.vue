<script setup lang="ts">
import { User } from "lucide-vue-next";
import { Calendar } from "lucide-vue-next";
import { History } from "lucide-vue-next";
import { PowerOff } from "lucide-vue-next";
</script>
<template>
    <div class="flex flex-col bg-linear-to-r  from-blue-600/90 to-blue-900 to h-full w-full ">
        <div class="h-16 mt-10 w-full flex items-center justify-center text-white text-2xl font-bold">
            Canteen Pro
        </div>

        <div class="listes flex flex-col items-center  h-full w-full gap-5 mt-10">
            <ul>
                <li>
                    <div class="h-30 w-30 bg-blue-400 flex items-center justify-center hover:bg-blue-500/50 transition-colors duration-300 active:bg-blue-950/50">
                        <User class="size-20 text-white m-auto mt-5"/>
                    </div>
                </li>
                <li>
                    <div class="h-30 w-30 bg-blue-400 mt-10 flex items-center justify-center hover:bg-blue-500/50 transition-colors duration-300 active:bg-blue-950/50  ">
                        <Calendar class="size-20 text-white m-auto mt-5"/>
                    </div>
                </li>
                <li>
                    <div class="h-30 w-30 bg-blue-400 mt-10 flex items-center justify-center hover:bg-blue-500/50 transition-colors duration-300 active:bg-blue-950/50  ">
                        <History class="size-20 text-white m-auto mt-5"/>
                    </div>
                </li>
            </ul>
        </div>

        <div class=" h-50 w-full flex items-center justify-center">
            <div
                class="h-20 w-20  bg-blue-400 mt-10 flex items-center justify-center hover:bg-blue-500/50 transition-colors duration-300 active:bg-blue-950/50  ">
                <PowerOff class="size-10 text-white m-auto mt-5" />
            </div>
        </div>
        

    </div>

</template>
<style scoped></style>