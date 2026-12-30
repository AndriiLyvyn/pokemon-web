

async function getData(){

    try{
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151&offset=0')
        
        if(!response.ok){
            throw new Error('Could not fetch responce')
        }
        const data =  await response.json()
        console.log(data)

    }
    catch(error){
        console.error(error)
    }
    
}

getData()