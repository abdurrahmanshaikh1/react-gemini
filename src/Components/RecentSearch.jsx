import React from 'react'

const RecentSearch = ({recentHistory , setRecentHistory , setSelectedHistory}) => {

    const clearHistory = () => {
        localStorage.clear();
        setRecentHistory([])
    }

    return (
        <>
            <div className="col-span-1 dark:bg-zinc-800 bg-red-100 pt-3">
                <h1 className='text-xl  dark:text-white text-zinc-800 flex justify-center gap-2'>
                    <span>Recent History</span>
                    <button onClick={clearHistory} className=' cursor-pointer dark:fill-white fill-zinc-800'><svg xmlns="http://www.w3.org/2000/svg" height="32px" viewBox="0 -960 960 960" width="20px" ><path d="m400-325 80-80 80 80 51-51-80-80 80-80-51-51-80 80-80-80-51 51 80 80-80 80 51 51Zm-88 181q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480Zm-336 0v480-480Z" /></svg></button>
                </h1>
                <ul className='flex flex-col text-left overflow-auto text-sm space-y-1 '>
                    {
                        recentHistory && recentHistory.map((item , index) => (
                            <li key={index} onClick={() => setSelectedHistory(item)}
                                className='p-1 pl-5 dark:text-zinc-400 text-zinc-700  cursor-pointer dark:hover:bg-zinc-700 dark:hover:text-zinc-200 hover:bg-red-200 hover:text-zinc-800 truncate'>{item}</li>
                        ))
                    }
                </ul>

            </div>
        </>
    )
}

export default RecentSearch