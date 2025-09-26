import { useEffect, useState } from "react";

function setInitialState(initialState, key){
    const saveValue = JSON.parse(localStorage.getItem(key))
        
    if(saveValue){
        return saveValue;
    }
    if(initialState instanceof Function){
        return initialState();
    }
    return initialState
}

export function useLocalStorage(initialState, key){
    
    const [value, setValue] = useState(()=>setInitialState(initialState, key))

    useEffect(()=>{
        localStorage.setItem(key, JSON.stringify(value))
    },[key, value])

    return [value, setValue]
}