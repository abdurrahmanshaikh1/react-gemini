import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import RecentSearch from './Components/RecentSearch'
import QuestionAnswer from './Components/QuestionAnswer'
// import {URL} from './constant'

const App = () => {
  const [query, setQuery] = useState("")
  const [result, setResult] = useState([])

  const [recentHistory, setRecentHistory] = useState(JSON.parse(localStorage.getItem('history')))
  const [selectedHistory, setSelectedHistory] = useState('')
  const [loader, setLoader] = useState()
  const scrollToAns = useRef();


  // const askQuestion = async (questionText) => {
  //   try {
  //     const payload = {
  //       contents: [
  //         {
  //           parts: [{ text: askQuestion }],
  //         },
  //       ],
  //     };

  //     const res = await axios.post(
  //       "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyA2qNxAvvRzPZuaqZBr5aAopLD-O8-xJD0",
  //       payload,
  //       {
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //       }
  //     );

  //     console.log(res);
  //     // const aiText = res.data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response found.";
  //     // setResponse(aiText);
  //   } catch (error) {
  //     console.error("Error fetching AI response:", error);
  //     // setResponse("Something went wrong. Check the console for details.");
  //   }
  // };

  // useEffect(() => {
  //   askQuestion()
  // }, [])



  const askQuestion = async () => {
    if (!query && !selectedHistory) {
      return false
    }

    if (query) {
      if (localStorage.getItem('history')) {
        let history = JSON.parse(localStorage.getItem('history'))
        history = [query, ...history]
        localStorage.setItem('history', JSON.stringify(history))
        setRecentHistory(history)
      } else {
        localStorage.setItem('history', JSON.stringify([query]))
        setRecentHistory([query])
      }
    }

    const payloadData = query ? query : selectedHistory
    const payload = {
      "contents": [{
        "parts": [{ "text": payloadData }]
      }]
    }

    setLoader(true);
    let response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyA2qNxAvvRzPZuaqZBr5aAopLD-O8-xJD0", {
      method: "POST",
      body: JSON.stringify(payload)
    })

    response = await response.json();

    let dataString = response.candidates[0].content.parts[0].text;
    dataString = dataString.split("* ");
    dataString = dataString.map((item) => item.trim())
    // console.log(dataString)

    setResult([...result, { type: "q", text: query ? query : selectedHistory }, { type: "a", text: dataString }])
    setQuery('')

    setTimeout(() => {
      scrollToAns.current.scrollTop = scrollToAns.current.scrollHeight;
    }, 500);

    setLoader(false)

  }


  const btnHandler = () => {
    askQuestion(query)
  }
  // console.log(result)

  // console.log(recentHistory)

  const isEnter = (event) => {
    // console.log(event.key)
    if (event.key == 'Enter') {
      askQuestion();
    }
  }

  useEffect(() => {
    // console.log(selectedHistory) 
    askQuestion()

  }, [selectedHistory])

  {/* Dark mode feature */}
  const [darkMode, setDarkMode] = useState('dark')
  useEffect(() => {
    if (darkMode=='dark') {
      document.documentElement.classList.add('dark')
    }else{
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])
  
  return (
    
    <>
    <div className={darkMode=='dark' ? 'dark' : 'light'}>
      <div className="grid grid-cols-5 h-screen text-center">
        <select onChange={(event)=> setDarkMode(event.target.value) } className='fixed dark:text-white text-zinc-700 bottom-0 p-5 outline-none '>
          <option className='dark:bg-zinc-700 bg-zinc-100' value='dark'>Dark</option>
          <option className='dark:bg-zinc-700 bg-zinc-100' vlaue='light'>Light</option>
        </select> 

        {/* Left Sidebar */}

        <RecentSearch recentHistory={recentHistory} setRecentHistory={setRecentHistory} setSelectedHistory={setSelectedHistory}/>

        {/* Main Content */}
        <div className="col-span-4 flex flex-col p-10 overflow-y-auto">

            <h1 className='text-4xl pb-1 bg-clip-text text-transparent bg-gradient-to-r from-pink-700 to-violet-700'>
              Hello User, Ask me Anything</h1>

            {
              loader ?  <div role="status">
            <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-purple-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
              <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
            </svg>
            <span className="sr-only">Loading...</span>
          </div> : null
            }
         


          {/* Response Box */}
          <div ref={scrollToAns}
            className="flex-1 overflow-y-auto mb-5 p-4 rounded-xl dark:text-zinc-300 text-zinc-800 scrollbar-hide">
            {/* {result || "AI response will appear here..."} */}

            <ul>
              {
                result.map((item, index) => (
                 <QuestionAnswer key={index} item={item} index={index}/>
                ))
              }
            </ul>


          </div>

          {/* Input Box */}
          <div className="dark:bg-zinc-800 w-1/2 p-1 pr-5 dark:text-white text-zinc-800 m-auto rounded-4xl border border-zinc-700 flex h-16">
            <input
              value={query}
              onKeyDown={isEnter}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full h-full p-3 outline-none rounded-l-3xl  "
              type="text"
              placeholder="Ask me anything"
            />
            <button
              onClick={btnHandler}
              className=" px-5  cursor-pointer"
            >
              Ask
            </button>
          </div>
        </div>
      </div >
      </div>

    </>
  )
}

export default App











