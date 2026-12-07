"use client";

import dynamic from "next/dynamic";

const ClientOnly = dynamic(() => import("./_client-only"), { ssr: false });

function Home() {
	return <ClientOnly />;
}

export default Home;
