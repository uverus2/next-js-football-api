import {useEffect, useState} from "react";
import {TeamType} from "../../../types/football/generics";
import {useSession} from "next-auth/react";
import {getFavourites, UserTeams} from "@/actions/favourites";
import {ResponseObject} from "../../../types/actions/responseGenerics";

export function FavouriteClubs() {
    const { data: session } = useSession()
    const userId: string | undefined = session?.user?.id;

    const [clubs, setClubs] = useState<TeamType[]>()
    console.log(clubs, setClubs);

    const getUserTeams = async () => {
        try {
            const result: ResponseObject<{teams: UserTeams[]}> = await getFavourites(Number(userId) ?? 0);
            console.log(result)
        }catch(error) {
            console.error(error)
        }
    }

    useEffect(() => {
        (async () => {
            await getUserTeams();
        })();
    }, []);

    return (
        <div className='my-4'>
            <h2 className='text-2xl text-gray-800 text-center'>
                Your Favourite Clubs:
            </h2>
        </div>
    )
}