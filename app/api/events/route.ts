import {NextRequest, NextResponse} from "next/server";
import {v2 as cloudinary} from 'cloudinary';
// Request something from API, Respond back
import connectDB from "@/lib/mongodb";
import EventModel from '@/database/event.model';

//

export const runtime = "nodejs";

export async function POST(req: NextRequest) { //post as in post-request
    try {
        await connectDB(); //the cache connection thing

        const formData = await req.formData();
        let event;
        const file = formData.get('image') as File;
        if (!(file instanceof File)) {
            return NextResponse.json({message: 'file is not of type File'})
        }
        try {
            event = Object.fromEntries([...formData.entries()].filter(([key])=>key !== 'image'));
        } catch (e) {
            return NextResponse.json({message: 'Invalid JSON data format.'}, {status: 400})
        }

        if (!file) return NextResponse.json({message: 'Image file is required'}, {status: 400})

        let tags = JSON.parse(formData.get('tags') as string);
        let agenda = JSON.parse(formData.get('agenda') as string);


        const arrayBuffer = await file.arrayBuffer(); //access to blob data--Binary large object
        const buffer = Buffer.from(arrayBuffer);

        const uploadResult = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream({resource_type: 'image', folder: 'crashcourse1'}, (error, result) => {
                if (error) return reject(error); //reject/eject? from function?
                resolve(result)
            }).end(buffer);
        });

        event.image = (uploadResult as {secure_url: string}).secure_url;

        const createdEvent = await EventModel.create({
            ...event as any,
            title: event.title,
            image: event.image,
            slug: event.slug,
            location: event.location,
            date: event.date,
            time: event.time,
            mode: event.mode,
            audience: event.audience,
            tags: tags,
            agenda: agenda,
        });

        return NextResponse.json({message: 'Event created successfully.', event: createdEvent}, {status: 201});

    } catch(e) {
        console.error(e);
        return NextResponse.json({message: 'Event Creation Failed', error: e instanceof Error ? e.message: 'Unknown'}, {status:500}) //if error is instance of error, get the message, else message is unknown
    }
}

export async function GET() {
    try {
        await connectDB();

        const events = await EventModel.find().sort({createdAt:-1})

        return NextResponse.json({message: 'Events fetched successfully', events}, {status:200});
    }catch(e) {
        return NextResponse.json({message:'Event fetching failed', error:e}, {status:500});
    }
}