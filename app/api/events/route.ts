import {NextRequest, NextResponse} from "next/server";
// Request something from API, Respond back
import connectDB from "@/lib/mongodb";
import Event from '@/database/event.model';
export async function POST(req: NextRequest) { //post as in post-request
    try {
        await connectDB(); //the cache connection thing

        const formData = await req.formData();
        let event;
        try {
            event = Object.fromEntries(formData.entries());
        } catch (e) {
            return NextResponse.json({message: 'Invalid JSON data format.'}, {status: 400})
        }

        const createdEvent = await Event.create(event);

        return NextResponse.json({message: 'Event created successfully.', event: createdEvent}, {status: 201});

    } catch(e) {
        console.error(e);
        return NextResponse.json({message: 'Event Creation Failed', error: e instanceof Error ? e.message: 'Unknown'}, {status:500}) //if error is instance of error, get the message, else message is unknown
    }
}