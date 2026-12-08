import React from 'react'

function Event() {
  return (
    <>
      <section className="eventSection">
        <article className="eventInner">
          <h2 className="eventTitle"><span>쏠쏠한 혜택,</span><br/> 하나투어가 <br/>한번 더<br/> 알려드려요~!</h2>
          <div className="eventLeftBox">&nbsp;</div>
          <ul className="eventCarddesignList">
            <li>
              <img src={`${process.env.PUBLIC_URL}/images/main/eventCarddesignPC1.png`} />
            </li>
            <li>
              <img src={`${process.env.PUBLIC_URL}/images/main/eventCarddesignPC2.png`} />
            </li>
            <li>
              <img src={`${process.env.PUBLIC_URL}/images/main/eventCarddesignPC3.png`} />
            </li>
          </ul>
        </article>
      </section>
    </>
  )
}

export default Event