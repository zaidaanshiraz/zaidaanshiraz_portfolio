import Head from 'next/head'
import { MotionConfig } from 'framer-motion'
import '../styles/globals.css'

export default function App({ Component, pageProps }) {
  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Mohammed Zaidaan Shiraz — Data & Analytics Engineer, Applied AI & Hybrid RAG Builder, and Full-Stack Developer."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <title>Mohammed Zaidaan Shiraz | Data, AI &amp; Full-Stack Portfolio</title>
      </Head>
      <Component {...pageProps} />
    </MotionConfig>
  )
}
