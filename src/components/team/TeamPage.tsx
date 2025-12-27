'use client'

import LikeButton from "@/components/LikeButton";
import Image from "next/image";
import IntroStats from "@/components/team/IntroStats";
import CoachCard from "@/components/team/CoachCard";
import PlayersList from "@/components/team/PlayersList";
import {useEffect, useState} from "react";
import {Coach, SquadMember, TeamData} from "../../../types/football/team";
import {addToFavourites, isTeamInFavourite, removeFromFavourites} from "@/actions/favourites";
import {useSession} from "next-auth/react";
import {ResponseObject} from "../../../types/actions/responseGenerics";


enum Position {
    goalkeeper = 'Goalkeeper',
    defender = 'Defence',
    rightBack = 'Right-Back',
    leftBack = 'Left-Back',
    centerBack = 'Centre-Back',
    midfield = 'Midfield',
    defensiveMidfield = 'Defensive Midfield',
    centralMidfield = 'Central Midfield',
    atackingMidfield = 'Attacking Midfield',
    leftWinger = 'Left Winger',
    rightWinger = 'Right Winger',
    centreForward = 'Centre-Forward',
    offence = 'Offence',
}

interface CategorisedSquad {
    goalkeepers: SquadMember[],
    defenders: SquadMember[],
    midfielders: SquadMember[],
    wingers: SquadMember[],
    forwards: SquadMember[]
}

const categoriseSquad = (squad: SquadMember[]): CategorisedSquad => {
    const categories: CategorisedSquad = {
        goalkeepers: [],
        defenders: [],
        midfielders: [],
        wingers: [],
        forwards: [],
    };

    squad.forEach((player: SquadMember) => {
        switch(player.position) {
            case Position.goalkeeper:
                categories.goalkeepers.push(player);
                break;
            case Position.defender:
            case Position.leftBack:
            case Position.rightBack:
            case Position.centerBack:
                categories.defenders.push(player);
                break;
            case Position.midfield:
            case Position.defensiveMidfield:
            case Position.atackingMidfield:
            case Position.centralMidfield:
                categories.midfielders.push(player);
                break;
            case Position.leftWinger:
            case Position.rightWinger:
                categories.wingers.push(player);
                break;
            case Position.centreForward:
            case Position.offence:
                categories.forwards.push(player);
                break;
        }
    });

    return categories;
}

interface Props {
    team: TeamData | null,
    coach: Coach | null,
    squad: SquadMember[],
    teamId: string
}

export default function TeamPage({team, coach, squad, teamId}: Props) {
    const {data: session} = useSession();
    const {goalkeepers, defenders, midfielders, wingers, forwards} = categoriseSquad(squad);
    const [isLiked, setIsLiked] = useState<boolean>(false);

    const checkIfTeamIsFavourite = async () => {
        try {
            const isLikedResponse: ResponseObject<{ liked: boolean }> = await isTeamInFavourite(session?.user?.id ?? '', teamId);
            if(isLikedResponse?.status === 200) {
                    if(isLikedResponse.data) {
                    setIsLiked(isLikedResponse.data.liked)
                }
            }

        }catch(error) {
            setIsLiked(false);
        }
    }

        useEffect(() => {
            const fetchData: () => Promise<void> = async () => {
                try {
                    await checkIfTeamIsFavourite()
                }catch(error) {
                    console.log(error);
                }
            }

            fetchData();

        }, [teamId]);

    const likeDislikeClub: () => void = async (): Promise<void> => {
        try{
            const isLikedVal: boolean = !isLiked
            setIsLiked(isLikedVal);

            if(isLikedVal) {
                await addToFavourites(session?.user?.id ?? '', teamId)
            }

            if(!isLikedVal) {
                await removeFromFavourites(session?.user?.id ?? '', teamId)
            }
        }catch (error){
            console.error(error)
        }
    }

    return (
        <main className='p-10 bg-cyan-400 rounded-2xl'>
            <section>
                <div className='flex justify-center gap-10 flex-row items-start py-10'>
                   <div className='flex flex-col items-center'>
                       <div>
                           { team?.crest && <Image src={team?.crest ?? ''} height={100} width={200} alt={team?.name ?? ''} /> }
                       </div>
                       <LikeButton isLiked={isLiked} like={ likeDislikeClub }/>
                   </div>
                    <IntroStats team={team}/>
                </div>
            </section>
            <section className='mb-3'>
                <h2 className='text-2xl mb-2 font-bold'>Coach</h2>
                <CoachCard coach={ coach } />
            </section>
            <section>
                <h2 className='text-2xl font-bold'>Squad</h2>
                <div>
                    <h3 className='text-lg my-2 font-bold'>Goalkeepers</h3>
                    <PlayersList players={goalkeepers} />
                </div>
                <div>
                    <h3 className='text-lg my-2 font-bold'>Defenders</h3>
                    <PlayersList players={defenders} />
                </div>
                <div>
                    <h3 className='text-lg my-2 font-bold'>Midfielders</h3>
                    <PlayersList players={midfielders} />
                </div>
                <div>
                    <h3 className='text-lg my-2 font-bold'>Wingers</h3>
                    <PlayersList players={wingers} />
                </div>
                <div>
                    <h3 className='text-lg my-2 font-bold'>Forwards</h3>
                    <PlayersList players={forwards} />
                </div>
            </section>
        </main>
    );
}