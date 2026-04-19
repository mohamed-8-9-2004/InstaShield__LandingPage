const fs = require('fs');
const docx = require('docx');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = docx;

const sections = [
  {
    heading: "5.3.1 Main Application Entry and Intersection Logic (page.tsx)",
    placeholderId: 1,
    explanation: "This code segment represents the primary entry point of the frontend application, acting as the central orchestrator for the landing page's structural components. It employs the native IntersectionObserver API combined with React state hooks to dynamically track the user's viewport context and highlight the active navigation section. Structurally, it integrates the Animate On Scroll (AOS) library to trigger synchronized animations as individual components enter the viewport. This component is highly critical to the system architecture because it manages the global bidirectional text rendering (LTR/RTL) and orchestrates the conditional rendering of floating UI elements like the 'Scroll to Top' button. By centralizing these declarative layout rules and intersection listeners, it contributes significantly to a highly responsive, performant, and cohesive user experience."
  },
  {
    heading: "5.3.2 Global State and Internationalization Management (LanguageContext.tsx)",
    placeholderId: 2,
    explanation: "This segment illustrates the implementation of the global state management system responsible for the application's internationalization capabilities. Utilizing React's Context API, this architecture encapsulates the logic required to dynamically toggle and persist user language preferences using browser local storage protocols. It is a critical node in the system architecture because it decouples hardcoded text from the presentation layer, allowing components to consume translation mappings consistently throughout the UI tree. Furthermore, it explicitly handles post-hydration DOM synchronization to prevent client-server rendering mismatch errors inherent in static site generation workflows. This module ensures the entire application remains scalable and easily extensible for future language additions without requiring overarching structural refactors."
  },
  {
    heading: "5.3.3 Client-Side Asynchronous Data Polling (SystemStatus.tsx)",
    placeholderId: 3,
    explanation: "This implementation demonstrates the client-side data fetching architecture designed to provide users with real-time operational transparency. The core logic relies on the React useEffect hook to establish a resilient, continuous polling mechanism that periodically interrogates the backend health API endpoint. From a systems perspective, this component is essential as it seamlessly translates raw JSON server metrics into dynamic, color-coded visual feedback regarding the integrity of distributed nodes. It importantly implements strict lifecycle management by integrating a clearInterval cleanup function, mathematically preventing memory leak degradation during component unmounting. Its contribution to the application is fundamental, as it guarantees the client-facing dashboard accurately mirrors server-side realities in near real-time without necessitating manual user intervention."
  },
  {
    heading: "5.3.4 Serverless Infrastructure API (route.ts)",
    placeholderId: 4,
    explanation: "This code fragment represents the backend serverless infrastructure responsible for simulating structural health metrics to the client interface. Operating within the Next.js app/api directory, it constructs an asynchronous GET handler that returns strategically structured JSON payloads adhering to strict interface contracts. This segment is an important architectural pillar because it demonstrates the decoupling of backend data provisioning from frontend rendering logic, utilizing standard RESTful communication paradigms. Additionally, it intelligently randomized latency algorithms to simulate realistic database and payment gateway processing behaviors under simulated load constraints. Ultimately, this isolated microservice logic enables the frontend to thoroughly validate its resilience protocols, ensuring error handling and state updates function correctly before scaling to a fully distributed database architecture."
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
        new TextRun({ text: "(The screenshot of the real code from the project will be inserted here later)", font: "Courier New", size: 24, italics: true })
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
  console.log("Assembling Academic Word document from real project code segments...");
  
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
      spacing: { after: 400, line: 360 } // 1.5 line spacing typical for academic
    })
  );

  sections.forEach((sec) => {
    // Subsection Heading
    contentNodes.push(
      new Paragraph({
        text: sec.heading,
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
  fs.writeFileSync("5.3_Sample_Application_Codes_Real_Project.docx", b64string);
  console.log("Successfully generated DOCX file: 5.3_Sample_Application_Codes_Real_Project.docx");
}

generateDoc().catch(err => console.error(err));
