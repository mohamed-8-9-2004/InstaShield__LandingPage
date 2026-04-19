const fs = require('fs');
const docx = require('docx');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = docx;

const sections = [
  {
    heading: "5.3.1 Landing Page Layout Implementation",
    placeholderId: 1,
    explanation: "This code segment illustrates the primary structural foundation of the application's landing page, utilizing modular React components to construct an engaging initial user interface. The component integrates Next.js optimized image rendering and responsive design utilities to seamlessly adapt the presentation layer across both mobile and desktop environments. Its primary purpose is to immediately capture user attention and funnel navigation toward core product features. Architecturally, this implementation is critical as it establishes the visual hierarchy and employs dynamic class binding to toggle structural layouts based on device constraints. By leveraging component encapsulation, it significantly contributes to the overall system functionality by ensuring optimal rendering performance and maintainability. Consequently, this component serves as the scalable blueprint for other top-level visual sections within the frontend architecture."
  },
  {
    heading: "5.3.2 API Data Fetching Logic",
    placeholderId: 2,
    explanation: "This implementation showcases the core asynchronous data synchronization logic responsible for providing users with real-time operational transparency. The component leverages the native React `useEffect` hook to establish a periodic polling mechanism that continuously communicates with the backend health API endpoint. Its explicit purpose is to fetch, process, and render critical latency and structural integrity metrics across the distributed system. From an architectural perspective, this code is highly significant because it demonstrates resilient client-side state management, including progressive loading states and error handling protocols during network anomalies. It contributes to the overall application functionality by maintaining an active, non-blocking background connection that automatically manages its own lifecycle cleanup upon component unmounting. Ultimately, this ensures that the client-side system dashboard remains accurately synchronized with server-side realities without introducing memory leaks."
  },
  {
    heading: "5.3.3 Reusable UI Component Implementation",
    placeholderId: 3,
    explanation: "This code segment demonstrates the encapsulation of advanced physics-based micro-interactions within a highly reusable structural component. Utilizing the Framer Motion library, the component calculates relative mouse positioning upon hover events to apply a controlled spring physics displacement matrix to the DOM boundaries. Its primary purpose is to elevate the user experience by providing tactile, dynamic feedback without writing redundant event listener logic across individual elements. Architecturally, creating this as an abstracted wrapper component is essential, as it enforces the DRY (Don't Repeat Yourself) principle while maintaining strict type safety via global TypeScript interfaces. It prominently contributes to the overarching system functionality by allowing developers to seamlessly imbue any standard interactive element with sophisticated animation capabilities. As a result, this component significantly supports maintaining a cohesive, premium design language throughout the entire application ecosystem."
  },
  {
    heading: "5.3.4 Navigation and Routing Logic",
    placeholderId: 4,
    explanation: "This fragment represents the core navigational command center of the frontend system, seamlessly managing client-side routing and localized state transitions. The implementation dynamically calculates scroll positioning to conditionally render a fixed, translucent navigation header for optimal user accessibility during deep vertical scrolling. Its explicit purpose is to facilitate fluid transitions between segregated application routes, bidirectional language toggling, and multi-tier dropdown menus without triggering full page reloads. Architecturally, this logic is paramount because it securely handles dynamic interface visibility states and serves as the primary conduit for internationalization bindings through custom context hooks. It functionally anchors the application by ensuring consistent navigational awareness and reducing cognitive load for the end user across disparate application segments. Therefore, this component acts as the foundational navigation skeleton that reliably binds the diverse architectural domains of the project together."
  }
];

function createPlaceholder(id) {
  return [
    new Paragraph({
      children: [
        new TextRun({ text: "----------------------------------------", font: "Courier New", size: 24 })
      ],
      alignment: AlignmentType.CENTER,
      spacing: { before: 200 }
    }),
    new Paragraph({
      children: [
        new TextRun({ text: `[ Screenshot Placeholder – Code Example ${id} ]`, font: "Courier New", size: 24, bold: true })
      ],
      alignment: AlignmentType.CENTER
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "(Screenshot will be inserted here from Antigravity application)", font: "Courier New", size: 24, italics: true })
      ],
      alignment: AlignmentType.CENTER
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "----------------------------------------", font: "Courier New", size: 24 })
      ],
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 }
    })
  ];
}

async function generateDoc() {
  console.log("Assembling Academic Word document...");
  
  const contentNodes = [];

  contentNodes.push(
    new Paragraph({
      text: "5.3 Sample Application Codes",
      heading: HeadingLevel.HEADING_2,
      spacing: { after: 300 }
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: "The purpose of this section is to demonstrate the practical implementation of the system by presenting selected code segments that represent the core logic and functionality of the application.",
          size: 24, // 12pt font
          font: "Times New Roman"
        })
      ],
      heading: HeadingLevel.NORMAL,
      spacing: { after: 400, line: 360 } // 1.5 line spacing typical for academic
    })
  );

  sections.forEach((sec) => {
    // Subsection Heading
    contentNodes.push(
      new Paragraph({
        children: [
          new TextRun({ text: sec.heading, font: "Times New Roman", size: 28, bold: true })
        ],
        heading: HeadingLevel.HEADING_3,
        spacing: { before: 400, after: 200 }
      })
    );

    // Add Placeholder
    contentNodes.push(...createPlaceholder(sec.placeholderId));

    // Add Explanation Paragraph
    contentNodes.push(
      new Paragraph({
        children: [
          new TextRun({
            text: sec.explanation,
            size: 24,
            font: "Times New Roman"
          })
        ],
        spacing: { before: 200, after: 400, line: 360 }, // 1.5 line spacing
        alignment: AlignmentType.JUSTIFIED
      })
    );
  });

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: contentNodes
      }
    ]
  });

  const b64string = await Packer.toBuffer(doc);
  fs.writeFileSync("5.3_Sample_Application_Codes_Academic.docx", b64string);
  console.log("Successfully generated DOCX file: 5.3_Sample_Application_Codes_Academic.docx");
}

generateDoc().catch(err => console.error(err));
