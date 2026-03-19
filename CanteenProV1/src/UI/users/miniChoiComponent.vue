<script setup lang="ts">
import { ref } from 'vue';


interface Props {
    Dayname: string;
    Open: boolean;
}


const Choice = ref<boolean>(false);
const props = defineProps<Props>();


</script>

<template>

    <div :class="{'bg-blue-500 w-80 h-80 border-10 shadow-xxl': Open , 'bg-blue-800/40 w-80 h-80 border-10 shadow-xxl': !Open} " @click="Choice = true">
       <div  v-if="Open" class="items-center justify-center w-full h-full flex font-bold text-2xl text-white transition-all duration-300">
             
            
            <div v-if="!Choice" class="">
               <div class="">{{Dayname}}</div>
            </div>
            <div v-else class="flex flex-col gap-5 w-full">
               <div class="flex items-center justify-center">
                    <h2>{{ Dayname }}</h2>
                </div>
                <div class="flex flex-col w-full gap-5 px-5">
                    <div class="h-10 w-full bg-orange-400 flex justify-center items-center hover:bg-orange-500/50 transition-colors duration-300 active:bg-orange-950/50  ">
                        sakafo 1
                    </div>
                     <div class="h-10 w-full bg-green-400 flex justify-center items-center hover:bg-green-500/50 transition-colors duration-300 active:bg-green-950/50 ">
                        sakafo 2
                    </div>
                    <div class="h-10 w-full bg-violet-400 flex justify-center items-center hover:bg-violet-500/50 transition-colors duration-300 active:bg-violet-950/50 ">
                        sakafo 3
                    </div>   
                </div>
            </div>

       </div>



       <div v-else class="w-full h-full flex items-center justify-center">
            <div class="relative flex items-center justify-center h-32 w-32 group cursor-pointer">
                <div
                    class="absolute inset-0 bg-blue-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity">
                </div>

                <div
                    class="relative bg-white/20 backdrop-blur-md border border-white/30 w-16 h-12 rounded-xl shadow-2xl flex items-center justify-center">
                    <div class="w-2 h-2 bg-white/80 rounded-full shadow-[0_0_8px_white]"></div>

                    <div
                        class="absolute -top-6 left-1/2 -translate-x-1/2 w-10 h-10 border-4 border-white/40 rounded-t-full -z-10">
                    </div>
                </div>
            </div>
       </div>
    </div>

</template>

<style scoped>


</style>