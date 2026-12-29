import React, { useState } from 'react'
import Carddesign2 from '../../components/Carddesign2'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import MainData from '../../data/main.json'

function TourTicket() {
  const [tabMenu, setTabMenu] = useState(0);

  //각 탭메뉴에 들어갈 데이터 배열객체
  const region = [
    {title:'일본', bgSrc:'/images/main/tourTicketTabmenuImg1.webp'},
    {title:'태국', bgSrc:'/images/main/tourTicketTabmenuImg2.webp'},
    {title:'유럽', bgSrc:'/images/main/tourTicketTabmenuImg3.webp'},
    {title:'미국', bgSrc:'/images/main/tourTicketTabmenuImg4.webp'}
  ]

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
              {region.map((item, index) => (
                <li
                  key={index}
                  className={tabMenu === index?'act':''}
                  onClick={() => setTabMenu(index)}
                  style={tabMenu===index?{ 
                    backgroundImage: `url(${process.env.PUBLIC_URL}${item.bgSrc})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                  }:undefined}
                >
                  <span>{item.title}<FontAwesomeIcon icon={faArrowRight}/></span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="tourTicketContentList">
            {MainData.filter((item)=>item.category===5)
            .slice(tabMenu * 3, (tabMenu + 1) * 3)
            .map(item=>(
              <li key={item.id} className="tourTicketContent">
                <Carddesign2 item={item}/>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </>
  )
}

export default TourTicket