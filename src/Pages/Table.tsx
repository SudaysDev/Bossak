import React, { useState } from 'react'
import { useStore } from "../Store/cards.store";
const Table = () => {
  const [text, setText]= useState("")
  const cards = useStore((state) => state.cards);
  const addCard = useStore((state) => state.addCard);
  const removeCard = useStore((state) => state.removeCard);
  const [search, setSearch] = useState("")
  const filterCards = cards.filter((card)=>
  {
    return card.title.toLocaleLowerCase().includes((search.toLocaleLowerCase()))
  })

  return (
    <div>
      <h1>Cards</h1>
      <br />
      <br />
      <input value={search} onChange={(e) => setSearch(e.target.value)}placeholder="Search a card by title" className='border rounded-[10px] p-[10px] mr-[20px]'/>
      <input value={text} onChange={(e) => setText(e.target.value)}placeholder="Enter card title" className='border rounded-[10px] p-[10px] mr-[20px]'/>
      <button onClick={() => {if (!text.trim()) return; addCard(text);setText("");}}>Add</button>


<br />
<br />

      <div className='flex w-full flex-wrap gap-[40px]'>
        {cards.map((card) => (
          <div key={card.id} className='border rounded-[10px] p-[10px]'>
            <h3>{card.title}</h3>
            <button onClick={() => removeCard(card.id)}>
              delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};


export default Table
