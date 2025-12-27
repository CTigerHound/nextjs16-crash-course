'use client';
import Image from'next/image';
/*button needs to be own thing because onClick necessitates client*/
const ExploreBtn = () => {
    return (
        <button type="button" id="explore-btn" className="mt-7 max-auto" onClick={() => console.log('CLICK')}>
            <a href="#events">
                Explore Events
                <Image src="/next.svg" alt="arrow-down" width={24} height={24}/>
            </a>
        </button>
    )
}
export default ExploreBtn
