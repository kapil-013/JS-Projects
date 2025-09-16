

const pokemonName = document.getElementById('dialogbox');
const button = document.getElementById('button')
const imagesrc = document.querySelector('.images')


button.addEventListener('click' , fetchdata);


async function fetchdata() {
    try {
        const pokiname = pokemonName.value.toLowerCase();
        if(!pokiname){
            alert('Enter correct name')
            return ;
        }
        
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokiname}`);  


        if(!response.ok){
            throw new Error ("Could not fetch pokemon");
        }
        const data = await response.json();
        const pokemonsprite = data.sprites.front_default;
        imagesrc.src = pokemonsprite;
        imagesrc.style.display = 'block';
        console.log(pokemonsprite);

    } catch (error) {
        console.error(error);
        alert('Error Message ')
    }
}