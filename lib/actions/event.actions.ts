"use server";

import connectDB from "@/lib/mongodb";
import EventModel from "@/database/event.model";

export const getSimilarEventsBySlug = async (slug: string) => {
    try {
        await connectDB();

        const event = await EventModel.findOne({slug});
        if (!event) return[];

        return await EventModel.find({
            _id: {$ne: event._id},
            //tags: {$in: event.tags},
        }).lean();
    } catch {
        return[];
    }
}