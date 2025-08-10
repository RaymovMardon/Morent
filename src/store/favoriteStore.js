import {create} from 'zustand';
import {persist} from 'zustand/middleware'
export const usefavoriteStore=create(
    persist(
    (set, get)=>({
    favorites:[],
    addFavorites:(todo)=>set((state)=>({favorites:[...state.favorites,todo]})),
 addRemove:(id)=>set((state)=>({favorites:state.favorites.filter(item=>item.id !==id)})),
 isFavorite:(id)=>{
    return get().favorites.some(item=>item.id==id)
    }

}),
{
    name:"favorite"
}
)


)

export const etagetVal= create(
    (set,get)=>({
        targett:"",
        addTarget:(todo)=>set((state)=>({targett:todo})),
    })
)