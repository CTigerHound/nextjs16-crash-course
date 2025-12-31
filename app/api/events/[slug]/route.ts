import {NextRequest, NextResponse} from "next/server";
import connectDB from "@/lib/mongodb";
import {EventModel} from "@/database";

type RouteParams = {
    params: Promise<{
        slug: string;
    }>;
}

//get /api/events/[slug]
//fetches a single event by its slug

export async function GET(
    req: NextRequest,
    {params}: RouteParams
): Promise<NextResponse> {
    try {
        await connectDB();

        const {slug} = await params;
        if (!slug || slug.trim() === '') {
            return NextResponse.json({message: 'Invalid or missing slug parameter'}, {status: 400})
        }

        const sanitizedSlug = slug.trim().toLowerCase();
        const event= await EventModel.findOne({slug: sanitizedSlug}).lean();
        if (!event) {
            return NextResponse.json({message: `Event with slug ${sanitizedSlug}`}, {status: 404})
        }
        return NextResponse.json({message: 'event fetched successfully', event}, { status: 200 });
    } catch(error) {
    /*if (process.env.NODE.ENV === 'development') {
        console.error('Error fetching event by slug:', error)
    }*/ //logs an error if app is in development--no Node.Env variable, I have
    if (error instanceof Error) {
        if (error.message.includes('MONGODB_URI')) {
            return NextResponse.json({message: 'Data configuration error'}, {status: 500})
        }
        return NextResponse.json({message: 'Failed to fetch event', error: error.message}, {status: 400})
    }
    return NextResponse.json(
        {message: 'An unexpected error has occured' },
        {status:500}
    );
    }
}