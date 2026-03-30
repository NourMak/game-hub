import React from 'react'
import useTrailer from '../hooks/useTrailer'

interface Props{
    gameId:number
}

const GameTrailer = ({gameId}:Props) => {
    const{data , isLoading , error} = useTrailer(gameId)
    console.log(data)
    if(isLoading) return null
    if(error) throw error
    const First = data?.results[0]
    return (
    <div>
      <video src={First?.data[480]} poster={First?.preview} controls />
    
    </div>
  )
}

export default GameTrailer
