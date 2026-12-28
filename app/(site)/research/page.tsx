import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'classroomtools.io', robots: { index: false } }

// The research page is retired. Old links and bookmarks land on the homepage.
export default function RetiredResearchPage() {
  return <>
    <meta httpEquiv="refresh" content="0;url=/" />
    <p className="index-wrap" style={{ paddingBlock: 64, fontSize: 17 }}>This page has been retired. <Link href="/">Go to the classroom tools</Link></p>
  </>
}
