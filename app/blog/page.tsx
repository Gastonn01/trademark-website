import { NavBar } from "@/components/nav-bar"
import { Footer } from "@/components/footer"
import { BlogPostPreview } from "@/components/blog-post-preview"
import type { Metadata } from "next"

export const metadata: Metadata = {
  openGraph: {
    title: "Trademark Registration Blog | Expert Insights & Guides",
    description: "Explore our blog for expert insights on trademark registration, brand protection strategies, and intellectual property tips for businesses worldwide.",
    url: "/blog",
    siteName: "Just Protected",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trademark Registration Blog | Expert Insights & Guides",
    description: "Explore our blog for expert insights on trademark registration, brand protection strategies, and intellectual property tips for businesses worldwide.",
  },
  title: "Trademark Registration Blog | Expert Insights & Guides",
  description:
    "Explore our blog for expert insights on trademark registration, brand protection strategies, and intellectual property tips for businesses worldwide.",
  alternates: {
    canonical: "/blog",
  },
}

// Function to get all blog posts dynamically
function getBlogPosts() {
  // Define all blog post slugs (directories that exist)
  const allSlugs = [
    "le-sserafim-40000-deepfake-posts-removed",
    "richardson-rockstar-gta-6-likeness-lawsuit",
    "sibylle-baier-ai-feel-the-fire",
    "lebron-james-bron-ai-likeness-cease-and-desist",
    "paris-hilton-defiance-act-ai-likeness",
    "spotify-artist-profile-protection",
    "voicemod-cyn-voice-allanah-fitzgerald",
    "google-ads-ai-public-figure-impersonation",
    "stolen-faces-tiktok-instagram-ai-likeness",
    "john-park-mcdonalds-rap-ai-music",
    "elvis-eminem-suno-ai-music-lawsuits",
    "how-creators-protect-name-brand-and-likeness",
    "athlete-nil-name-image-likeness-protection",
    "protect-voice-and-likeness-from-ai-deepfakes",
    "how-to-trademark-a-username-or-brand-name",
    "amazon-brand-registry-trademark-checklist",
    "ai-generated-logos-brand-names-real-risk", // New: AI logos and brand names risk
    "ai-voice-cloning-drake-ip-battleground",
    "stanley-cup-lawsuits-dupes-trademark-risk",
    "gpt-5-trademark-speculation-ai-battleground",
    "tiktok-shop-counterfeit-violation-appeal",
    "dupe-defense-knockoff-brand-litigation",
    "disney-openai-ip-licensing-strategy",
    "argentina-trademark-law-changes-2025", // Featured: Latest Argentina law changes
    "register-trademark-singapore",
    "hermes-metabirkins-trademark-battle",
    "cole-palmer-celebration-trademark",
    "trademark-registration-age-of-ai", // New: AI era trademark protection
    "five-things-about-trademark-registration",
    "make-trademark-stand-out",
    "meghan-markle-as-ever-trademark-challenges",
    "jiffy-bag-genericized-trademark",
    "registered-trademark-symbol-history",
    "register-trademark-france",
    "importance-of-brand-protection",
    "trademark-registration-process",
    "global-trademark-strategies",
    "trademark-priority-period",
    "maximise-successful-trademark-registration",
    "trademark-classification",
    "trademark-registration-comparison",
    "register-trademark-usa",
    "register-trademark-california",
    "register-trademark-eu",
    "register-trademark-china",
    "register-trademark-india",
    "register-trademark-united-kingdom",
    "register-trademark-germany",
    "register-trademark-spain",
    "register-trademark-new-zealand",
    "register-trademark-mexico",
    "register-trademark-brazil",
    "register-trademark-argentina",
    "register-trademark-poland",
    "register-trademark-czech-republic",
    "registrar-marca-estados-unidos",
    "registrar-marca-union-europea",
    "uspto-detroit-satellite-office",
  ]

  // Generate consistent publishing dates (Tuesdays and Thursdays)
  const generateConsistentDates = () => {
    const dates = []
    const today = new Date()
    const currentDate = new Date(today)

    if (currentDate.getDay() !== 2 && currentDate.getDay() !== 4) {
      while (currentDate.getDay() !== 2 && currentDate.getDay() !== 4) {
        currentDate.setDate(currentDate.getDate() - 1)
      }
    }

    for (let i = 0; i < 100; i++) {
      dates.push(new Date(currentDate))
      if (currentDate.getDay() === 2) {
        currentDate.setDate(currentDate.getDate() - 5)
      } else {
        currentDate.setDate(currentDate.getDate() - 2)
      }
    }

    return dates
  }

  const publishDates = generateConsistentDates()

  // Group articles by category for strategic dating
  const categories = {
    featured: [
      "disney-openai-ip-licensing-strategy",
      "register-trademark-singapore",
      "hermes-metabirkins-trademark-battle",
      "cole-palmer-celebration-trademark",
      "five-things-about-trademark-registration",
      "make-trademark-stand-out",
      "meghan-markle-as-ever-trademark-challenges",
      "jiffy-bag-genericized-trademark",
      "registered-trademark-symbol-history",
      "register-trademark-france",
    ],
    fundamentals: [
      "importance-of-brand-protection",
      "trademark-registration-process",
      "global-trademark-strategies",
      "trademark-priority-period",
      "maximise-successful-trademark-registration",
      "trademark-classification",
      "trademark-registration-comparison",
    ],
    majorMarkets: [
      "register-trademark-usa",
      "register-trademark-california",
      "register-trademark-eu",
      "register-trademark-china",
      "register-trademark-india",
      "register-trademark-united-kingdom",
      "register-trademark-germany",
      "register-trademark-france",
    ],
    otherMarkets: [
      "register-trademark-spain",
      "register-trademark-new-zealand",
      "register-trademark-mexico",
      "register-trademark-brazil",
      "register-trademark-argentina",
      "register-trademark-poland",
      "register-trademark-czech-republic",
      "registrar-marca-estados-unidos",
      "registrar-marca-union-europea",
      "uspto-detroit-satellite-office",
    ],
  }

  // Assign dates strategically
  let dateIndex = 0
  const dateMap: Record<string, Date> = {}
  dateMap["amazon-brand-registry-trademark-checklist"] = new Date("2026-10-25T12:00:00Z")

  categories.featured.forEach((slug) => {
    dateMap[slug] = publishDates[dateIndex++]
  })

  categories.fundamentals.forEach((slug) => {
    dateMap[slug] = publishDates[dateIndex++]
  })

  categories.majorMarkets.forEach((slug) => {
    dateMap[slug] = publishDates[dateIndex++]
  })

  categories.otherMarkets.forEach((slug) => {
    dateMap[slug] = publishDates[dateIndex++]
  })

  dateMap["argentina-trademark-law-changes-2025"] = new Date() // Set the Argentina article date to today to ensure it appears first
  dateMap["disney-openai-ip-licensing-strategy"] = new Date() // Set Disney article date to today to feature it
  dateMap["trademark-registration-age-of-ai"] = new Date() // Set the AI era article date to today to feature it
  dateMap["dupe-defense-knockoff-brand-litigation"] = new Date() // Set the Dupe defense article date to today to feature it
  dateMap["tiktok-shop-counterfeit-violation-appeal"] = new Date() // Set the TikTok Shop article date to today to feature it
  dateMap["gpt-5-trademark-speculation-ai-battleground"] = new Date() // Set the GPT-5 article date to today to feature it
  dateMap["stanley-cup-lawsuits-dupes-trademark-risk"] = new Date() // Set the Stanley Cup article date to today to feature it
  dateMap["ai-voice-cloning-drake-ip-battleground"] = new Date() // Set the AI voice cloning article date to today to feature it
  dateMap["ai-generated-logos-brand-names-real-risk"] = new Date() // Set the AI logos and brand names risk article date to today to feature it
  dateMap["how-to-trademark-a-username-or-brand-name"] = new Date()
  dateMap["protect-voice-and-likeness-from-ai-deepfakes"] = new Date()
  dateMap["athlete-nil-name-image-likeness-protection"] = new Date()
  dateMap["how-creators-protect-name-brand-and-likeness"] = new Date()
  dateMap["sibylle-baier-ai-feel-the-fire"] = new Date()
  dateMap["lebron-james-bron-ai-likeness-cease-and-desist"] = new Date()
  dateMap["paris-hilton-defiance-act-ai-likeness"] = new Date()
  dateMap["spotify-artist-profile-protection"] = new Date()
  dateMap["voicemod-cyn-voice-allanah-fitzgerald"] = new Date()
  dateMap["google-ads-ai-public-figure-impersonation"] = new Date()
  dateMap["stolen-faces-tiktok-instagram-ai-likeness"] = new Date()
  dateMap["john-park-mcdonalds-rap-ai-music"] = new Date()
  dateMap["elvis-eminem-suno-ai-music-lawsuits"] = new Date()
  dateMap["richardson-rockstar-gta-6-likeness-lawsuit"] = new Date()
  dateMap["le-sserafim-40000-deepfake-posts-removed"] = new Date()

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  // Country-specific images
  const countryImages: Record<string, string> = {
    "register-trademark-singapore": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&h=400&fit=crop",
    "register-trademark-usa": "https://images.unsplash.com/photo-1508433957232-3f8f99389edd?w=600&h=400&fit=crop",
    "register-trademark-eu": "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?w=600&h=400&fit=crop",
    "register-trademark-china": "https://images.unsplash.com/photo-1547981609437-e706e86654de?w=600&h=400&fit=crop",
    "register-trademark-india": "https://images.unsplash.com/photo-1524492412937-e706e86654de?w=600&h=400&fit=crop",
    "register-trademark-united-kingdom":
      "https://images.unsplash.com/photo-1513638150340-f706e86654de?w=600&h=400&fit=crop",
    "register-trademark-germany": "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&h=400&fit=crop",
    "register-trademark-spain": "https://images.unsplash.com/photo-1543783207637-e706e86654de?w=600&h=400&fit=crop",
    "register-trademark-new-zealand":
      "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=600&h=400&fit=crop",
    "register-trademark-mexico": "https://images.unsplash.com/photo-1518638150340-f706e86654de?w=600&h=400&fit=crop",
    "register-trademark-brazil": "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600&h=400&fit=crop",
    "register-trademark-argentina": "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=600&h=400&fit=crop",
    "register-trademark-poland": "https://images.unsplash.com/photo-1562109245885-df96941cfa24?w=600&h=400&fit=crop",
    "register-trademark-czech-republic":
      "https://images.unsplash.com/photo-1592906209472-a36b1f3782ef?w=600&h=400&fit=crop",
    "register-trademark-california":
      "https://images.unsplash.com/photo-1580655653885-df96941cfa24?w=600&h=400&fit=crop",
  }

  // Topic-specific images
  const topicImages: Record<string, string> = {
    "ai-voice-cloning-drake-ip-battleground": "/images/ai-voice-cloning-drake.png",
    "stanley-cup-lawsuits-dupes-trademark-risk": "/images/stanley-cup-lawsuit-dupes-trademark.png",
    "hermes-metabirkins-trademark-battle":
      "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=600&h=400&fit=crop",
    "cole-palmer-celebration-trademark":
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop",
    "five-things-about-trademark-registration":
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop",
    "trademark-priority-period": "https://images.unsplash.com/photo-1526304640581-d10d557cf95e?w=600&h=400&fit=crop",
    "make-trademark-stand-out": "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=400&fit=crop",
    "maximise-successful-trademark-registration":
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop",
    "importance-of-brand-protection":
      "https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?w=600&h=400&fit=crop",
    "trademark-registration-process": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
    "global-trademark-strategies": "https://images.unsplash.com/photo-1529119368496-359c35dd8327?w=600&h=400&fit=crop",
    "trademark-classification": "https://images.unsplash.com/photo-1568234928966-3f8f99389edd?w=600&h=400&fit=crop",
    "trademark-registration-comparison":
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    "disney-openai-ip-licensing-strategy": "/images/gemini-generated-image-41p8u9.png",
    "trademark-registration-age-of-ai":
      "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=600&h=400&fit=crop",
    "dupe-defense-knockoff-brand-litigation": "/images/gemini-generated-image-v11hak.png",
    "tiktok-shop-counterfeit-violation-appeal": "/images/gemini-generated-image-lyuw2lyuw2lyuw2l.png",
    "gpt-5-trademark-speculation-ai-battleground": "/images/gpt5-ai-trademark-neural-network.jpg",
    "ai-generated-logos-brand-names-real-risk": "/images/ai-generated-logos-brand-names-risk.png", // New: AI logos and brand names risk
  }

  // Blog post metadata
  const blogPostsData: Record<string, { title: string; description: string; image: string }> = {
    "how-creators-protect-name-brand-and-likeness": {
      title: "How Creators Protect Their Name, Brand, and Likeness",
      description:
        "How creators and influencers trademark a name or handle, what a trademark covers, publicity rights, deepfakes, and when to file.",
      image: "/images/ai-generated-logos-brand-names-risk.png",
    },
    "athlete-nil-name-image-likeness-protection": {
      title: "Athlete NIL Protection: Name, Image, and Likeness",
      description:
        "How athletes protect a name, nickname, and logo, how NIL deals differ from a trademark, and what AI or deepfake misuse changes.",
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop",
    },
    "how-to-trademark-a-username-or-brand-name": {
      title: "How to Trademark a Username or Brand Name",
      description:
        "A social handle is not a trademark. Eligibility, classes, the US process, and this site’s published US prices.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop",
    },
    "protect-voice-and-likeness-from-ai-deepfakes": {
      title: "Protecting Your Voice and Likeness From AI Deepfakes",
      description:
        "US voice and likeness rules, including Tennessee’s ELVIS Act and the proposed federal NO FAKES Act, plus takedowns and trademarks.",
      image: "/images/ai-voice-cloning-drake.png",
    },
    "le-sserafim-40000-deepfake-posts-removed": {
      title: "LE SSERAFIM’s Agency Says 40,000+ Deepfake Posts Were Removed in Six Months",
      description:
        "LE SSERAFIM's agency says more than 40,000 deepfake posts targeting the group were removed in six months. What it shows about protecting a name and image at scale.",
      image: "/abstract-legal-pattern.png",
    },
    "richardson-rockstar-gta-6-likeness-lawsuit": {
      title: "George Anthony Richardson Sues Rockstar Over Alleged Use of His Likeness in GTA 6",
      description:
        "Actor George Anthony Richardson alleges Rockstar Games used his likeness in GTA 6 without permission. What artists, athletes and creators should check before signing.",
      image: "/courtroom-gavel-and-legal-documents-on-wooden-desk.jpg",
    },
    "sibylle-baier-ai-feel-the-fire": {
      title: "Sibylle Baier: AI-Labelled ‘Feel the Fire’ Is on Her Spotify, Apple Music, and Deezer",
      description:
        "The AI Musicpreneur reported that an AI-labelled single called Feel the Fire, dated 21 December 2026, is on Sibylle Baier’s Spotify, Apple Music, and Deezer pages. Nobody has confirmed who released it.",
      image: "/digital-brand-protection-trademark-registration-ai.jpg",
    },
    "lebron-james-bron-ai-likeness-cease-and-desist": {
      title: "LeBron James Sues the Bron App After a Cease-and-Desist Over His Likeness",
      description:
        "The Los Angeles Times reported that LeBron James and LBJ Trademarks LLC sued the Bron app’s maker after cease-and-desist letters Front Office Sports reported.",
      image: "/courtroom-gavel-and-legal-documents-on-wooden-desk.jpg",
    },
    "paris-hilton-defiance-act-ai-likeness": {
      title: "Paris Hilton and the Defiance Act Fight Over AI Deepfakes",
      description:
        "CNBC reported that Paris Hilton pressed the House to pass the Defiance Act after Loti AI found more than 100,000 explicit deepfakes of her.",
      image: "/abstract-legal-pattern.png",
    },
    "spotify-artist-profile-protection": {
      title: "Spotify Artist Profile Protection and AI Tracks Under Your Name",
      description:
        "Music Business Worldwide reported Spotify’s Artist Profile Protection rollout, which lets artists remove their name from releases that are not theirs.",
      image: "/digital-brand-protection-trademark-registration-ai.jpg",
    },
    "voicemod-cyn-voice-allanah-fitzgerald": {
      title: "Voicemod’s Cyn Voice: Allanah Fitzgerald Says She Was Never Asked",
      description:
        "Voice Over Herald reported that Allanah Fitzgerald, who voices Cyn, said Voicemod offered a Cyn voice changer she never approved.",
      image: "/artificial-intelligence-neural-network-digital-tec.jpg",
    },
    "google-ads-ai-public-figure-impersonation": {
      title: "Google Ads and AI Impersonation of Athletes, Creators, and Musicians",
      description:
        "PPC Land reported Google’s clarification: ads that use AI to impersonate public figures are banned, even when the ad says it was made with AI.",
      image: "/images/ai-logos-brand-identity.jpg",
    },
    "stolen-faces-tiktok-instagram-ai-likeness": {
      title: "Stolen Faces: A TikTok and Instagram Network Using Real Creators",
      description:
        "The Globe and Mail reported a McGill study of 293 TikTok and Instagram accounts that reused real creators’ faces in AI videos.",
      image: "/images/gpt5-ai-trademark-neural-network.jpg",
    },
    "john-park-mcdonalds-rap-ai-music": {
      title: "John Park’s McDonald’s Order Rap Showed Up Under Another Name",
      description:
        "SBS News reported that John Park’s unreleased McDonald’s Order Rap was uploaded to Spotify and YouTube Music under another artist’s name.",
      image: "/artificial-intelligence-neural-network-digital-tec.jpg",
    },
    "elvis-eminem-suno-ai-music-lawsuits": {
      title: "Elvis and Eminem Rightsholders Sue the AI Music Generator Suno",
      description:
        "Variety reported that Elvis Presley rightsholders and Eminem publisher Eight Mile Style sued Suno in federal court.",
      image: "/images/ai-voice-cloning-drake.png",
    },
    "amazon-brand-registry-trademark-checklist": {
      title: "Amazon Brand Registry: Trademark Checks Before You Launch",
      description: "What to check about a product brand before packaging, inventory, and Amazon enrollment. Includes official Amazon and USPTO sources.",
      image: "/campaign-assets/amazon-packaging-01.png",
    },
    "ai-voice-cloning-drake-ip-battleground": {
      title: "AI Voice Cloning Drake: The IP Battleground of the Future",
      description:
        "Discover the potential of AI voice cloning technology and the legal implications for brand protection. Learn how Drake's IP rights could be challenged.",
      image: topicImages["ai-voice-cloning-drake-ip-battleground"],
    },
    "disney-openai-ip-licensing-strategy": {
      title: "Disney's OpenAI Partnership: The Future of IP Licensing in the AI Era",
      description:
        "Disney's $1B strategic arrangement with OpenAI marks a shift from reactive copyright enforcement to proactive AI licensing. Learn what this means for trademark and IP strategy.",
      image: topicImages["disney-openai-ip-licensing-strategy"],
    },
    "register-trademark-singapore": {
      title: "Why Trademark Registration Matters in Singapore — And Why Waiting Is the Most Expensive Mistake",
      description:
        "Singapore's business environment is highly competitive. Learn why trademark registration is crucial for startups, SMEs, and e-commerce businesses in this global hub.",
      image: countryImages["register-trademark-singapore"],
    },
    "hermes-metabirkins-trademark-battle": {
      title: "Virtual Handbags, Real Lawsuits: The Hermès MetaBirkins Trademark Battle",
      description:
        "Explore how the landmark Hermès vs. MetaBirkins case reshaped trademark law for the digital age, setting crucial precedents for brand protection in NFTs and the metaverse.",
      image: topicImages["hermes-metabirkins-trademark-battle"],
    },
    "cole-palmer-celebration-trademark": {
      title: "Cole Palmer's Iconic Celebration: The Path to Trademarking It",
      description:
        "Explore how football star Cole Palmer could trademark his iconic goal celebration and the benefits of protecting personal brands in sports.",
      image: topicImages["cole-palmer-celebration-trademark"],
    },
    "five-things-about-trademark-registration": {
      title: "5 Things You Didn't Know About Trademark Registration",
      description:
        "Discover surprising facts about trademark registration that could impact your brand protection strategy. Learn about unusual trademarks, territorial rights, and more.",
      image: topicImages["five-things-about-trademark-registration"],
    },
    "make-trademark-stand-out": {
      title: "How to Make Your Trademark Stand Out",
      description:
        "Discover practical tips to create a distinctive, memorable trademark that stands out in the marketplace and provides stronger legal protection for your brand.",
      image: topicImages["make-trademark-stand-out"],
    },
    "meghan-markle-as-ever-trademark-challenges": {
      title: "Meghan Markle's 'As Ever' Trademark Challenges",
      description:
        "Explore the trademark challenges faced by Meghan Markle for her lifestyle brand 'As Ever' and the lessons businesses can learn about trademark protection.",
      image: "/images/meghan-markle-as-ever-trademark.png",
    },
    "jiffy-bag-genericized-trademark": {
      title: "Jiffy Bag: How a Trademark Became Generic",
      description:
        "Explore how the Jiffy bag trademark became genericized and the lessons businesses can learn about protecting their trademarks from suffering the same fate.",
      image: "/images/jiffy-bags.png",
    },
    "registered-trademark-symbol-history": {
      title: "The History and Evolution of the Registered Trademark Symbol",
      description:
        "Discover the fascinating history behind the registered trademark symbol (®), its legal significance, and how its usage has evolved over time.",
      image: "/images/A_2D_digital_graphic_design_image_features_the_his.png",
    },
    "register-trademark-france": {
      title: "French Trademark Registration: Protecting Your Brand in the Heart of Europe",
      description:
        "Learn how to register your trademark in France with our comprehensive guide. Understand the INPI process, costs, and essential steps to protect your brand in this key European market.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop",
    },
    "argentina-trademark-law-changes-2025": {
      title: "Argentina's Trademark Law Changes 2025: What You Need to Know",
      description:
        "Major reforms to Argentina's trademark system starting 2025. Learn how Resolution INPI P-583/25 changes registration, oppositions, and brand protection.",
      image: "/argentina-buenos-aires-business-law.jpg",
    },
    "register-trademark-usa": {
      title: "Securing Your Brand in America: US Trademark Guide (2026)",
      description:
        "Comprehensive guide to US trademark registration. Learn the step-by-step process, costs, timelines, and requirements to protect your brand in the United States.",
      image: countryImages["register-trademark-usa"],
    },
    "register-trademark-california": {
      title: "How to Register a Trademark in California (2026) | Complete Guide",
      description:
        "Complete guide to California trademark registration. Learn about state vs federal registration, costs, and the process.",
      image: countryImages["register-trademark-california"],
    },
    "register-trademark-eu": {
      title: "Protecting Brands Across Europe: EU Trademark Essentials",
      description:
        "Complete guide to EU trademark registration through the EUIPO. Learn about the process, costs, and protection across all EU member states.",
      image: countryImages["register-trademark-eu"],
    },
    "register-trademark-china": {
      title: "Navigating China's Trademark System: A Western Brand's Guide",
      description:
        "Complete guide to registering your trademark in China. Learn about the CNIPA process, costs, and timeline for protecting your brand.",
      image: countryImages["register-trademark-china"],
    },
    "register-trademark-india": {
      title: "Brand Protection in India's Booming Market: Trademark Strategies",
      description:
        "Comprehensive guide to trademark registration in India. Learn about the IPO process, costs, and timeline for protecting your brand.",
      image: countryImages["register-trademark-india"],
    },
    "register-trademark-united-kingdom": {
      title: "Post-Brexit Trademark Registration: UK Brand Protection",
      description:
        "Complete guide to trademark registration in the UK. Learn about the IPO process, costs, and timeline post-Brexit.",
      image: countryImages["register-trademark-united-kingdom"],
    },
    "register-trademark-germany": {
      title: "German Trademark Law: Protecting Your Brand in Europe's Largest Economy",
      description:
        "Comprehensive guide to trademark registration in Germany. Learn about the DPMA process, costs, and timeline.",
      image: countryImages["register-trademark-germany"],
    },
    "register-trademark-spain": {
      title: "Trademark Registration in Spain: Mediterranean Market Entry Guide",
      description:
        "Comprehensive guide to registering your trademark in Spain. Learn about the Spanish Patent and Trademark Office process, costs, and timeline.",
      image: countryImages["register-trademark-spain"],
    },
    "register-trademark-new-zealand": {
      title: "Protecting Brands in New Zealand: Trademark Insights for Foreign Companies",
      description:
        "Comprehensive guide to trademark registration in New Zealand. Learn about the IPONZ process, costs, and protection for your brand.",
      image: countryImages["register-trademark-new-zealand"],
    },
    "register-trademark-mexico": {
      title: "Mexican Trademark Strategy: Safeguarding Your Brand in Latin America",
      description:
        "Comprehensive guide to trademark registration in Mexico. Learn about the IMPI process, costs, and timeline for protecting your brand.",
      image: countryImages["register-trademark-mexico"],
    },
    "register-trademark-brazil": {
      title: "Brazilian Trademark Essentials: Navigating South America's Largest Market",
      description:
        "Comprehensive guide to trademark registration in Brazil. Learn about the INPI process, costs, and timeline for protecting your brand.",
      image: countryImages["register-trademark-brazil"],
    },
    "register-trademark-argentina": {
      title: "Trademark Protection in Argentina: A Strategic Approach",
      description:
        "Comprehensive guide to trademark registration in Argentina. Learn about the INPI process, costs, and timeline for protecting your brand.",
      image: countryImages["register-trademark-argentina"],
    },
    "register-trademark-poland": {
      title: "Securing Trademarks in Poland: Eastern European Market Guide",
      description:
        "Comprehensive guide to trademark registration in Poland. Learn about the Polish Patent Office process, costs, and timeline.",
      image: countryImages["register-trademark-poland"],
    },
    "register-trademark-czech-republic": {
      title: "Czech Republic Trademark System: Central European Brand Protection",
      description:
        "Comprehensive guide to trademark registration in the Czech Republic. Learn about the IPO CZ process, costs, and timeline.",
      image: countryImages["register-trademark-czech-republic"],
    },
    "trademark-classification": {
      title: "Understanding Trademark Classification",
      description:
        "Learn about the Nice Classification system and how to choose the right trademark classes for your business.",
      image: topicImages["trademark-classification"],
    },
    "trademark-registration-comparison": {
      title: "Trademark Registration Comparison",
      description:
        "Compare trademark registration processes, costs, and timelines across different jurisdictions to make informed decisions.",
      image: topicImages["trademark-registration-comparison"],
    },
    "trademark-registration-age-of-ai": {
      title: "Trademark Protection in the Age of AI",
      description:
        "Explore the evolving landscape of trademark protection in the AI era. Learn how to protect your brand from AI-related challenges and opportunities.",
      image: topicImages["trademark-registration-age-of-ai"],
    },
    "dupe-defense-knockoff-brand-litigation": {
      title: "Dupe Defense: Knockoff Brand Litigation Strategies",
      description:
        "Learn how to effectively defend your brand against knockoffs and dupes through strategic litigation and legal measures.",
      image: topicImages["dupe-defense-knockoff-brand-litigation"],
    },
    "tiktok-shop-counterfeit-violation-appeal": {
      title: "TikTok Shop Counterfeit Violation Appeal Guide",
      description:
        "Learn how to navigate and appeal against counterfeit violations on TikTok Shop, ensuring your brand's integrity and protection.",
      image: topicImages["tiktok-shop-counterfeit-violation-appeal"],
    },
    "gpt-5-trademark-speculation-ai-battleground": {
      title: "GPT-5 Trademark Law and AI Speculation",
      description:
        "Explore the potential implications of GPT-5 on trademark law and AI speculation. Learn how to stay ahead of the curve in brand protection.",
      image: topicImages["gpt-5-trademark-speculation-ai-battleground"],
    },
    "stanley-cup-lawsuits-dupes-trademark-risk": {
      title: "Stanley Cup Trade Dress Lawsuits: The Risks of Duping Your Brand",
      description:
        "Explore the legal challenges and risks associated with trade dress lawsuits in the context of the Stanley Cup. Learn how to protect your brand from imitation.",
      image: topicImages["stanley-cup-lawsuits-dupes-trademark-risk"],
    },
    "registrar-marca-estados-unidos": {
      title: "Cómo Registrar una Marca en Estados Unidos",
      description:
        "Guía para registrar una marca en Estados Unidos: proceso ante la USPTO, plazos y qué preparar antes de presentar la solicitud.",
      image: "https://images.unsplash.com/photo-1508433957232-31048a1857a4?w=600&h=400&fit=crop",
    },
    "registrar-marca-union-europea": {
      title: "Cómo Registrar una Marca en la Unión Europea",
      description:
        "Guía para registrar una marca de la Unión Europea ante la EUIPO y proteger el nombre en el mercado europeo.",
      image: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?w=600&h=400&fit=crop",
    },
    "uspto-detroit-satellite-office": {
      title: "USPTO Detroit Satellite Office",
      description:
        "How the USPTO's Detroit satellite office expanded patent and trademark services in the United States.",
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&h=400&fit=crop",
    },
    "ai-generated-logos-brand-names-real-risk": {
      title: "AI-Generated Logos and Brand Names: The Real Risk",
      description:
        "Learn about the risks associated with AI-generated logos and brand names, including legal challenges and brand protection strategies.",
      image: topicImages["ai-generated-logos-brand-names-real-risk"],
    },
  }

  // Create blog post objects
  const blogPosts = allSlugs.map((slug) => {
    const metadata = blogPostsData[slug]
    const date = dateMap[slug]

    return {
      slug,
      title:
        metadata?.title ||
        slug
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" "),
      description: metadata?.description || "Learn about trademark registration and brand protection strategies.",
      image: metadata?.image || "/placeholder.svg?height=400&width=600",
      date: formatDate(date),
      dateObj: date,
    }
  })

  // Sort by date (newest first)
  return blogPosts.sort((a, b) => b.dateObj.getTime() - a.dateObj.getTime())
}

export default function BlogPage() {
  const blogPosts = getBlogPosts()

  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto mb-20 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">Trademark Registration Blog</h1>
            <p className="text-2xl text-gray-700 font-light">
              Expert insights, guides, and strategies for protecting your brand worldwide
            </p>
          </div>

          <nav aria-label="All articles" className="max-w-3xl mx-auto mb-16 text-left">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">All articles</h2>
            <ul className="space-y-2">
              {blogPosts.map((post) => (
                <li key={`index-${post.slug}`}>
                  <a href={`/blog/${post.slug}`} className="text-gray-900 underline underline-offset-4 hover:text-gray-600">
                    {post.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {blogPosts.map((post) => (
              <BlogPostPreview
                key={post.slug}
                slug={post.slug}
                title={post.title}
                excerpt={post.description}
                date={post.date}
                image={post.image}
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
