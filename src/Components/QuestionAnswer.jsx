import React from 'react'
import Answer from './Answer'

const QuestionAnswer = ({item , index}) => {
  return (
    <>
     <div key={index + Math.random()} className={item.type == 'q' ? 'flex justify-end' : ''}>
                    {
                      item.type == 'q' ?
                        <li key={index + Math.random()}
                          className='text-right p-2 border-7 dark:border-zinc-700  dark:bg-zinc-700 bg-red-100 border-red-100 rounded-tl-full rounded-br-full rounded-bl-full w-fit'
                        ><Answer user={item.text} totalResult={1} index={index} type={item.type} /></li>
                        : item.text.map((ansItem, ansIndex) => (
                          <li key={ansIndex + Math.random()} className='text-left p-1 '><Answer user={ansItem} totalResult={item.text.length} type={item.type} index={ansIndex} /></li>
                        ))
                    }
                  </div>
    </>
  )
}

export default QuestionAnswer