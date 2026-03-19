<script lang="ts">



</script>
<template>

<div class="Login flex  h-screen items-center justify-center">





    

    <div class="card-Login relative p-10 ">
           <div className="card  w-96 shadow-sm bg-white-400/50 backdrop-blur-xs p-6 rounded-lg">

                <div className="card-body">
                    <h2 className="card-title text-black font-bold">Login</h2>
                    


                    <label class="input border-0 border-b-2 border-gray-300 focus-within:border-blue-500 transition-colors duration-300 bg-transparent">
                        <svg class="h-[1em] opacity-50 text-black" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5" fill="none"
                                stroke="currentColor">
                                
                                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </g>
                        </svg>
                        <input type="text" required placeholder="Username" class="text-black "   />
                    </label>

                    <label class="input border-0 border-b-2 border-gray-300 focus-within:border-blue-500 transition-colors duration-300 bg-transparent">
                        <svg xmlns="http://www.w3.org" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
                            stroke="currentColor" class="w-5 h-5 opacity-50 text-black">

                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
                        </svg>
                        <input type="password" required placeholder="Mots de passe" class="text-black" />
                    </label>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary">Se connecter</button>
                    </div>
                </div>
            </div>
  
    </div>
h
       
  
</div>

</template>
<style scoped>


</style>