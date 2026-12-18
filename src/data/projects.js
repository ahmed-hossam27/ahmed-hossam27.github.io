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
        'Shoppers need one storefront that covers the full journey: creating an account, finding products across brands and categories, and checking out with an address and payment method.',
      built:
        'A Next.js storefront with protected auth flows, searchable product and brand catalogues, a cart with live totals and stock limits, wishlists, coupons, checkout with saved or manual addresses and cash or online payment, and order history.',
      hardPart:
        'Keeping the data layer dependable: an API layer with retries on 5xx errors and cached catalogue fetches, plus image fallbacks, alongside debounced cart quantity updates that respect stock limits.',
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
        'A social feed needs real accounts, reliable post and comment management, and a browsing experience that holds up while loading more content.',
      built:
        'A React app with token-based sessions and protected routes, full post and comment CRUD against the Route Posts API, infinite scrolling, image uploads compressed on a canvas, and a share-post preview.',
      hardPart:
        'Tracking down production bugs across navigation state and scroll position, and fixing duplicate uploads while keeping the CRUD flows and infinite feed working.',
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
        'Planning a trip means checking several sources for holidays, events, weather, exchange rates and sunrise or sunset times instead of having them in one place.',
      built:
        'A travel-planning single-page app that combines third-party APIs for public holidays, long weekends and events with filters, weather, a currency converter and sunrise/sunset times, plus a "My Plans" list for saving trips.',
      hardPart:
        'Combining several third-party APIs into one React app, and an earlier vanilla-JS OOP version that used class-based views with history.pushState routing.',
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
        'A photography blog needs a clear way to browse posts, narrow them down and move through the collection across several pages.',
      built:
        'A multi-page React app with home, blog, post-details and custom 404 routes, plus search, category filtering, pagination and a grid/list toggle built from reusable Tailwind components over local JSON data.',
      hardPart:
        'Making search, category filtering, pagination and the grid/list toggle work together across the routed pages while keeping the components reusable and the content in local JSON.',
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
