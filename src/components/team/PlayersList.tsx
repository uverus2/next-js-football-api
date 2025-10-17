'use client'

import {SquadMember} from "../../../types/football/team";
import Player from "@/components/team/Player";

export default function PlayersList({ players }: {players: SquadMember[]}) {
   return (
       <div className='grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5'>
           { players.map((player: SquadMember) => <Player key={player.id} player={player} />) }
       </div>
   );
}