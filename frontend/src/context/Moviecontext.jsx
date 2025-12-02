import { createContext , useState , useEffect , useContext } from "react";
const Moviecontext = createContext()

export const useMovieContext = () => useContext(Moviecontext)

export const MovieProvider = ({children}) =>{
    const [favorites,setFavourites]={};
    
    return<Moviecontext.Provider>
        {children}
    </Moviecontext.Provider>
}