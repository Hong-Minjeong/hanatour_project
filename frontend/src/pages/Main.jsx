import React from 'react'
import MainSlide from '../components/MainSlide'
import Timedeal from '../components/Timedeal'
import Abroad from '../components/Abroad'
import Local from '../components/Local'
import Magazine from '../components/Magazine'
import AnH from '../components/AnH'
import TourTicket from '../components/TourTicket'
import Event from '../components/Event'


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