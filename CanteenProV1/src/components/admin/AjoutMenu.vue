<script setup lang="ts">

const titre = "Choix pour la semaine du DD/MM/AA";

</script>

<template>
    <div class="flex flex-col pt-20 px-50    boxTotalAdd relative"> 

        <div class="flex flex-col boxAdd gap-1  ">

            <div class="flex flex-row w-full bg-principal  p-5 px-10 border-2 border-b-blue-950 ">
                <h2 class="titre">{{ titre }}</h2>
            </div>

            <div class="flex items-center  flex-row gap-10 w-full bg-principal pt-4  p-2 px-10 border-2 border-b-blue-950  border-white text-black">
                <label for="">
                    Choix Alternatif
                </label>
                <input type="text" placeholder="Type here" class="input bg-transparent border border-black" />
                
            </div>


            <div class="flex flex-row w-full  gap-1 col-2 h-4/5  ">

                <div class="gap-2 flex flex-col bg-principal p-10 w-1/3 border-2  border-b-blue-950 border-white text-black ">
                    <div class="boxShadow p-5 h-15 rounded transition-all duration-300 ease-in flex items-center justify-center "> Lundi dd / mm </div>
                    <div class="boxShadow p-5 h-15  rounded transition-all duration-300 ease-in flex items-center justify-center"> Mardi dd / mm </div>
                    <div class="boxShadow p-5 h-15  rounded transition-all duration-300 ease-in flex items-center justify-center"> Mercredi dd / mm </div>
                    <div class="boxShadow p-5 h-15  rounded transition-all duration-300 ease-in flex items-center justify-center"> Jeudi dd / mm </div>
                    <div class="boxShadow p-5 h-15  rounded transition-all duration-300 ease-in flex items-center justify-center"> Vendredi dd / mm </div>
                    
                </div>
                <div class="bg-principal p-5 col-3 w-2/3 border-2 border-b-blue-950 ">
                    <div class="">
                        
                    </div>
                </div>
            </div>
        </div>
        <div class="w-full p-5 h-20 border-2 border-b-blue-950 bg-principal mt-2 flex  justify-end">  <button class="btn btn-primary ">Ajouter un Menu</button> </div>

        <div class="flex flex-row  w-4/5 gap-2 pt-1 h-15 px-20 absolute bottom-20 ">
            <div class="bg-principal w-1/3 h-full hoverNav transition-all duration-300 ease-in border-2 border-b-blue-950 border-white text-black  flex items-center justify-center  "> Ajouter un Menu</div>
            <div class="bg-principal w-1/3 h-full hoverNav transition-all duration-300 ease-in border-2 border-b-blue-950 border-white text-black  flex items-center justify-center">Voir les recap</div>
            <div class="bg-principal w-1/3 h-full hoverNav transition-all duration-300 ease-in border-2 border-b-blue-950 border-white text-black   flex items-center justify-center">Impression en PDF</div>
         
        </div>

    </div>
</template>

<style scoped>
.bg-principal {
    background-color: rgba(187, 237, 250, 0.568);
}

.titre{
    font-family: 'font-1';
    font-size: 2rem;
    color: black;
}


.boxShadow{
    border: 1px solid rgba(0, 0, 0, 0.11);
}

.boxShadow:hover{
    box-shadow: rgba(0, 0, 0, 0.548) 0 4px 5px;
    background-color: rgba(0, 0, 0, 0.253);
    font-weight: bolder;
    transition:  all 200ms ease-in;
}
.boxAdd{


}

.boxTotalAdd{
    height: 100vh;
}

.hoverNav:hover{
    background-color: rgba(5, 5, 0, 0.356);
    width: 50%;
    color: white;
    font-weight: bolder;

}




</style>