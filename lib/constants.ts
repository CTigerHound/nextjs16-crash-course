export type EventItem = {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

// curated list of upcoming dev events
export const events: EventItem[] = [
    {
        image: '/file.svg',
        title: 'Event 1',
        slug: 'event-1',
        location: 'location-1',
        date: 'Date-1',
        time: 'Time-1',
    },
    {
        title: "KubeCon",
        image: "/file.svg",
        slug: "kubecon-2026",
        location: "Vienna, Austria",
        date: "2026-03-28",
        time: "2:30 PM",
    }
]