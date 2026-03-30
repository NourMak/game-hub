import { Button } from '@chakra-ui/react';
import  { useState } from 'react'

interface Props {
    children: string;
}
const ExpandbleText = ({ children }: Props) => {
    const [Expanded, setExpanded] = useState(false);
    const Limit = 300;

    if(children.length <= Limit) {
        return <div>{children}</div>
    }

    const Summary = Expanded ? children : children.substring(0, Limit) + '...';

  return (
    <div>
      {Summary}
      <Button size="xs" fontWeight={'bold'} marginLeft={1} colorScheme="yellow" onClick={() => setExpanded(!Expanded)}>
        {Expanded ? 'Show Less' : 'Show More'}
      </Button>
    </div>
  )
}

export default ExpandbleText
