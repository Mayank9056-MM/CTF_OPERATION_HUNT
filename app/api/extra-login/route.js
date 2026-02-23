import { NextResponse } from "next/server";

const CREDENTIALS = {
    "Ibharim_admin": "password",
};

const FLAG = "CTF{yougottheaccess}";

export async function POST(req) {
    const { username, password } = await req.json();

    if (CREDENTIALS[username] === password) {
        return NextResponse.json({ success: true, flag: FLAG });
    }

    return NextResponse.json({ success: false, message: "Incorrect credentials" }, { status: 401 });
}