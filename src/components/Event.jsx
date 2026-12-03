import React from 'react'
import Carddesign3 from './Carddesign3'

function Event() {
  return (
    <>
      <section className="eventSection">
        <article className="eventInner">
          <h2 className="eventTitle"><span>쏠쏠한 혜택,</span><br/> 하나투어가 <br/>한번 더<br/> 알려드려요~!</h2>
          <div className="eventLeftBox">&nbsp;</div>
          <ul className="eventCarddesignList">
            <li>
              < Carddesign3 />
            </li>
            <li>
              < Carddesign3 />
            </li>
            <li>
              < Carddesign3 />
            </li>
          </ul>
        </article>
      </section>
    </>
  )
}

export default Event