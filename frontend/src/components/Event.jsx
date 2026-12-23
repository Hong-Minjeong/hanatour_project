import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'

const getDeviceType = () => {
  if (typeof window === 'undefined') return 'PC';
  if (window.matchMedia('(max-width: 767px)').matches) return 'Mobile';
  if (window.matchMedia('(min-width: 768px) and (max-width: 1024px)').matches) return 'Tablet';
  return 'PC';
};

function Event() {
  const [deviceType, setDeviceType] = useState(getDeviceType);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const tabletQuery = window.matchMedia('(min-width: 768px) and (max-width: 1024px)');
    const handleChange = () => setDeviceType(getDeviceType());

    handleChange();
    mobileQuery.addEventListener('change', handleChange);
    tabletQuery.addEventListener('change', handleChange);

    return () => {
      mobileQuery.removeEventListener('change', handleChange);
      tabletQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return (
    <>
      <section className="eventSection">
        <article className="eventInner">
          <h2 className="eventTitle"><p>쏠쏠한 혜택,</p> 하나투어가 <br/>한번 더<br/> 알려드려요~!</h2>
          <div className="eventLeftBox">&nbsp;</div>
          <ul className="eventCarddesignList">
            <li>
              <Link to='/international'>
                <img src={`${process.env.PUBLIC_URL}/images/main/eventCarddesign${deviceType}1.webp`} alt='하나투어 앱 결제시 10만원 결제일 할인1'/>
              </Link>
            </li>
            <li>
              <Link to='/international'>
                <img src={`${process.env.PUBLIC_URL}/images/main/eventCarddesign${deviceType}2.webp`}  alt='하나투어 앱 결제시 10만원 결제일 할인2'/>
              </Link>
            </li>
            <li>
              <Link to='/international'>
                <img src={`${process.env.PUBLIC_URL}/images/main/eventCarddesign${deviceType}3.webp`} alt='하나투어 앱 결제시 10만원 결제일 할인3' />
              </Link>
            </li>
          </ul>
        </article>
      </section>
    </>
  )
}

export default Event