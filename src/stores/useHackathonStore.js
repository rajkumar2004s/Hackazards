import { defineStore } from 'pinia'

export const useHackathonStore = defineStore('hackathon', {
  state: () => ({
    tracks: [
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744916239/Screenshot_2025-04-18_002543-removebg-preview_jqm55f.png',
        title: 'Grok Track',
        challenge: 'Build a creative and interactive multimodal application powered by Groq.',
        prize: "Track prizes as mentioned in the 'Prizes' section.",
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744916488/Screenshot_2025-04-18_002747-removebg-preview_znbry1.png',
        title: 'InfinyOn/Fluvio Track',
        challenge: 'Stream, process, and act on real-time data using Fluvio.',
        prize: "Track prizes as mentioned in the 'Prizes' section.",
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744916468/Screenshot_2025-04-18_003016-removebg-preview_jfwqn7.png',
        title: 'Monad Track',
        challenge:
          "Create an engaging blockchain game leveraging Monad's high-performance smart contract platform.",
        prize: "Track prizes as mentioned in the 'Prizes' section.",
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744964618/Screenshot_2025-04-18_135232-removebg-preview_mk8ikf.png',
        title: 'Base Track',
        challenge: "Use Base's tools to create seamless, Web3 - powered consumer applications.",
        prize: "Track prizes as mentioned in the 'Prizes' section.",
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744964190/Screenshot_2025-04-18_134426-removebg-preview_kwllmn.png',
        title: 'Screenpipe Track',
        challenge: 'Capture screen-based data to build smart, secure productivity tools.',
        prize: "Track prizes as mentioned in the 'Prizes' section.",
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744964283/Screenshot_2025-04-18_134646-removebg-preview_skfaip.png',
        title: 'Stellar Track',
        challenge: 'Develop secure and accessible financial applications on Stellar.',
        prize: "Track prizes as mentioned in the 'Prizes' section.",
      },
    ],

    cardDetails: [
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744807131/mjukptlfafuupn8vjlxt.png',
        name: 'Mode',
        data: 'Fully Digital',
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744815161/Screenshot_2025-04-16_201632-removebg-preview_jbpvqo.png',
        name: 'Date',
        data: '11-20 April 2025',
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744815068/rbqmtza0y061nxjbamej.png',
        name: 'Registrations',
        data: '15,000+ Estimated',
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744815249/Screenshot_2025-04-16_201838-removebg-preview_hpyphj.png',
        name: 'Price Pool',
        data: '10,000 USD/8,50,000 INR for top teams',
      },
    ],

    statsData: [
      { name: 'Flagship national Events', data: '4' },
      { name: 'Major and Minor Events', data: '100+' },
      { name: 'Institutions Reached', data: '250+' },
      { name: 'Community Partners', data: '50+' },
      { name: 'Ambassadors and Evangelists', data: '100+' },
      { name: 'Indian states and UTs', data: '25+' },
      { name: 'Countries Reached', data: '10+' },
      { name: 'Sponsers and Partners', data: '50+' },
    ],

    problemStatements: [
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744916239/Screenshot_2025-04-18_002543-removebg-preview_jqm55f.png',
        title: 'Wave AI Magic with Groq.',
        data: 'Build a creative and interactive multimodal application powered by Groq.',
        challenge: `Build a creative and interactive multimodal application powered by Groq, leveraging its capabilities to solve real-world problems with a focus on user experience and innovation. Groq is a next-gen AI hardware company known for its ultra-fast, low-latency AI inference capabilities. Powered by its unique Tensor Streaming Processor (TSP) architecture, Groq delivers blazing performance for tasks involving language, vision, and audio — making it ideal for real-time, multimodal AI applications. Unlike traditional GPUs, Groq offers predictable and deterministic execution, which means smoother and faster user experiences. Whether you're building chatbots, AI copilots, or interactive media tools, Groq lets you push the boundaries of speed and interactivity.`,
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744916468/Screenshot_2025-04-18_003016-removebg-preview_jfwqn7.png',
        title: 'Unleash Blockchain Gameplay with Monad.',
        data: "Create an engaging blockchain game leveraging Monad's high-performance smart contract platform.",
        challenge: `Create an engaging blockchain game on Monad that provides a fun and innovative player experience, leveraging blockchain features for gameplay mechanics. Monad is a next-generation Layer-1 blockchain designed for high-performance smart contracts and scalable decentralized applications. With its parallel execution engine and low-latency consensus, Monad delivers exceptional throughput and minimal fees — making it ideal for real-time, interactive experiences like on-chain games and DeFi protocols. Unlike traditional blockchains, Monad offers EVM compatibility without sacrificing speed, enabling developers to build innovative Web3 apps that feel as fast and seamless as Web2. Whether you're crafting GameFi ecosystems or dApps at scale, Monad gives you the power to build fast, play big, and scale confidently.`,
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744916488/Screenshot_2025-04-18_002747-removebg-preview_znbry1.png',
        title: 'Real-Time Data Experiences with Fluvio.',
        data: 'Stream, process, and act on real-time data using Fluvio.',
        challenge: `Build a data streaming solution using Fluvio to process and manage real-time data flows, delivering scalable and innovative consumer experiences. Fluvio, developed by InfinyOn, is a real-time data streaming platform built to power the next wave of instant, event-driven applications. Designed for low-latency, high-throughput data processing, Fluvio enables developers to stream, transform, and act on data in motion — all within a unified, cloud-native pipeline. With native WebAssembly (Wasm) support and deep integration into modern infrastructure, Fluvio offers a developer-first experience for building scalable, reactive systems. Whether you're creating live analytics dashboards, multiplayer game engines, or real-time AI applications, InfinyOn's Fluvio makes streaming-first architectures fast, flexible, and production-ready.`,
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744964618/Screenshot_2025-04-18_135232-removebg-preview_mk8ikf.png',
        title: 'Craft the Future of Onchain Consumer Experiences with Base.',
        data: "Use Base's tools to create seamless, Web3 - powered consumer applications.",
        challenge: `Build a new and innovative consumer experience on Base using at least one of its products: OnchainKit, AgentKit, or Smart Wallet. Base is a secure, Ethereum Layer-2 blockchain built by Coinbase, designed to make onchain experiences simple, scalable, and user-friendly. With full EVM compatibility, low fees, and fast transactions, Base enables developers to build seamless consumer apps that feel as smooth as Web2 — but with the power of Web3. Through tools like OnchainKit (for interactive frontends), AgentKit (for autonomous agents), and Smart Wallets (for frictionless onboarding), Base empowers you to craft innovative, next-gen consumer experiences that are truly onchain. Whether it's social, commerce, or utility, Base is where mainstream adoption meets smart design..`,
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744964190/Screenshot_2025-04-18_134426-removebg-preview_kwllmn.png',
        title: 'Power Productivity with Screenpipe.',
        data: 'Capture screen-based data to build smart, secure productivity tools.',
        challenge: `Build a productivity or analytics solution using Screenpipe to capture and process screen-based data, enhancing user workflows or insights. Screenpipe is an open-source, local-first platform that relentlessly captures your screen and microphone, enabling you to craft powerful, context-aware AI without the hassle of cloud dependency. Built in Rust for blazing speed and rock-solid reliability, it keeps all data on your machine—zero cloud nonsense—acting as the essential link between human context and AI comprehension. Why bother wrestling with custom screen and audio capture pipelines or desktop app development when Screenpipe hands you a Next.js-ready solution? It comes loaded with perks: desktop notifications, the ability to render TypeScript components right on your screen, cron jobs, and 24/7 recording of screen, audio, and interactions, all stored locally. It's secure—nothing leaves your device, giving you full control—works across Windows, macOS, and Linux, and offers a "pipes" plugin system to build sandboxed Next.js plugins for limitless customization. Open-source under the MIT license, Screenpipe invites you to fork it, tweak it, or just dig in and explore.`,
      },
      {
        imgUrl:
          'https://res.cloudinary.com/dwdekki8t/image/upload/v1744964283/Screenshot_2025-04-18_134646-removebg-preview_skfaip.png',
        title: 'Better Finance for Everyone with Stellar.',
        data: 'Develop secure and accessible financial applications on Stellar.',
        challenge: `Develop innovative applications on Stellar that leverage its fast, low-cost blockchain to create secure, scalable solutions for finance, creativity, and accessibility, empowering diverse users and communities worldwide. Stellar is a fast, low-cost blockchain built for global payments and asset transfers. Designed to connect financial infrastructure across borders, Stellar makes it easy to issue, exchange, and transfer any kind of digital asset — from stablecoins to CBDCs. With near-instant settlement and minimal fees, Stellar is ideal for real-world finance, remittances, and fintech innovation. Backed by the Stellar Development Foundation, it combines open access with strong governance, helping developers build inclusive, borderless financial solutions for everyone.`,
      },
    ],
  }),
})
