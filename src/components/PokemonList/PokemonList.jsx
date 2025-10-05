import { useState } from 'react'
import pokemonJSON from '../../data/pokemon.json'
import './PokemonList.css'
import PokemonItem from '../PokemonItem/PokemonItem'

const PokemonList = () => {
    const [pokemons] = useState(pokemonJSON)
    const [filterPokemon, setFilterPokemon] = useState(pokemonJSON)

    const handleSearch = (e) => {
        let search = pokemons.filter((item) => {
            return item.name.toLowerCase().includes(e.target.value)
        })

        setFilterPokemon(search)
    }

    console.log(pokemonJSON)
    return (
        <div>
            <input 
            type="text" 
            placeholder='Cari Pokemon...'
            className='search'
            onChange={handleSearch}
            />

            <div className="list-pokemon">
              {filterPokemon.length == 0 
              ? (
                <div>Data tidak ditemukan</div>
              ) : (
                filterPokemon.map((item, index) => {
                return <PokemonItem 
                    key={index} 
                    pokemon={item}
                />
                })
              )}
            </div>
        </div>
    )
}

export default PokemonList