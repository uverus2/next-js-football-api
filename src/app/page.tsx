import {JSX, Suspense} from "react";
import List from "@/components/competition/List";
import Loading from "@/components/Loading";
import {CompetitionDataWrapper} from "@/components/competition/DataWrapper";

export default function Home(): JSX.Element {
  return (
      <main>
       <article>
         <h2 className='text-4xl text-gray-800 text-center'>Select your competition</h2>
         <Suspense fallback={<Loading />}>
             <CompetitionDataWrapper>
                 <List />
             </CompetitionDataWrapper>
         </Suspense>
       </article>
      </main>
  )
}