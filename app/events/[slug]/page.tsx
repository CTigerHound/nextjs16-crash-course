import {notFound} from "next/navigation";
import Image from "next/image";
import BookEvent from "@/components/BookEvent";
import {Evnt} from "@/database";
import {getSimilarEventsBySlug} from "@/lib/actions/event.actions";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const EventDetailItem = ({icon, alt, label}: {icon: string, alt: string, label:string}) => (
    <div className="flex-row gap-2 item-center">
        <Image src={icon} alt={alt} width={17} height={17} />
        {label}
    </div>
)

const EventAgenda=({agendaItems}: {agendaItems: string[]}) => (
    <div className="Agenda">
        <h2> Agenda</h2>
        <ul>
            {agendaItems.map((item) => (
                <li key={item}> {item} </li>
            ))}
        </ul>
    </div>
)

const EventTags=({tags}: {tags: string[]}) => (
    <div className="flex flex-row gap-1.5 flex-wrap">
        {tags.map((tag) => (
            <div key={tag}>{tag}</div>
            ))}
    </div>
)

const EventDetailsPage = async ({params}: {params: Promise<{ slug: string }>})=>{
    const {slug} = await params;
    const request = await fetch(`${BASE_URL}/api/events/${slug}`);
    const {event} = await request.json();

    if (!event) return notFound();

    const bookings = 10;

    //const similarEvents: Evnt[] = await getSimilarEventsBySlug(slug);

    return (
        <div id={"event"}>
            <div className="header">
                <h1>Event Description</h1>
                <p className="mt-2">{event.description}</p>
            </div>
            <div className="details">
                {/*left side*/}
                <div className="content float-left">
                    <Image src={event.image} alt="Event Banner" width={800} height={800} className="banner" />
                    <section className="flex-col-dap-2">
                        <h2>Event details</h2>
                        <EventDetailItem icon="/file.svg" alt="calander" label={event.date} />
                        <EventDetailItem icon="/file.svg" alt="calander" label={event.date} />
                        <EventDetailItem icon="/file.svg" alt="calander" label={event.date} />
                    </section>

                    <EventAgenda agendaItems={JSON.parse(event.agenda[0])} />
                    <EventTags tags={JSON.parse(event.tags[0])} />
                </div>
                {/*right side*/}
                    <aside className="float-right mt-5 booking border-solid border-black border-8 p-2">
                        <div>
                            <p className={"text-lg font-semibold"}>Book Event</p>
                            {bookings >0? (
                                <p className="text-sm">
                                    Join the {bookings} people who have already booked their spot!
                                </p>
                            ): (
                                <p className="text-sm">
                                    Be the first to book your spot!
                                </p>
                            )}
                            <BookEvent />
                        </div>

                    </aside>
            </div>

            <div className="flex w-full flex-col gap-4 pt-20">
                <h2 className="tx-large">Similar Events</h2>
            </div>

        </div>
    )
}
export default EventDetailsPage