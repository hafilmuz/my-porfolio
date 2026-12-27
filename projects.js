const projects = [
    {
        id: "project-6",
        title: "ShopFlow",
        category: "Retail web app",
        summary: "Sales, billing, and inventory management for small shops.",
        description: "A complete retail sales and inventory management system designed for small shops. Features a mobile-friendly billing counter, product and stock management, real-time sales tracking, partial and full returns, and detailed sales reports. Built with React, Tailwind CSS, and Supabase to simplify everyday shop operations.",
        image: "projectImages/shopflow.png",
        imageWidth: 1893,
        imageHeight: 902,
        imageAlt: "ShopFlow admin dashboard with sales totals, stock alerts, and recent transactions",
        imageCaption: "The ShopFlow admin dashboard",
        tech: ["React", "JavaScript", "Tailwind CSS", "Supabase", "Vite", "jsPDF"],
        liveLink: "https://dezway-shopflow.vercel.app/",
        githubLink: "https://github.com/hafilmuz/demo-sales",
        overview: "ShopFlow is a browser-based app for small retail counters. It gives staff one place to bill weighed or packaged items, handle returns, and review the day’s sales.",
        highlights: [
            {
                title: "Counter billing",
                description: "Add weighed or packaged items, choose Cash, UPI, or Card, and complete the bill from the counter."
            },
            {
                title: "Flexible returns",
                description: "Return individual items or a full sale. ShopFlow restores the returned quantities automatically."
            },
            {
                title: "Daily reports",
                description: "Review sales totals and the payment breakdown, then export the day’s report as a PDF."
            }
        ],
        visuals: [
            {
                image: "projectImages/shopflow-dashboard-actions.png",
                imageWidth: 1536,
                imageHeight: 250,
                imageAlt: "ShopFlow dashboard with shortcuts to record a sale, manage products, and update stock beside stock alerts",
                imageCaption: "ShopFlow dashboard with quick actions for the retail counter"
            }
        ],

        features: [
            "Mobile-Friendly Counter Billing System",
            "Product Management with Categories",
            "Inventory and Stock Management",
            "Real-Time Sales Tracking and Dashboard",
            "Partial and Full Sales Return Management",
            "Automatic Stock Restoration After Returns",
            "Detailed Sales Reports with PDF Export",
            "Unit Conversion Support (KG, G, MG, Litre, ML, etc.)",
            "Low-Stock Alerts and Stock Updates",
            "Search and Filter Products"
        ]
    }
];
