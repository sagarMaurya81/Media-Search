import React from 'react'
import { useDispatch } from 'react-redux'
import { removeToast, removeCollection } from '../redux/features/collectionSlice'
const CollectionCard = ({item}) => {
    const dispatch = useDispatch()

    const removeFromCollection = (item)=>{
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }
  return (
    <div className='w-[18vw] relative h-70 bg-white rounded-xl overflow-hidden '>
            <a href={item.url} target='_blank' className='h-full'>
                {item.type === 'photo' ? <img className='h-full w-full object-cover object-center' src={item.src} /> : ''}
                {item.type === 'video' ? <video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src} /> : ''}
            </a>
            <div id='bottom' className='flex justify-center items-center gap-1  w-full px-6 py-10 absolute bottom-0 text-white'>
                <h2 className='text-sm font-semibold capitalize  text-center h-14 overflow-hidden'>{item.title}</h2>
                <button onClick={()=>{
                    removeFromCollection(item);
                }} className='bg-indigo-600 text-white rounded px-3 py-2 font-medium cursor-pointer active:scale-75'>Remove</button>
            </div>
        </div>
  )
}

export default CollectionCard
