import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import { Evnt } from "@/database";
import {cacheLife} from "next/cache";

/*const events = [
    {
        image: '/file.svg',
        title: 'Event 1',
        slug: 'event-1',
        location: 'location-1',
        date: 'Date-1',
        time: 'Time-1',
    },
    {image: '/images/event2.png', title: 'Event 2'},
]
*/
/*const {readFile} = require('fs').promises;
async function hello() {
    const file = await readFile("./test.txt", "utf8");
}
*/

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
async function Page() {
    'use cache';
cacheLife('hours')
    const response = await fetch(`${BASE_URL}/api/events`);
    const {events} = await response.json();
    return (
        <section>
            <h1 className="text-center text-4xl">Welcome to <br/> Next.js 16</h1>

            <ExploreBtn />

            <div className="mt-20 space-y-7">
                <h3>Featured Events</h3>

                <ul className="events">
                    {events && events.length > 0 && events.map((event: Evnt) => (
                        <li key={event.title}>
                            <EventCard {...event} />
                        </li> //... just means EventCard {title=event.title, etc.} /*opening with parentheses instead of curlies makes an automatic return*/
                    ))}
                </ul>
            </div>
        </section>
    )
}
export default Page