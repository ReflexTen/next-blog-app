import { NextResponse } from "next/server";
import { posts } from "./posts";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const query = searchParams.get('q')
    let curruntePosts = posts

    if (query) {
        curruntePosts = curruntePosts.filter(item => item.title.toLowerCase().includes(query.toLowerCase()))
    }

    return NextResponse.json(curruntePosts)
}

export async function POST(request: Request) {
    const body = await request.json()

    console.log(body);

    return NextResponse.json({ body })
}