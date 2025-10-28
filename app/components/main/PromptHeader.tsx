"use client"

import { RandomHeaders } from "@/lib/data"
import { useEffect, useState } from "react"

export default function PromptHeader() {
    const [headerText, setHeaderText] = useState<string>("")
    useEffect(() => {
        function generateRandomHeader() {
            const randomHeader = RandomHeaders[Math.floor(Math.random() * 3)]
            setHeaderText(randomHeader)
        }
        generateRandomHeader()
    })

    return (
        <div className="flex flex-row gap-2">
            <h1 className="text-3xl font-bold bg-linear-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                {headerText.slice(0,headerText.length-2)}
            </h1>
            <h1 className="text-3xl">{headerText.slice(headerText.length-2,headerText.length)}</h1>
        </div>
    )
}