import React from 'react'
import Carddesign2 from './Carddesign2'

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
            <li className="anhContent">
              <Carddesign2 />
            </li>
            <li className="anhContent">
              <Carddesign2 />
            </li>
            <li className="anhContent">
              <Carddesign2 />
            </li>
            <li className="anhContent">
              <Carddesign2 />
            </li>
          </ul>
        </article>
      </section>
    </>
  )
}

export default AnH