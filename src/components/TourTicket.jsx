import React from 'react'
import Carddesign2 from './Carddesign2'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

function TourTicket() {
  return (
    <>
      <section className="tourTicketSection">
        <article className="tourTicketInner">
          <div className="tourTicketInnerLeft">
            <div className="tourTicketText">
              <h2>투어/입장권</h2>
              <p>⭐ 지금 인기 여행지</p>
            </div>
            <ul className="tourTicketTabmenuList">
              <li>일본 <FontAwesomeIcon icon={faArrowRight}/></li>
              <li>태국 <FontAwesomeIcon icon={faArrowRight}/></li>
              <li>미국 <FontAwesomeIcon icon={faArrowRight}/></li>
              <li>유럽 <FontAwesomeIcon icon={faArrowRight}/></li>
            </ul>
          </div>
          <ul className="tourTicketContentList">
            <li className="tourTicketContent">
              <Carddesign2 />
            </li>
            <li className="tourTicketContent">
              <Carddesign2 />
            </li>
            <li className="tourTicketContent">
              <Carddesign2 />
            </li>
          </ul>
        </article>
      </section>
    </>
  )
}

export default TourTicket