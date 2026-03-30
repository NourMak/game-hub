import { useQuery } from "@tanstack/react-query"
import { Screenshots } from "../Entity/Screenshots"
import APIClient from "../services/api-client"


const useScreenshots = (gamiId:number) => {
    const apiClient = new APIClient<Screenshots>(`/games/${gamiId}/screenshots`)
    return useQuery({
        queryKey : [ "screenshots" , gamiId] ,
        queryFn : apiClient.getAll
    })
}

export default useScreenshots