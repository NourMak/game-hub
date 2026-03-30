import { useQuery } from "@tanstack/react-query"
import { Trailer } from "../Entity/Trailers"
import APIClient from "../services/api-client"

const apiClient = new APIClient<Trailer>("/games/")
const useTrailer = (gameId:number) => {
    const apiClient = new APIClient<Trailer>(`/games/${gameId}/movies`)
    
    return useQuery({
        queryKey : ["trailers", gameId ] ,
        queryFn : apiClient.getAll
    })
}
export default useTrailer