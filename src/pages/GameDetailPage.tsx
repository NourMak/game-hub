import {Box, GridItem, Heading, SimpleGrid, Spinner,  } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import ExpandbleText from '../components/ExpandbleText';
import GameAttribute from '../components/GameAttribute';
import GameScreenshots from '../components/GameScreenshots';
import GameTrailer from '../components/GameTrailer';
import useGame from '../hooks/useGame';

const GameDetailPage = () => {
  const {slug} = useParams();
  const {data: game, error, isLoading} = useGame(slug!);
  
  if(isLoading) return <Spinner />
  if(error || !game) throw error;
  
  return (
    <SimpleGrid columns={{base:1 , md:2}} spacing={5}>
    
      <GridItem>
        <Heading>{game.name}</Heading>
        <ExpandbleText>{game.description_raw}</ExpandbleText>
        <GameAttribute game={game}/> 
       </GridItem>
       
       <GridItem>
        <GameTrailer gameId={game.id} />
        <GameScreenshots gameId={game.id}/>
       </GridItem>
    
    </SimpleGrid>
  )
}
export default GameDetailPage
