const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, BorderStyle, WidthType, ShadingType,
  PageBreak, LevelFormat, Header, Footer, TabStopType,
  TabStopPosition, SimpleField
} = require('docx');
const fs = require('fs');

const GOLD = "C9A84C";
const DARK = "1F2937";
const WHITE = "FFFFFF";
const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 280, after: 120 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: GOLD, space: 4 } },
    children: [new TextRun({ text, bold: true, size: 26, color: DARK, font: "Arial" })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 180, after: 80 },
    children: [new TextRun({ text, bold: true, size: 22, color: "374151", font: "Arial" })]
  });
}

function body(text, opts = {}) {
  return new Paragraph({
    spacing: { before: 40, after: 60, line: 290 },
    children: [new TextRun({ text, size: 20, font: "Arial", color: DARK, ...opts })]
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { before: 30, after: 30 },
    children: [new TextRun({ text, size: 20, font: "Arial", color: DARK })]
  });
}

function space() {
  return new Paragraph({ spacing: { before: 40, after: 40 }, children: [new TextRun("")] });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

function screenshotBox(label, caption) {
  return [
    space(),
    space(),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [9026],
      rows: [new TableRow({
        children: [new TableCell({
          borders,
          width: { size: 9026, type: WidthType.DXA },
          shading: { fill: "FEFCE8", type: ShadingType.CLEAR },
          margins: { top: 240, bottom: 240, left: 280, right: 280 },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ text: "[ SCREENSHOT — " + label + " ]", bold: true, size: 19, color: "92400E", font: "Arial" })]
            }),
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 60 },
              children: [new TextRun({ text: caption, size: 17, color: "6B7280", italics: true, font: "Arial" })]
            }),
          ]
        })]
      })]
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 60, after: 160 },
      children: [new TextRun({ text: "Figure: " + label, size: 17, italics: true, color: "9CA3AF", font: "Arial" })]
    }),
    space(),
  ];
}

function routeTable(rows) {
  return new Table({
    width: { size: 9026, type: WidthType.DXA },
    columnWidths: [3000, 6026],
    rows: rows.map(([r, p], i) =>
      new TableRow({
        children: [
          new TableCell({
            borders, width: { size: 3000, type: WidthType.DXA },
            shading: { fill: i === 0 ? "1F2937" : (i % 2 === 0 ? "F9FAFB" : WHITE), type: ShadingType.CLEAR },
            margins: { top: 70, bottom: 70, left: 120, right: 120 },
            children: [new Paragraph({ children: [new TextRun({ text: r, bold: i === 0, size: 19, font: i === 0 ? "Arial" : "Courier New", color: i === 0 ? WHITE : "1E40AF" })] })]
          }),
          new TableCell({
            borders, width: { size: 6026, type: WidthType.DXA },
            shading: { fill: i === 0 ? "1F2937" : (i % 2 === 0 ? "F9FAFB" : WHITE), type: ShadingType.CLEAR },
            margins: { top: 70, bottom: 70, left: 120, right: 120 },
            children: [new Paragraph({ children: [new TextRun({ text: p, bold: i === 0, size: 19, font: "Arial", color: i === 0 ? WHITE : DARK })] })]
          }),
        ]
      })
    )
  });
}

function codeBlock(lines) {
  return new Table({
    width: { size: 9026, type: WidthType.DXA },
    columnWidths: [9026],
    rows: [new TableRow({
      children: [new TableCell({
        borders,
        width: { size: 9026, type: WidthType.DXA },
        shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
        margins: { top: 80, bottom: 80, left: 160, right: 160 },
        children: lines.map(l => new Paragraph({ children: [new TextRun({ text: l, font: "Courier New", size: 19, color: "1E40AF" })] }))
      })]
    })]
  });
}

// ── COVER ──────────────────────────────────────────────────────────────────
const cover = [
  new Paragraph({ spacing: { before: 1200 }, children: [new TextRun("")] }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "KAMELLE BEAUTY MALL", bold: true, size: 52, color: GOLD, font: "Arial" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text: "Beauty, Wellness, Fitness, and Confidence for Everyone.", size: 22, color: "6B7280", italics: true, font: "Arial" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 160, after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: GOLD, space: 1 } },
    children: [new TextRun("")]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120 },
    children: [new TextRun({ text: "SOFTWARE ENGINEERING SECTION", bold: true, size: 30, color: DARK, font: "Arial" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 60, after: 200 },
    children: [new TextRun({ text: "Website & E-Commerce  ·  Inventory & Analytics Dashboard", size: 22, color: "6B7280", font: "Arial" })]
  }),
  new Table({
    width: { size: 6500, type: WidthType.DXA },
    columnWidths: [2200, 4300],
    rows: [
      ["Prepared by", "Ebenda Assene Marthe Davida\nBi-Cheah Vanessa Ngong"],
      ["Section", "Software Engineering (SWE)"],
      ["Business", "Kamelle Beauty Mall"],
      ["Date", new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })],
    ].map(([k, v]) =>
      new TableRow({
        children: [
          new TableCell({
            borders, width: { size: 2200, type: WidthType.DXA },
            shading: { fill: "FEF9EC", type: ShadingType.CLEAR },
            margins: { top: 80, bottom: 80, left: 120, right: 120 },
            children: [new Paragraph({ children: [new TextRun({ text: k, bold: true, size: 20, font: "Arial", color: "92400E" })] })]
          }),
          new TableCell({
            borders, width: { size: 4300, type: WidthType.DXA },
            shading: { fill: WHITE, type: ShadingType.CLEAR },
            margins: { top: 80, bottom: 80, left: 120, right: 120 },
            children: v.split('\n').map(line => new Paragraph({ children: [new TextRun({ text: line, size: 20, font: "Arial", color: DARK })] }))
          }),
        ]
      })
    )
  }),
  pageBreak(),
];

// ── SECTION 1 ──────────────────────────────────────────────────────────────
const sec1 = [
  h1("1. Responsibilities"),
  body("The Website and Admin Dashboard team is responsible for designing and developing the digital platform that connects customers with the services offered by Kamelle Beauty Mall. The platform serves as the primary interface between the business and its customers, providing convenient access to beauty products, service bookings, and account management."),
  space(),
  body("The team is tasked with defining the application's structure, user experience, functional requirements, and technical specifications. Their objective is to create a seamless digital experience that improves customer convenience, increases operational efficiency, and provides administrators with the tools needed to manage inventory, track sales, and monitor business performance in real-time."),
  space(),
  pageBreak(),

  h1("2. Platform Concept"),
  body("The Kamelle Beauty Mall Website and Admin Dashboard are designed as two integrated but separate applications that work together to serve both customers and internal staff."),
  space(),
  
  h2("2.1 Customer-Facing Website"),
  body("The public website is a modern, user-friendly e-commerce platform that enables customers to discover beauty services, purchase products, schedule appointments, and manage their accounts. The platform features a clean interface with intuitive navigation, product filtering, and a secure booking system. Customers can browse the complete catalog of products and services, add items to their cart, and complete transactions without leaving the application."),
  space(),

  h2("2.2 Admin Dashboard"),
  body("The admin dashboard is a powerful management system that provides real-time visibility into business operations. Administrators can monitor sales performance through interactive charts and analytics, manage product inventory with stock tracking and low-stock alerts, and record new sales transactions. The dashboard is secured with authentication and accessible only to authorized staff members."),
  space(),

  h2("2.3 Unified Data Architecture"),
  body("Both applications share a common data layer built on mock data that simulates a real backend system. This ensures that customer actions on the website (such as product purchases) are immediately reflected in the admin dashboard, providing administrators with real-time business intelligence. The architecture is designed to easily transition to a Node.js + MongoDB backend in future phases."),
  space(),
  pageBreak(),

  h1("3. Key Features"),

  h2("3.1 Customer Features"),

  h2("3.1.1 Home Page"),
  body("The homepage serves as the entry point to the Kamelle Beauty Mall website. It features:"),
  bullet("Eye-catching hero section with brand messaging"),
  bullet("Featured products and services display"),
  bullet("Quick navigation to booking and shopping"),
  bullet("Professional branding with custom color scheme"),
  space(),

  h2("3.1.2 Product Catalog"),
  body("The catalog page allows customers to browse and purchase beauty products:"),
  bullet("Complete product listing with images and descriptions"),
  bullet("Search functionality to find products by name"),
  bullet("Category filtering (Hair Care, Skincare, Makeup, Wellness)"),
  bullet("Product ratings and customer reviews"),
  bullet("Add to cart functionality with real-time cart updates"),
  bullet("Price display in FCFA currency"),
  space(),

  h2("3.1.3 Appointment Booking System"),
  body("A three-step booking process that makes reserving services simple and convenient:"),
  bullet("Step 1: Select from available services with descriptions"),
  bullet("Step 2: Choose preferred date and time slot"),
  bullet("Step 3: Enter customer information and confirm booking"),
  bullet("Booking confirmation display upon completion"),
  bullet("Ability to modify or cancel appointments"),
  space(),

  h2("3.1.4 Customer Account Management"),
  body("Customers can create accounts and manage their profile:"),
  bullet("User registration and login functionality"),
  bullet("Persistent cart across sessions"),
  bullet("Order history tracking"),
  bullet("Personal profile information management"),
  bullet("Account preferences and settings"),
  space(),

  h2("3.2 Admin Features"),

  h2("3.2.1 Analytics Dashboard"),
  body("The main admin dashboard provides comprehensive business insights:"),
  bullet("KPI cards showing Total Revenue, Products in Stock, Stock Alerts, and Monthly Sales"),
  bullet("Interactive bar chart displaying monthly revenue trends"),
  bullet("Pie chart showing sales distribution by product category"),
  bullet("Line chart tracking revenue trends over time"),
  bullet("Real-time calculations of key business metrics"),
  space(),

  h2("3.2.2 Inventory Management"),
  body("Complete control over product inventory:"),
  bullet("View all products with stock levels and pricing"),
  bullet("Search and filter products by name or category"),
  bullet("Add new products to the catalog"),
  bullet("Edit existing product information"),
  bullet("Stock status indicators (In Stock, Low Stock, Out of Stock)"),
  bullet("Track units sold per product"),
  bullet("Manage product categories and pricing"),
  space(),

  h2("3.2.3 Sales Recording and Tracking"),
  body("Efficient sales transaction management:"),
  bullet("Record new sales transactions in real-time"),
  bullet("Select products and quantities from dropdown menu"),
  bullet("Automatic calculation of sale totals"),
  bullet("Complete transaction history with dates and staff information"),
  bullet("Summary metrics (Total Sales, Transaction Count, Average Order Value)"),
  bullet("Transaction ID generation for tracking"),
  space(),

  h2("3.2.4 Admin Authentication"),
  body("Secure access control for the admin dashboard:"),
  bullet("Professional login page with email and password verification"),
  bullet("Single admin account with fixed credentials (admin@beautyhub.cm)"),
  bullet("Protected routes that redirect unauthorized access to login"),
  bullet("Session management with logout functionality"),
  bullet("Sidebar with admin user information and sign-out button"),
  space(),
  pageBreak(),

  h1("4. Benefits"),

  h2("4.1 Benefits to Customers"),
  bullet("Convenient online booking without visiting the store"),
  bullet("Browse and purchase products from home"),
  bullet("Real-time product availability information"),
  bullet("Quick and easy checkout process"),
  bullet("Account history to track purchases and bookings"),
  bullet("Responsive design works on desktop and mobile devices"),
  bullet("Professional interface that builds brand trust"),
  space(),

  h2("4.2 Benefits to Kamelle Beauty Mall"),
  bullet("Increased customer engagement through digital channels"),
  bullet("Real-time business analytics for decision making"),
  bullet("Efficient inventory management reducing stockouts"),
  bullet("Automated sales tracking and reporting"),
  bullet("Reduced administrative workload through automation"),
  bullet("Ability to serve customers 24/7 online"),
  bullet("Data-driven insights to optimize business operations"),
  bullet("Competitive advantage through digital transformation"),
  space(),
  pageBreak(),

  h1("5. User Journey"),

  h2("5.1 Customer Journey"),
  body("The customer experience follows a simple and intuitive path:"),
  space(),

  h2("5.1.1 Step 1: Discovery"),
  body("The customer lands on the homepage and explores the Kamelle Beauty Mall brand. They browse featured products and services to understand what is offered."),
  space(),

  h2("5.1.2 Step 2: Browsing"),
  body("The customer navigates to either the Product Catalog or Booking page. They search for specific products or services using the search and filter functionality."),
  space(),

  h2("5.1.3 Step 3: Shopping or Booking"),
  body("The customer either adds products to their cart or begins the appointment booking process. They make selections based on their needs and preferences."),
  space(),

  h2("5.1.4 Step 4: Account Creation"),
  body("If the customer is new, they create an account with their email. Returning customers log in to their existing account."),
  space(),

  h2("5.1.5 Step 5: Checkout/Confirmation"),
  body("For products, customers review their cart and proceed to checkout. For appointments, they confirm the booking details in the final step."),
  space(),

  h2("5.1.6 Step 6: Order Confirmation"),
  body("The customer receives a confirmation of their purchase or booking. This information is stored in their account for future reference."),
  space(),

  h2("5.1.7 Step 7: Future Engagement"),
  body("The customer can return anytime to view their order history, make new purchases, or schedule additional appointments."),
  space(),

  h2("5.2 Admin Journey"),
  body("The administrator workflow is designed for efficiency and real-time decision making:"),
  space(),

  h2("5.2.1 Step 1: Login"),
  body("The admin accesses the admin portal using the secure login page with their credentials (admin@beautyhub.cm / admin123)."),
  space(),

  h2("5.2.2 Step 2: Dashboard Review"),
  body("Upon login, the admin is taken to the analytics dashboard where they can immediately see business performance metrics and KPI cards."),
  space(),

  h2("5.2.3 Step 3: Data Analysis"),
  body("The admin reviews charts and analytics to understand sales trends, revenue performance, and category distribution."),
  space(),

  h2("5.2.4 Step 4: Inventory Management"),
  body("The admin navigates to the Inventory section to check stock levels, add new products, or update existing product information."),
  space(),

  h2("5.2.5 Step 5: Sales Recording"),
  body("Throughout the day, the admin records new sales transactions as they occur, either from in-store purchases or online orders."),
  space(),

  h2("5.2.6 Step 6: Performance Monitoring"),
  body("The admin can return to the dashboard at any time to see updated metrics reflecting new sales and inventory changes."),
  space(),

  h2("5.2.7 Step 7: Logout"),
  body("When finished, the admin clicks the 'Sign Out' button in the sidebar to securely end their session."),
  space(),
  pageBreak(),

  h1("6. Tech Stack & Project Setup"),
  body("We built this Kamelle Beauty Mall platform using React.js as the frontend framework, initialised with Create React App. The application runs on a local development server via Node.js and npm. The project follows a separation-of-concerns architecture: the public ecommerce website and the admin dashboard are maintained as distinct applications with separate entry points and routing logic."),
  space(),
  body("The public website source files are organized in src/pages (Home, Catalog, Booking, Account) and src/components (Navbar, cart handlers), while admin dashboard files are in src/admin/pages (Dashboard, Inventory, Sales) and src/admin/components (Sidebar). Both sections share src/Data/ for the mock dataset and src/App.css for brand styling."),
  space(),
  body("The following commands were used to initialise the project and install dependencies:"),
  space(),
  codeBlock([
    "npx create-react-app beauty-hub",
    "npm install react-router-dom recharts axios",
    "npm start",
  ]),
  space(),
  body("React Router DOM handles all navigation between pages without page reloads. Recharts provides the interactive bar, line, and pie charts on the analytics dashboard. The CSS custom properties defined in App.css enforce the Kamelle brand colour palette — Kamelle Gold (#C9A84C), Rose (#D4698A), and deep black backgrounds — consistently across every page and component. Both applications share the same mockData.js file, which acts as the single source of truth for product inventory, transaction data, and user information."),
  space(),

  h1("7. Architecture Overview"),
  body("The Kamelle Beauty Mall platform is architected as two independent React applications running on the same codebase with separate entry points and routing contexts. The architecture ensures security, performance, and maintainability."),
  space(),
  body("Architecture Rationale:"),
  bullet("Security: Admin pages are never accessible via public routes, reducing attack surface."),
  bullet("Authentication: Different login flows and session management for customers vs. staff."),
  bullet("Performance: Each application can be optimized and scaled independently."),
  bullet("Maintenance: Clear separation makes it easier for teams to develop features without conflicts."),
  bullet("Future Deployment: Admin dashboard can be deployed to a private server while the website remains public."),
  space(),
  body("Public Website Routes:"),
  space(),
  routeTable([
    ["URL Route", "Page / Purpose"],
    ["/", "Landing page (redirects to /home)"],
    ["/home", "Public homepage with featured products & services"],
    ["/catalog", "Product catalog with search and filtering"],
    ["/booking", "3-step appointment booking system"],
    ["/account", "Customer login, cart, and order history"],
  ]),
  space(),
  body("Admin Dashboard Routes:"),
  space(),
  routeTable([
    ["URL Route", "Page / Purpose"],
    ["/admin/login", "Admin login portal"],
    ["/admin/dashboard", "Analytics dashboard (KPIs + charts)"],
    ["/admin/inventory", "Product management & stock control"],
    ["/admin/sales", "Transaction recording & reporting"],
  ]),
  space(),
  
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 160, after: 60 },
    border: { top: { style: BorderStyle.SINGLE, size: 4, color: GOLD, space: 4 } },
    children: [new TextRun({ text: "End of Report — Website & E-Commerce Platform", size: 18, italics: true, color: "6B7280", font: "Arial" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 40 },
    children: [new TextRun({ text: "Ebenda Assene Marthe Davida  ·  Bi-Cheah Vanessa Ngong  ·  SWE Section  ·  2026", size: 17, color: "9CA3AF", font: "Arial" })]
  }),
];

// ── BUILD ──────────────────────────────────────────────────────────────────
const doc = new Document({
  numbering: {
    config: [{
      reference: "bullets",
      levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 560, hanging: 280 } } } }]
    }]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 20 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: DARK },
        paragraph: { spacing: { before: 280, after: 120 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 22, bold: true, font: "Arial", color: "374151" },
        paragraph: { spacing: { before: 180, after: 80 }, outlineLevel: 1 } },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1000, right: 1000, bottom: 1000, left: 1000 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: GOLD, space: 3 } },
          children: [new TextRun({ text: "Kamelle Beauty Mall  |  SWE Report  |  Website & E-Commerce", size: 17, color: "9CA3AF", font: "Arial" })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          border: { top: { style: BorderStyle.SINGLE, size: 2, color: GOLD, space: 3 } },
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
          children: [
            new TextRun({ text: "Ebenda Assene M.D.  ·  Bi-Cheah Vanessa N.", size: 17, color: "9CA3AF", font: "Arial" }),
            new TextRun({ text: "\tPage ", size: 17, color: "9CA3AF", font: "Arial" }),
            new SimpleField("PAGE"),
          ]
        })]
      })
    },
    children: [
      ...cover,
      ...sec1,
    ]
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('Kamelle_Beauty_Report.docx', buf);
  console.log('Report generated successfully: Kamelle_Beauty_Report.docx');
});
