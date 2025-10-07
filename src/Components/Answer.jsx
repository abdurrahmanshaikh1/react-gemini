import React, { useEffect, useState } from 'react'
import { checkHeading, replaceHeadingStarts } from '../Helper'
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const Answer = ({ user, index, totalResult, type }) => {

    const [heading, setHeading] = useState(false)
    const [answer, setAnswer] = useState(user)

    // console.log(user,key)
    useEffect(() => {
        if (checkHeading(user)) {
            setHeading(true)
            setAnswer(replaceHeadingStarts(user))
        }

    }, [])

    const renderer = {
        code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
                <SyntaxHighlighter
                    {...props}
                    language={match[1]}
                    style={dark}
                >
                    {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
            ) : (
                <code {...props} className={className}>
                    {children}
                </code>
            );
        }
    };


    return (
        <>
            {
                index==0 && totalResult > 1 ? (
                    <div className='pt-2 text-lg block text-white'>{answer}</div>
                ) : heading ? (
                    <div className='pt-2 text-lg block text-white'>{answer}</div>
                ) : (
                    <div className={type === 'q' ? 'pl-1' : 'pl-5'}>
                        <ReactMarkdown components={renderer}>{answer}</ReactMarkdown>
                    </div>
                )
            }



        </>
    )
}

export default Answer