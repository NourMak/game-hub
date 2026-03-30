import { SimpleGrid , Text} from '@chakra-ui/react'
import React from 'react'
import { Game } from '../Entity/Game'
import CriticScore from './CriticScore'
import DefnitionItem from './DefnitionItem'

interface Props{
    game : Game
}
const GameAttribute = ({game}: Props) => {
  return (
        <SimpleGrid columns={2} as={"dl"}>     
        <DefnitionItem term='Platforms'>
         {game.parent_platforms?.map(({ platform }) => (<Text key={platform.id}>{platform.name}</Text>))}
        </DefnitionItem>
        <DefnitionItem term='Genres'>
          {game.genres?.map(gen => (<Text key={gen.id}>{gen.name}</Text>))}
        </DefnitionItem>
        <DefnitionItem term='MetaScore'>
          <CriticScore score={game.metacritic}/>
        </DefnitionItem >
        <DefnitionItem term='Publishers'>
          {game.publishers.map(pab => <Text key={pab.id}> {pab.name} </Text>)}
        </DefnitionItem>
      </SimpleGrid>

  )
}

export default GameAttribute
