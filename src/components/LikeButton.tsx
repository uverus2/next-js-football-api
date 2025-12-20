'use client'

import {useEffect, useState} from "react";

interface Props {
    isLiked: boolean,
    like: () => void
}
export default function LikeButton({ isLiked, like }: Props){
    const [hovered, setHovered] = useState<boolean>(isLiked);

    const mouseEnter: () => void = () => {
        setHovered(!hovered);
    }

    const mouseLeave: () => void = () => {
        setHovered(isLiked);
    }

    useEffect(() => {
       setHovered(isLiked);
    }, [isLiked]);

    return (
        <svg width="50"
             height="50"
             className="cursor-pointer mt-5"
             viewBox="0 -2 20 22"
             fill="none"
             xmlns="http://www.w3.org/2000/svg"
             onMouseEnter={mouseEnter}
             onMouseLeave={mouseLeave}
             onClick={like}
        >
            <path
                fill={hovered ? 'red' : 'white'}
                stroke="black"
                d="M10 18.35L8.55 17.03C3.4 12.36 0 9.27 0 5.5C0 2.41 2.42 0 5.5 0C7.24 0 8.91 0.81 10 2.08C11.09 0.81 12.76 0 14.5 0C17.58 0 20 2.41 20 5.5C20 9.27 16.6 12.36 11.45 17.03L10 18.35Z"
            />
        </svg>
    )
}