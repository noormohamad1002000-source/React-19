import React from 'react'

const App = () => {

  const details = [{
    name: "Sikander",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCqzvXXFbIutgfACH1n6D1immD0vuJyyf87MfyIOYTrlB7EGVj13JggNL_gQT8yrmjizYHk8jMkR2kcJhviZQnaB0yhK3_Ug62uMlnSQ&s=10",

  }]

    function btn (){
    return alert("Button clicked")
  }

  return (
    <div>
      {
        details.map(({ name, image, }) => (
          <div>
            <h1>{name}</h1>
            <img height={200} src={image} alt="Hrithik Roshan" />

            <ul>
              <li>Invent new trafic lights</li>
              <li>Rehearse a movie scene</li>
              <li>Improve the spectrum technology</li>
            </ul>

            <button onClick={btn} > Click me </button>
          </div>
        ))
      }

    </div>
  )
}

export default App
