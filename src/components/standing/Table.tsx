import {TableEntryType} from "../../../types/football/generics";
import TableEntry from "@/components/standing/TableEntry";

export default function Table({table} : { table: TableEntryType[] }) {
    console.log(table);

    const sortByPosition = (teamA: TableEntryType, teamB: TableEntryType): number => {
        if(teamA < teamB) {
            return -1
        }else if(teamA > teamB) {
           return 1
        }else {
            return 0;
        }
    }

    const standing: TableEntryType[] = table.sort(sortByPosition);

    const isEntryLastItem = (entryIndex: number): boolean => {
        return standing.length === entryIndex
    }

    const isEveryOther = (itemIndex: number): boolean => {
        return itemIndex % 2 === 0;
    }

    return (
      <section className='w-full'>
        <table className='w-full'>
           <tbody>
               <tr className='text-left pb-5 bg-cyan-700'>
                   <th className='p-3 rounded-tl-2xl'>Team</th>
                   <th>MP</th>
                   <th>W</th>
                   <th>D</th>
                   <th>L</th>
                   <th>GD</th>
                   <th className='rounded-tr-2xl'>PT</th>
               </tr>
               { standing.map((entry: TableEntryType, index: number)=>
                   <TableEntry key={index} entry={entry} isEvenItem={isEveryOther(index)} lastItem={isEntryLastItem(index + 1)} />
               )}
           </tbody>
        </table>
      </section>
    );
}