"use client";
export default function Error({ reset }: { reset: () => void }) { return <section className="wrap grid min-h-[80svh] place-content-center text-center"><h1 className="display text-4xl">Something went wrong</h1><button onClick={reset} className="btn mt-8 justify-self-center">Try again</button></section>; }
