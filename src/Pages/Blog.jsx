import React from 'react'

export default function Blog() {
  return (
    <div className='lg:pt-7'>
      <div className=' pt-15'>
        <h1 className="text-4xl font-bold text-center text-blue-700">Blog</h1>
      </div>
      <div className='justify-center flex mt-4'>
      <div className='grid lg:grid-cols-3 w-300  gap-9 text-white'>
        <div className='bg-black rounded-3xl shadow-lg  lg:h-115 shadow-blue-400'>
          <div>
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" className='h-50 w-full object-cover rounded-t-3xl' alt="" />
          </div>
          <div>
            <h1 className='font-bold text-blue-700 pt-3 pl-4'>The Future of Web Development</h1>
            <p className='text-[14px] pl-4 pt-3 text-[rgb(127,118,113)]'>Posted on January 15, 2024</p>
            <p className='pl-4 pt-3'>Exploring the latest trends in web development including AI integration, serverless architecture, and progressive web apps. Learn how these technologies are shaping the future of digital experiences and what developers need to know to stay.</p>
            <a className='pl-4 text-blue-700 font-medium cursor-pointer hover:text-red-400'>Read more</a>
          </div>
        </div>
        <div className='bg-black rounded-3xl shadow-lg lg:h-115 shadow-blue-400'>
          <div>
            <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80" className='h-50 w-full object-cover rounded-t-3xl' alt="" />
          </div>
          <div>
            <h1 className='font-bold text-blue-700 pt-3 pl-4'>Mastering React Hooks</h1>
            <p className='text-[14px] pl-4 pt-3 text-[rgb(127,118,113)]'>Posted on February 10, 2024</p>
            <p className='pl-4 pt-3'>A comprehensive guide to using React hooks effectively in modern applications, with practical examples and best practices. Discover how useState, useEffect, and custom hooks can simplify your component logic and improve code reusability.</p>
            <a className='pl-4 text-blue-700 font-medium cursor-pointer hover:text-red-400'>Read more</a>
          </div>
        </div>
        <div className=' bg-black rounded-3xl shadow-lg lg:h-115 shadow-blue-400'>
          <div>
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" className='h-50 w-full object-cover rounded-t-3xl' alt="" />
          </div>
          <div>
            <h1 className='font-bold text-blue-700 pt-3 pl-4'>UI/UX Design Principles</h1>
            <p className='text-[14px] pl-4 pt-3 text-[rgb(127,118,113)]'>Posted on March 5, 2024</p>
            <p className='pl-4 pt-3'>Essential design principles that every developer should know to create better user experiences and interfaces. Topics include color theory, typography, accessibility, and responsive design techniques.</p>
            <a className='pl-4 text-blue-700 font-medium cursor-pointer hover:text-red-400'>Read more</a>
          </div>
        </div>
        <div className=' bg-black rounded-3xl shadow-lg lg:h-115 shadow-blue-400'>
          <div>
            <img src="https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=800&q=80" className='h-50 w-full object-cover rounded-t-3xl' alt="" />
          </div>
          <div>
            <h1 className='font-bold text-blue-700 pt-3 pl-4'>Building Scalable APIs</h1>
            <p className='text-[14px] pl-4 pt-3 text-[rgb(127,118,113)]'>Posted on April 2, 2024</p>
            <p className='pl-4 pt-3'>Best practices for designing and implementing scalable REST APIs with Node.js and Express. Learn about authentication, rate limiting, caching, and database optimization techniques.</p>
            <a className='pl-4 text-blue-700 font-medium cursor-pointer hover:text-red-400'>Read more</a>
          </div>
        </div>
        <div className=' bg-black rounded-3xl shadow-lg lg:h-115 shadow-blue-400'>
          <div>
            <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80" className='h-50 w-full object-cover rounded-t-3xl' alt="" />
          </div>
          <div>
            <h1 className='font-bold text-blue-700 pt-3 pl-4'>CSS Grid vs Flexbox</h1>
            <p className='text-[14px] pl-4 pt-3 text-[rgb(127,118,113)]'>Posted on May 18, 2024</p>
            <p className='pl-4 pt-3'>When to use CSS Grid and when to use Flexbox for modern responsive layouts. Understand the differences, use cases, and how to combine both for optimal layout solutions.</p>
            <a className='pl-4 text-blue-700 font-medium cursor-pointer hover:text-red-400'>Read more</a>
          </div>
        </div>
        <div className=' bg-black rounded-3xl shadow-lg lg:h-115 shadow-blue-400'>
          <div>
            <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80" className='h-50 w-full object-cover rounded-t-3xl' alt="" />
          </div>
          <div>
            <h1 className='font-bold text-blue-700 pt-3 pl-4'>The Future of Web Development</h1>
            <p className='text-[14px] pl-4 pt-3 text-[rgb(127,118,113)]'>Posted on June 12, 2024</p>
            <p className='pl-4 pt-3'>Introduction to DevOps practices and tools that every developer should be familiar with. Covering CI/CD pipelines, containerization, monitoring, and infrastructure as code.</p>
            <a className='pl-4 text-blue-700 font-medium cursor-pointer hover:text-red-400'>Read more</a>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}
