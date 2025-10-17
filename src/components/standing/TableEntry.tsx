import {TableEntryType} from "../../../types/football/generics";
import Image from "next/image";
import {useRouter} from "next/navigation";

export default function TableEntry({ entry, lastItem, isEvenItem } : { entry: TableEntryType, lastItem: boolean, isEvenItem: boolean }) {
   const router = useRouter();

   const goToRoute = () => {
       router.push(`/team/${entry.team.id}`)
   }

    return (
        <tr onClick={goToRoute} className={`text-left hover:cursor-pointer hover:bg-cyan-700  p-2 ${isEvenItem ? 'bg-cyan-400' : 'bg-cyan-500'}`}>
            <td className={`font-bold p-3 flex flex-row gap-x-3  ${lastItem && 'rounded-bl-2xl pb-4' }`}>
                { entry?.position ?? 0  }.
                {<Image src={entry.team.crest ?? ''} width={25} height={25} alt={entry?.team?.shortName ?? '' } />}
                { entry?.team?.shortName ?? '' }
            </td>
            <td className='font-bold'> {entry.playedGames} </td>
            <td> {entry.won} </td>
            <td> {entry.draw} </td>
            <td> {entry.lost} </td>
            <td> {entry.goalDifference} </td>
            <td className={`font-bold ${lastItem && 'rounded-br-2xl' }`}> {entry.points} </td>
        </tr>
    );
}