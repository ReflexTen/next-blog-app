import { NextResponse } from "next/server";
import { posts } from "../posts";
import { cookies, headers } from "next/headers";

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }
) {
    const { id: postId } = await params;
    const id = Number(postId);

    const results = posts.filter(item => item.id !== id);


    const headerList = await headers()
    const type = headerList.get('Content-Type')

    const cookieList = await cookies()
    const coo1 = cookieList.get('Cookie_1')?.value

    return NextResponse.json({ id, type, coo1, results });
}