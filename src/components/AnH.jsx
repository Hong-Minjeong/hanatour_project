import React from 'react'
import Carddesign2 from './Carddesign2'
import MainData from '../data/main.json'

function AnH() {
  return (
    <>
      <section className="anhSection">
        <article className="anhInner">
          <h2 className="anhTitle">호텔 + 항공</h2>
          <ul className="anhTabmenuList">
            <li>항공</li>
            <li>호텔</li>
            <li>항공+호텔</li>
          </ul>
          <ul className="anhContentList">
            {MainData.filter((item)=>item.category===4)
            .map(item=>(
              <li key={item.id} className="anhContent">
                <Carddesign2 item={item}/>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </>
  )
}

export default AnH