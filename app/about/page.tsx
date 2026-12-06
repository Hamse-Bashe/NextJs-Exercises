import React from 'react'
// export const dynamic = "force-static"

const AboutUs = async() => {

    // Static Page Exercise
    "use cache";

  return (
    <div>
        <h1>About Us {(new Date().toLocaleTimeString())} </h1>
    </div>

  )
}

export default AboutUs