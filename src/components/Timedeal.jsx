import React from 'react'
import Carddesign1 from './Carddesign1'
import MainData from '../data/main.json'

function Timedeal() {
  return (
    <>
      <section className="timedealSection">
        <article className="timedealInner">
          <h2 className="timedealTitle">타임딜</h2>
          <ul className="timedealContentList swiper">
            
            {MainData.filter((item) => item.category === 1)
            .map(item=>(
              <li key={item.id} className="timedealContent swiperSlide">
                <Carddesign1 item={item}/>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </>
  )
}

export default Timedeal
