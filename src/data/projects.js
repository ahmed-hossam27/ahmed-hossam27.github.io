export const projects = [
  {
    slug: 'shop-mart',
    title: 'ShopMart',
    featured: true,
    category: 'E-COMMERCE · NEXT.JS',
    accent: '#34d399',
    pitch: 'Full e-commerce storefront built with Next.js, the final project of the Route Academy diploma.',
    role: 'Designed and built end to end',
    features: [
      'Auth flows: login, register, forgot/reset and change password with protected routes.',
      'Products, brands and categories with search, filters sidebar and grid/list toggle.',
      'Cart with live totals, stock caps and debounced quantity updates.',
      'Wishlist, coupons, checkout with saved or manual addresses, cash or online payment, order history.',
      'Resilient API layer: retry on 5xx, cached catalogue fetches, image fallbacks.',
    ],
    // TODO(ahmed): review wording
    caseStudy: {
      problem:
        'Build a complete storefront that covers the whole shopping journey, from creating an account to order history, on top of a real REST API.',
      built:
        'A Next.js storefront with protected auth flows, searchable product and brand catalogues, a cart with live totals and stock limits, wishlists, coupons, checkout with saved or manual addresses and cash or online payment, and order history.',
      hardPart:
        'Making the API layer dependable: retries on 5xx errors, cached catalogue fetches and image fallbacks, plus debounced cart quantity updates that respect stock limits.',
    },
    tech: ['Next.js', 'React', 'Tailwind CSS', 'REST API'],
    image: '/projects/shop-mart.webp',
    width: 1440,
    height: 900,
    alt: 'ShopMart e-commerce storefront homepage',
    live: 'https://shop-mart-sigma-indol.vercel.app/',
    repo: 'https://github.com/ahmed-hossam27/shop-mart',
  },
  {
    slug: 'pulse',
    title: 'Pulse',
    featured: true,
    category: 'SOCIAL · REACT',
    accent: '#8b5cf6',
    pitch: 'A social media app with real authentication and full post and comment management.',
    role: 'Designed and built end to end',
    features: [
      'Persistent token-based sessions and protected routes.',
      'Full CRUD for posts and comments against the Route Posts API.',
      'Infinite scroll, image upload with canvas compression, share-post preview.',
      'Diagnosed and fixed production bugs (navigation state, scroll position, duplicate uploads).',
    ],
    // TODO(ahmed): review wording
    caseStudy: {
      problem:
        'Build a social app with real accounts, posts and comments, an infinite feed and image uploads, on top of the Route Posts API.',
      built:
        'A React app with token-based sessions and protected routes, full post and comment CRUD against the Route Posts API, infinite scrolling, image uploads compressed on a canvas, and a share-post preview.',
      hardPart:
        'Working against a real API: reading its actual responses in the Network tab to match the schema, then fixing production bugs such as a navbar dropdown that logged users out, lost feed scroll position after navigation, and profile photo uploads that created duplicate posts.',
    },
    tech: ['React', 'Tailwind CSS', 'React Router', 'REST API'],
    image: '/projects/pulse.webp',
    width: 1440,
    height: 900,
    alt: 'Pulse social media app feed',
    live: 'https://social-app-lac-tau.vercel.app/',
    repo: 'https://github.com/ahmed-hossam27/social-app',
  },
  {
    slug: 'wanderlust',
    title: 'Wanderlust',
    featured: false,
    category: 'TRAVEL · REST APIS',
    accent: '#22d3ee',
    pitch: 'A travel-planning single-page app powered by third-party APIs.',
    role: 'Designed and built end to end',
    features: [
      'Public holidays, long weekends and events with filters.',
      'Weather, currency converter and sunrise/sunset times.',
      '"My Plans" list to save trips.',
      'An earlier vanilla-JS OOP version used class-based views and history.pushState routing.',
    ],
    // TODO(ahmed): review wording
    caseStudy: {
      problem:
        'Bring everything a trip needs (holidays, events, weather, exchange rates, sunrise and sunset times) into one app using public APIs.',
      built:
        'A travel-planning single-page app that combines third-party APIs for public holidays, long weekends and events with filters, weather, a currency converter and sunrise/sunset times, plus a "My Plans" list for saving trips. It grew out of an earlier vanilla-JS OOP version with class-based views and history.pushState routing.',
      hardPart:
        'Working with public APIs that do not always cooperate: debugging persistent CORS issues and removing a Country Information card that could not be made reliable, instead of shipping it broken.',
    },
    tech: ['React', 'JavaScript', 'REST APIs', 'GitHub Pages'],
    image: '/projects/wanderlust.webp',
    width: 1440,
    height: 900,
    alt: 'Wanderlust travel planning app',
    live: 'https://ahmed-hossam27.github.io/Wanderlust',
    repo: 'https://github.com/ahmed-hossam27/Wanderlust',
  },
  {
    slug: 'adasa',
    title: 'Adasa',
    featured: false,
    category: 'PHOTOGRAPHY · REACT',
    accent: '#f59e0b',
    pitch: 'A multi-page photography blog with search, filtering and pagination.',
    role: 'Designed and built end to end',
    features: [
      'React Router pages: home, blog, post details, custom 404.',
      'Search, category filtering, pagination and grid/list toggle.',
      'Reusable Tailwind components, local JSON data.',
    ],
    // TODO(ahmed): review wording
    caseStudy: {
      problem:
        'Build a multi-page photography blog with routing, search, category filtering and pagination, using local JSON data instead of a backend.',
      built:
        'A multi-page React app with home, blog, post-details and custom 404 routes, plus search, category filtering, pagination and a grid/list toggle built from reusable Tailwind components over local JSON data.',
      // TODO(ahmed): replace this with the real challenge if it was something else
      hardPart:
        'Keeping search, category filters, pagination and the grid/list toggle consistent across the routed pages, with reusable Tailwind components.',
    },
    tech: ['React', 'React Router', 'Tailwind CSS'],
    image: '/projects/adasa.webp',
    width: 1440,
    height: 900,
    alt: 'Adasa photography blog homepage',
    live: 'https://adasa-1.vercel.app/',
    repo: 'https://github.com/ahmed-hossam27/adasa_1',
  },
]
