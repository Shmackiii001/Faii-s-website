"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function Component({
  linkToSignInPage = false,
}: {
  linkToSignInPage?: boolean;
}) {
  const { data: session, status } = useSession();
  if (status === "loading") return <p>Loading…</p>;
  if (session) {
    return (
      <>
        Signed in as {session.user?.email} <br />
        <button onClick={() => signOut()}>Sign out</button>
      </>
    )
  }
  return (
    <>
      Not signed in <br />
      {linkToSignInPage ? (
        <Link href="/auth/signin">Sign in</Link>
      ) : (
        <button onClick={() => signIn("google")}>Sign in with Google</button>
      )}
    </>
  )
}
