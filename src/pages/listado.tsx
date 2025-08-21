import react from 'react';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import 'bootstrap/dist/css/bootstrap.min.css';
import Figure from 'react-bootstrap/Figure';

import { getPokemons } from '../controller/getpokemon';
import { Pokemon } from '../models/pokemon.m';


const Listado = () => {
    const [pokemons, setPokemons] = react.useState<Pokemon[]>([]);
    const [searchTerm, setSearchTerm] = react.useState<string>('');
    react.useEffect(() => {
        const fetchPokemons = async () => {
            const data = await getPokemons();
            setPokemons(data);
        };
        fetchPokemons();
    });

    const filteredPokemons = pokemons.filter( pokemon =>
        pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <h1>Pokemon DanielDev</h1>
            <header>
                <input className='search' type="text" placeholder="Search..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value.trim())} />
            </header>
            <div className='content-wrapper'>
                <div className='content'>
                    <div className='row gap-3'>

                        {filteredPokemons.map((pokemon) => (
                            <Card className='mx-auto' style={{ width: '18rem' }} key={pokemon.id}>
                                <Card.Header><b>Type:</b> {pokemon.type}</Card.Header>
                                <Card.Img className='d-block mx-auto w-50' width='100' height='100' variant="top" src={pokemon.imggif} />
                                <Card.Body>
                                    <Card.Title className='text-center'>{pokemon.id} - {pokemon.name}</Card.Title>
                                    <ListGroup variant="flush">
                                        <ListGroup.Item><Figure.Image
                                                    width={16}
                                                    height={16}
                                                    alt="HP"
                                                    src={'https://cdn-icons-png.flaticon.com/128/833/833472.png'}>
                                                </Figure.Image><b> HP : </b> {pokemon.hp}</ListGroup.Item>
                                        <ListGroup.Item><Figure.Image
                                                    width={16}
                                                    height={16}
                                                    alt="HP"
                                                    src={'https://cdn-icons-png.flaticon.com/512/3522/3522092.png'}>
                                                </Figure.Image><b> Attack : </b> {pokemon.attack}</ListGroup.Item>
                                        <ListGroup.Item><Figure.Image
                                                    width={16}
                                                    height={16}
                                                    alt="HP"
                                                    src={'https://cdn-icons-png.flaticon.com/512/929/929429.png'}>
                                                </Figure.Image><b> Defense : </b> {pokemon.defense}</ListGroup.Item>
                                        <ListGroup.Item><Figure.Image
                                                    width={16}
                                                    height={16}
                                                    alt="HP"
                                                    src={'https://cdn-icons-png.flaticon.com/512/1671/1671062.png'}>
                                                </Figure.Image><b> Special attack : </b> {pokemon.sp_atk}</ListGroup.Item>
                                        <ListGroup.Item><Figure.Image
                                                    width={16}
                                                    height={16}
                                                    alt="HP"
                                                    src={'https://cdn-icons-png.flaticon.com/512/1671/1671062.png'}>
                                                </Figure.Image><b> Special defense : </b> {pokemon.sp_def}</ListGroup.Item>
                                        <ListGroup.Item><Figure.Image
                                                    width={16}
                                                    height={16}
                                                    alt="HP"
                                                    src={'https://cdn-icons-png.flaticon.com/512/8853/8853763.png'}>
                                                </Figure.Image><b> Speed : </b> {pokemon.speed}</ListGroup.Item>
                                    </ListGroup>
                                </Card.Body>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
            
        </>
    )
}

export default Listado;