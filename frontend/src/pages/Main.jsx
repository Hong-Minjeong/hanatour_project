import React from 'react'
import MainSlide from './Main/MainSlide'
import Timedeal from './Main/Timedeal'
import Abroad from './Main/Abroad'
import Local from './Main/Local'
import Magazine from './Main/Magazine'
import AnH from './Main/AnH'
import TourTicket from './Main/TourTicket'
import Event from './Main/Event'

function Main() {
  return (
    <>
      <main>
        <MainSlide />
        <Timedeal />
        <Abroad />
        <Local />
        <Magazine />
        <AnH />
        <TourTicket />
        <Event />
      </main>
    </>
  )
}

export default Main