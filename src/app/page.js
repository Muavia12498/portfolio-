  import React from 'react'
  import Hero from './component/Hero'
  import Project from './component/Project'
  import Recentwork from './component/rencentproject'
  import Together from './component/Together'
   import Head from 'next/head'
  
  export default function  Home 
  () {
    return (
      <div>


         <Hero/>
         <Project/>
         <Recentwork/>
         <Together/>
        
      </div>
    )
  }
  