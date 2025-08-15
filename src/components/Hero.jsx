import React from 'react'

const Hero = ({height = 'h-screen', intro='Quality cleaning at a fair price.', title = 'Specialized, efficient, and cleaning services', 
    subtitle = 'We provide expert cleaning services designed to complete tasks efficiently while minimizing the time, energy, and money you spend. Our approach ensures that every job is done thoroughly and effectively, giving you peace of mind and more freedom to focus on what truly matters.' }) => {
  return (
    <>
        <section className={` ${height} relative hero-section flex flex-col items-center text-center italic justify-center pt-3 pb-3 pl-30 pr-30 max-[1250px]:pl-[50px] max-[1250px]:pr-[50px] max-[630px]:pl-[15px] max-[630px]:pr-[15px]`}>
            <div className='w-[80%] flex flex-col gap-4 max-[935px]:w-[100%]'>
                <span>{intro}</span>
                <h1 className='hero-title text-[45px] max-[640px]:text-[40px]'>{title}</h1>
                <p>{subtitle}</p>
            </div>
        </section>
    </>
  )
}

export default Hero
