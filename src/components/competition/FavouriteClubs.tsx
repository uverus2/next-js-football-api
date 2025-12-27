import {getFavourites, UserTeams} from "@/actions/favourites";
import {ResponseObject} from "../../../types/actions/responseGenerics";
import {getServerSession, Session} from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import FavouritesCard from "@/components/team/FavouritesCard";
import {Suspense} from "react";
import Loading from "@/components/Loading";
import ErrorBoundary from "@/components/ErrorBoundary";
import ShowError from "@/components/ShowError";

export async function FavouriteClubs() {
    const session: Session | null = await getServerSession(authOptions);

    if(session === null) {
        throw new Error('Session data not found');
    }

    const userId: string | undefined = session?.user?.id;
    const favouriteTeams: ResponseObject<{teams: UserTeams[]}> = await getFavourites(Number(userId) ?? 0);

    if(favouriteTeams.data === null){
        const defaultMessage: string = 'Something went wrong';
        const message: string = favouriteTeams.error !== null ?
            (favouriteTeams.error.message !== null ? favouriteTeams.error.message : defaultMessage)
            : defaultMessage;

        throw new Error(message);
    }

    return (
        <div className='my-4'>
            <h2 className='text-4xl text-gray-800 text-center'>
                Your Favourite Clubs:
            </h2>
            <section className='grid grid-cols-3 items-stretch gap-10 text-gray-800'>
                { favouriteTeams.data.teams.map((team: UserTeams) => {
                    return (
                        <Suspense key={team.id} fallback={<div> <Loading /> </div>}>
                            <ErrorBoundary fallback={<ShowError message='Error Loading Team!' />}>
                                <FavouritesCard team={team}/>
                            </ErrorBoundary>
                        </Suspense>
                    )
                })}
            </section>
        </div>
    )
}