import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import {events} from "@/lib/constants";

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
const Page = () => {
    return (
        <section>
            <h1 className="text-center text-4xl">Welcome to <br/> Next.js 16</h1>

            <ExploreBtn />

            <div className="mt-20 space-y-7">
                <h3>Featured Events</h3>

                <ul className="events">
                    {events.map((event) => (
                        <li key={event.title}>
                            <EventCard {...event} />
                        </li> //spread event properties?? /*opening with parentheses instead of curlies makes an automatic return*/
                    ))}
                </ul>
            </div>
        </section>
    )
}
export default Page
