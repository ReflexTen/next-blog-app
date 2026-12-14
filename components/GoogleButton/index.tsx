"use client";
import { signIn } from "next-auth/react";
export const GoogleButton = () => <button className="google-button" onClick={() => signIn("google")}>Sign in with Google</button>;
