import { useEffect, useState } from "react"
import { useLocalStorage } from "./useLocalStorage";

export function useFetch(url) {
    const [data, setData] = useState();
    const [error, setError] = useState();
    const [isLoading, setIsLoading] = useState(false);
    const [rerender, setRerender] = useLocalStorage(0, "rerenders");

    function refetch(props){
        const params = props.params;
        if(params._limit > rerender){
            setRerender(prev => prev + 1);
        }
    }
    
    useEffect(()=>{
        setIsLoading(true);
        fetch(url)
        .then(response => {
            return response.json()
        })
        .then(data => {
            setData(data);
        })
        .catch(error => {
            setError(error);
        })
        .finally(()=>{
            setIsLoading(false);
        })
    }, [url, rerender])
    
    return {data, isLoading, error, refetch}
}