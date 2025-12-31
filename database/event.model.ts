// models/Event.ts  //SHOULD this be in a different file in a different folder?? Why?
import mongoose, { Schema, Model, Document} from "mongoose";
import {EventItem} from "@/lib/constants";
export interface Evnt extends EventItem, Document{
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
    mode: string;
    audience: string;
    agenda: string[];
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

const EventSchema = new Schema<Evnt>({
    title: {type: String, required: true, maxlength: [100, 'Title cannot exceed 100 characters']}, //second thing is err messagge? Should also have one for "required"
    image: {type: String, required: [true, 'Image URL required'], trim: true}, //all these can be trimmed? remove leading and trailing spaces, but not middle
    slug: {type: String, required: true, unique: true, trim: true, lowercase: true},
    location: {type: String, required: true},
    date: {type: String, required: true},
    time: {type: String, required: true},
    mode: {
        type: String,
        required: true,
        enum: {
            values: ['online', 'offline', 'hybrid'],
            message: 'Mode must be either online, offline, or hybrid',
        }
    },
    audience: {type: String, required: true},
    agenda: {type: [String], default: []},
    tags: {type: [String], default: []},
},
    {timestamps: true} //autogenerates createdAt and updatedAt
    /*createdAt: { type: Date, default: () => new Date() },
    updatedAt: { type: Date, default: () => new Date() } */
);

//pre-save hook for slug generation and data normalization
EventSchema.pre("save", async function (next) { //run middleware before Event is saved
    const event = this as Evnt; //this refers to the document being saved. Line is also a type cast

    if (event.isModified('title') || event.isNew) {
        event.slug = generateSlug(event.title);
    }

    //normalize date to ISO format
    if (event.isModified('date')) {
        event.date = normalizeDate(event.date);
    }

    //Normalize time format HH:MM
    if (event.isModified('time')) {
        event.time = normalizeTime(event.time);
    }
    //next(); continues with save operation. From Mongoose methinks. But not needed for async funciton. Next(); not callable
});

function generateSlug(title: string): string {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")   // remove special characters
        .replace(/\s+/g, "-")      // replace spaces with hyphens
        .replace(/-+/g, '-') // replace multiple hyphens with single hyphen
        //could also remove leading/trailing hyphens, but slug and title already do that
}

function normalizeDate(datestring: string): string {
    const date = new Date(datestring);
    if (isNaN(date.getTime())) {
        throw new Error ('Invaliddate format');
    }
    return date.toISOString().split('T')[0]; // Return YYY-MM-DD
}

function normalizeTime(time: string): string {
    const [hours, minutes] = time.split(":");
    const h = hours.padStart(2, "0");
    const m = minutes.padStart(2, "0");

    return `${h}:${m}`;
    //this function is sort of bad, it could do a lot more. Doesn't check out-of-range numbers.
}

//Create unique index on slug 4 better performance
//Actually don't because it causes a duplicate schema index warning?

const EventModel: Model<Event> =
    mongoose.models.Event || mongoose.model("Event", EventSchema);




export default EventModel;

/*validate: (for required agenda) {
    validator: (v:string[]) => v.length > 0,
    message: 'At least one agenda item is required',
    },
 */