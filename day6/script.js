const getimage= async ()=>{
    let image = document.getElementById("Display")
    try{
        const res = await fetch("https://pokeapi.co/api/v2/pokemon/Dragonite")
        const data = await res.json()

        image.src = data.sprites.front_default

    }catch(err){
        console.log(err.name)
    }
}