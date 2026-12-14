"use client"
import React from 'react'

function posts({ news = "Opportunity knocking", number }: { news?: string; number?: number }) {
  return (
    <div>
        <div>9/06/2026</div>
        <div className="bg-gray-400 rounded-2xl h-60 w-70 text-3xl">{number}</div>
        <div>{news}</div>
        <div>
            <span>17 Comments:</span>
            <span>{" "}</span>
            {/* <span>mark commented</span> */}
        </div>
        {/* <input type="text" className="w-70 h-10 bg-gray-300 rounded-2xl pl-2"/> */}
        <div></div>
    </div>
  )
}

export default posts