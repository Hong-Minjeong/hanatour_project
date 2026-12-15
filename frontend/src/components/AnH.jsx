import React, { useState } from 'react'
import { Link } from 'react-router'
import Carddesign2 from './Carddesign2'
import MainData from '../data/main.json'

function AnH() {
  //탭매뉴 상태변수
  const [tabMenu, setTabMenu] = useState(1);

  //메뉴 클릭시 값 전달 위한 함수
  const tabMenuToggle =(e)=> {
    setTabMenu(e);
  }

  return (
    <>
      <section className="anhSection">
        <article className="anhInner">
          <h2 className="anhTitle">호텔 + 항공</h2>
          <ul className="anhTabmenuList">
            <li className={tabMenu===1?'act':''} onClick={()=>tabMenuToggle(1)}>항공</li>
            <li className={tabMenu===2?'act':''} onClick={()=>tabMenuToggle(2)}>호텔</li>
            <li className={tabMenu===3?'act':''} onClick={()=>tabMenuToggle(3)}>항공+호텔</li>
          </ul>
          <ul className="anhContentList">
            {MainData.filter((item)=>item.category===4)
            .slice((tabMenu - 1) * 4, tabMenu * 4)
            .map(item=>(
              <li key={item.id} className="anhContent">
                <Link to='/international'>
                  <Carddesign2 item={item}/>
                </Link>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </>
  )
}

export default AnH