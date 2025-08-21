import { url } from 'inspector';
import { Pokemon } from '../models/pokemon.m';

export async function getPokemons(): Promise<Pokemon[]> {
    const response = await fetch('https://unpkg.com/pokemons@1.1.0/pokemons.json');

    const data = await response.json();
    const pokemons: Pokemon[] = data.results.map((pokemon: any) => {
        return {
            id: pokemon.national_number,
            name: pokemon.name,
            imggif: fixUrlImages(pokemon.sprites['animated']),
            imglarge: fixUrlImages(pokemon.sprites.large),
            imgnormal: fixUrlImages(pokemon.sprites.normal),
            total: pokemon.total,
            hp: pokemon.hp,
            attack: pokemon.attack,
            defense: pokemon.defense,
            sp_atk: pokemon.sp_atk,
            sp_def: pokemon.sp_def,
            speed: pokemon.speed,
            type: pokemon.type.join(', ')
        };
    });

    const repeatedPokemons = pokemons.filter(
        (pokemon: any, index: number) => pokemons.findIndex((p: any) => p.id === pokemon.id) === index
    );

    return repeatedPokemons;
}

export function fixUrlImages(urlImage: string): string {

    if(urlImage.substring(40, urlImage.length-4).includes('\''))
        return urlImage.replace('\'', '');
    if(urlImage.substring(40, urlImage.length-4).includes('"'))
        return urlImage.replace('"', '');
    if(urlImage.substring(40, urlImage.length-4).includes('.')){
        const urlStart = urlImage.substring(0, 40);
        const urlTransform = urlImage.substring(40, urlImage.length-4).replace('.', '');
        const urlEnd = urlImage.substring(urlImage.length-4, urlImage.length);
        urlImage = urlStart + urlTransform + urlEnd;
    }
    if(urlImage.substring(40, urlImage.length-4).includes(' '))
        return urlImage.replace(' ', '');
    if(urlImage.substring(40, urlImage.length-4).includes('♂'))
        return urlImage.replace('♂', '-m');
    if(urlImage.substring(40, urlImage.length-4).includes('♀'))
        return urlImage.replace('♀', '-f');
    return urlImage;
}