import React, { useEffect } from 'react'
import { useState } from 'react';
function Home() {
  const imageSet = ['/assets/village2.webp', '/assets/village2.webp', '/assets/village.jpg'];
  const [cIndex, setCIidex] = useState(0);
  const nextImage = () => {
    setCIidex((previous) => {
      return previous === imageSet.length - 1 ? 0 : previous + 1;

    })

  }
  const previousImage = () => {
    setCIidex((previous) => {
      return previous === 0 ? imageSet.length - 1 : previous - 1;

    })

  }
  useEffect(() => {
    const interval = setInterval(nextImage, 1000);
    return () => clearInterval(interval);

  }, [])
  return (
    <div>
      <div className='images'>
        <img src={imageSet[cIndex]} />
        <div className='left-arrow' onClick={previousImage}>&lt;</div>
        <div className='right-arrow' onClick={nextImage}>&gt;</div>
      </div>

      <div className='about'>
        <h2 className='title'>Community Service Project – Gurajanapalli Village</h2>
        <div className='description'>This <span>CSP</span> focuses on <span>Gurajanapalli</span> village, 
          is aimed at studying real-life problems faced by rural communities and proposing sustainable solutions. 
          This project focuses on Gurajanapalli village, where we interacted with villagers, studied their challenges, 
          and documented possible solutions.</div>
      </div>

      <div className='about'>
          <h2 className='title'>Who We Are</h2>
          <div className='description'>
            We are a group of B.Tech CSE students from JNTUK, undertaking this Community Service Project as part of our 
            academic curriculum. The objective of this CSP is to engage with local communities, understand their
            real-life problems, and propose practical solutions. Through this initiative, we aim to apply our knowledge 
            for the betterment of society while learning from the community itself.
          </div>
      </div>

      <div className='about'>
        <h2 className='title'>About Gurajanapalli</h2>
        <div className='description'><span>Gurajanapalli</span> is a small rural village where people mostly depend on agriculture and daily labor for their livelihood. 
        Despite their resilience and hard work, the community faces challenges related to water management, 
        healthcare facilities, and transportation. Our survey helped us understand these problems
         in detail and encouraged us to think of practical, low-cost solutions.</div>
      </div>

      <div className='about'>
        <h2 className='title'>Acknowledgements</h2>
        <div className='description'>We sincerely thank the people of Gurajanapalli village for their cooperation during our survey. 
          Their insights were crucial for understanding real-life challenges. We also extend our gratitude to the
           Panchayat officials for granting us permission to conduct the survey and supporting our efforts.
            Finally, we are grateful to our mentor, <span>Dr.Siva Rama Krishna</span> garu, for his valuable guidance throughout this project.</div>
      </div>
      
    </div>
  )
}

export default Home
