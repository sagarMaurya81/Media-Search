import React from 'react'
import { useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'

const CollectionPage = () => {
  const collection = useSelector(state=>state.collection.items)
  return (
    <div className='flex justify-between flex-wrap gap-2 overflow-auto px-10 my-5'>
      {collection.map((item,idx)=>{
         return <div key={idx}>
          <CollectionCard item={item}/>
          </div>
      })}
    </div>
  )
}

export default CollectionPage
