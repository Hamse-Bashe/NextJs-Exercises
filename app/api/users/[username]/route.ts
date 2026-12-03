import { NextResponse } from "next/server";

interface Params {
    params: Promise<{
        username: string
    }>
}

export async function GET(request: Request, {params}: Params){

    const {username} = await params;

    return NextResponse.json({ username: `${username}` })
}