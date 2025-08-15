import React from 'react'
import { Link } from 'react-router-dom'
import hero from '../assets/images/hero.jpg'
import serv from '../assets/images/serv.jpg'
import service from '../assets/images/service.jpg'
import clean from '../assets/images/clean.jpg'

const Services = () => {
  return (
    <>
        <section className='services flex flex-col pt-5 pb-5 pl-30 pr-30 max-[1250px]:pr-[50px] max-[1250px]:pl-[50px] max-[630px]:pl-[15px] max-[630px]:pr-[15px]'>
                <div className='w-[85%]'>
                    <h1 className='diff-title w-fit text-[30px] text-[#448bb9]'>We always provide the best service</h1>
                    <p>While we can customize your cleaning plan to suit your needs, most clients schedule regular cleaning services:</p>
                </div>
                <div className='services-images mt-10 gap-6'>
                    <div className='w-full'>
                        <img className='rounded-[6px]' src={hero} alt="" />
                        <div>
                            <h1 className='service-title'>Office Cleaning</h1>
                            <p className='mb-5'>While we can customize your cleaning plan to suit your needs, most clients schedule regular cleaning services:</p>
                            <Link className='text-[#53db53] p-3 rounded-[4px] border-[1px] border-gray-200' to={'/'}>Book now</Link>
                        </div>
                    </div>
                    <div className='w-full'>
                        <img className='rounded-[6px]' src={serv} alt="" />
                        <div>
                            <h1 className='service-title'>Spring Cleaning</h1>
                            <p className='mb-5'>While we can customize your cleaning plan to suit your needs, most clients schedule regular cleaning services:</p>
                            <Link className='text-[#53db53] p-3 rounded-[4px] border-[1px] border-gray-200' to={'/'}>Book now</Link>
                        </div>
                    </div>
                    <div className='w-full'>
                        <img className='rounded-[6px]' src={service} alt="" />
                        <div>
                            <h1 className='service-title'>House Cleaning</h1>
                            <p className='mb-5'>While we can customize your cleaning plan to suit your needs, most clients schedule regular cleaning services:</p>
                            <Link className='text-[#53db53] p-3 rounded-[4px] border-[1px] border-gray-200' to={'/'}>Book now</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our story */}
            <section id='quote' className='bg-gray-50 pt-10 pb-5 pl-30 pr-30 max-[1250px]:pl-[50px] max-[1250px]:pr-[50px] max-[630px]:pl-[15px] max-[630px]:pr-[15px]'>
            
                <div className='story-section italic items-center gap-5'>
                    <div className='flex flex-col gap-4'>
                        <h2>High-Quality and Friendly Services at Fair Prices</h2>
                        <p className='text-[18px]'>We provide comprehensive cleaning services tailored to your needs. From residential cleaning  services</p>
                        <Link className='bg-[#53db53] w-fit text-white p-3 rounded-[4px]' to={'/'}>Get a quote</Link>
                    </div>
                    <div>
                        <img className='w-full rounded-[4px] border-[1px] border-gray-200 p-5' src={clean} alt="" />
                    </div>
                </div>
            </section>

            {/* choose Us */}
            <section id='about' className='pt-3 pb-3 pl-30 pr-30 max-[1250px]:pl-[50px] max-[1250px]:pr-[50px] max-[630px]:pl-[15px] max-[630px]:pr-[15px]'>
                <div className="flex flex-wrap gap-5 justify-center items-center text-center mt-10 mb-10">
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Attention to detail</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Reliability</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Efficiency</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Organization</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Punctuality</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Discretion</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Personal cleanliness</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Product knowledge</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Safety awareness</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Adaptability</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Courtesy</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Perseverance</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Responsibility</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Hygiene awareness</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Teamwork</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Trustworthiness</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Problem-solving skills</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Time management</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Consistency</span>
                    <span className='pt-2 pb-2 pr-4 pl-4 italic rounded-[30px] border-[1px] border-gray-200'>Customer focus</span>
                </div>
            </section>

            <section className='quote text-white pt-3 pb-3 pl-30 pr-30 max-[1250px]:pl-[50px] max-[1250px]:pr-[50px] max-[630px]:pl-[15px] max-[630px]:pr-[15px]'>
                <p className='w-[60%] m-auto pt-20 pb-20 text-center italic max-[950px]:w-[100%]'>Cleanliness is not just about looks, it’s about creating a healthy and welcoming environment.</p>
            </section>
    </>
  )
}

export default Services
