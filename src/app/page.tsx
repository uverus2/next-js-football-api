'use client'

import { JSX } from "react";
import {CompetitionProvider} from "@/context/CompetitionContext";
import List from "@/components/competition/List";
import {useSession} from "next-auth/react";
import {FavouriteClubs} from "@/components/competition/FavouriteClubs";

export default function Home(): JSX.Element {
    const { status } = useSession();

  return (
      <main>
       <article>
         { status === 'authenticated' &&  <FavouriteClubs /> }
         <h2 className='text-4xl text-gray-800 text-center'>Select your competition</h2>
         <CompetitionProvider>
           <List />
         </CompetitionProvider>
       </article>
      </main>
  )
}