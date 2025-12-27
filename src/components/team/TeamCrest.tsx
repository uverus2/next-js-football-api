import Image from "next/image";
import {TeamData} from "../../../types/football/team";

export default function TeamCrest({team} : {team: TeamData|null}) {
    return (
        <div>
            { team?.crest && <Image src={team?.crest ?? ''} height={100} width={200} alt={team?.name ?? ''} /> }
        </div>
    )
}