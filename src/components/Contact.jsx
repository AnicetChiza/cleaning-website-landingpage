import React from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";

const Contact = () => {
  return (
    <>

        <section id='contact' className='bg-gray-50 pt-10 pb-5 pl-30 pr-30 max-[1250px]:pl-[50px] max-[1250px]:pr-[50px] max-[630px]:pl-[15px] max-[630px]:pr-[15px]'>
            <div className='difference w-[85%]'>
                <div className='line h-[5px] w-[130px]'></div>
                <h1 className='diff-title text-[30px]'>Let's get in touch</h1>
            </div>

            <div className='forms mt-10 gap-10'>
                <div className='flex mb-5  gap-4 max-[890px]:flex-wrap'>
                    <div className='w-full flex gap-2 items-center border-[1px] border-gray-200 p-5 rounded-[4px]'>
                        <i className='bg-[#53db53] flex items-center justify-center w-[60px] h-[60px] rounded-full text-white bi bi-geo-alt'></i>
                        <div>
                            <h2 className='text-[#53db53] font-bold'>Location</h2>
                            <p>Jakarta, Indonesia</p>
                        </div>
                    </div>
                    <div className='w-full flex gap-2 items-center border-[1px] border-gray-200 p-5 rounded-[4px]'>
                        <i className='bg-[#53db53] flex items-center justify-center w-[60px] h-[60px] rounded-full text-white class="bi bi-phone'></i>
                        <div>
                            <h2 className='text-[#53db53] font-bold'>Email</h2>
                            <p>anicet@gamil.com</p>
                        </div>
                    </div>
                    <div className='w-full flex gap-2 items-center border-[1px] border-gray-200 p-5 rounded-[4px]'>
                        <i className='bg-[#53db53] flex items-center justify-center w-[60px] h-[60px] rounded-full text-white bi bi-envelope'></i>
                        <div>
                            <h2 className='text-[#53db53] font-bold'>Phone</h2>
                            <p>+200 123456789</p>
                        </div>
                    </div>
                </div>

                <form action="">
                    <div className='flex gap-2 max-[640px]:flex-col'>
                        <input className='w-full outline-0 rounded-[4px] border-[1px] border-gray-200 pt-4 pb-4 pr-3 pl-4' type="text" placeholder='Enter your names' />
                        <input className='w-full outline-0 rounded-[4px] border-[1px] border-gray-200 pt-4 pb-4 pr-3 pl-4' type="Phone" placeholder='Enter your phone number'/>
                    </div>
                    <div className='mt-2 flex flex-col gap-2'>
                        <input className='w-full outline-0 rounded-[4px] border-[1px] border-gray-200 pt-4 pb-4 pr-3 pl-4' type="text" placeholder='Enter message title' />
                        <textarea className='w-full h-[140px] rounded-[4px] border-[1px] border-gray-200 pt-2 pb-2 pr-3 pl-4' name="" id="" placeholder='Write your message...'></textarea>
                    </div>
                    <button className='bg-[#53db53] pt-4 pb-4 pr-5 pl-5 flex m-auto mt-4 text-white rounded-[5px]'>Send the message</button>
                </form>
            </div>

        </section>
      
    </>
  )
}

export default Contact