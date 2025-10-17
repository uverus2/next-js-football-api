'use client'

import { JSX } from "react";
import {CompetitionProvider} from "@/context/CompetitionContext";
import List from "@/components/competition/List";

export default function Home(): JSX.Element {
  return (
      <main>
       <article>
         <h1 className='text-4xl text-gray-800 text-center'>Select your competition</h1>
         <CompetitionProvider>
           <List />
         </CompetitionProvider>
       </article>
      </main>
  )
}