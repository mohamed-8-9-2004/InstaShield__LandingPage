const fs = require('fs');
const docx = require('docx');
const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType } = docx;
const sizeOf = require('image-size');

// For Node version compatibility
const fetch = global.fetch || require('node-fetch');

const snippets = [
  {
    title: "1. Real-time System Status Fetching",
    code: `  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/status');
        const json = await res.json();
        setData(json);
        setLoading(false);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);`,
    explanation: [
      "Utilizes `useState` for state management (data and loading states).",
      "Uses the `useEffect` hook to trigger an initial asynchronous data fetch on component mount.",
      "Implements a polling mechanism with `setInterval` to refresh system metrics every 5 seconds.",
      "Includes clean-up logic (`clearInterval`) to prevent memory leaks when the component unmounts."
    ]
  },
  {
    title: "2. Magnetic Hover Interaction (Framer Motion)",
    code: `  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Calculate distance from center
    const distanceX = clientX - (left + width / 2);
    const distanceY = clientY - (top + height / 2);
    
    // Apply spring physics within a max displacement threshold
    x.set(Math.max(-20, Math.min(20, distanceX * 0.35)));
    y.set(Math.max(-20, Math.min(20, distanceY * 0.35)));
  };`,
    explanation: [
      "Attaches a `useRef` to DOM elements for real-time bounding box intersection calculations.",
      "Retrieves cursor position via `React.MouseEvent` combined with `getBoundingClientRect()`.",
      "Leverages Framer Motion's `useMotionValue` to control exact translation on the X and Y axes.",
      "Implements a custom displacement threshold to restrict the 'magnetic' pull distance."
    ]
  },
  {
    title: "3. Modular Visual Component (PhoneMockup)",
    code: `function PhoneMockup({ variant = "home", isMain = false }) {
  const imageMap = {
    analytics: '/home.png',
    home: '/left.png',
    security: '/right.png'
  };

  return (
    <div className={\`relative bg-brand-dark/95 border-10 rounded-[45px] overflow-hidden shadow-2xl
      \${isMain 
        ? 'w-[340px] h-[680px] border-brand-dark' 
        : 'w-[320px] h-[640px] opacity-90 border-gray-800'}\`}>
        
      <Image
        src={imageMap[variant]}
        alt={\`\${variant} screen\`}
        width={340}
        height={680}
        className="w-full h-full object-cover"
      />
    </div>
  );
}`,
    explanation: [
      "Modular functional component enforcing strong typed variants ('home', 'analytics', 'security').",
      "Employs dynamic Tailwind CSS classes based on the `isMain` boolean flag to toggle structural layout and z-index visualization.",
      "Utilizes Next.js `<Image/>` component for optimized asset delivery and lazy loading.",
      "Implements a mapping mechanism `imageMap` to seamlessly connect variants to specific visual assets."
    ]
  },
  {
    title: "4. Dynamic Layout and Internationalization Hook",
    code: `export function FraudSection() {
  const { t } = useLanguage();

  return (
    <div className="lg:w-1/2" data-aos="fade-left">
      <span className="text-red-400 font-semibold tracking-wide text-sm">
        {t('sec_fraud_badge')}
      </span>
      <h2 className="text-4xl font-bold mt-2 mb-6">
        {t('sec_fraud_title')}
      </h2>
      
      <ul className="space-y-4">
        {([1, 2, 3] as const).map(i => (
          <li key={i} className="flex items-center gap-3">
            <i className="fa-solid fa-check text-brand-success"></i>
            <span>{t(\`sec_fraud_list_\${i}\`)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
    explanation: [
      "Uses the custom `useLanguage()` hook to extract translation tokens for robust internationalization.",
      "Applies `data-aos` props to integrate seamlessly with the Animate On Scroll (AOS) library.",
      "Generates UI components iteratively from a tightly-typed readonly tuple array using `.map()`.",
      "Dynamically interpolates internationalization keys inside map iterations to maintain scalable code blocks."
    ]
  }
];

// Clean up backslashes that might have ended up in code strings because of JSON serialization
snippets.forEach(s => {
  s.code = s.code.replace(/\\\\/g, '\\');
  // Specifically un-escape \` and \$ which might break the visual code rendering
  s.code = s.code.replace(/\\\`/g, '\`');
  s.code = s.code.replace(/\\\$/g, '\$');
});

async function fetchCarbonImageBuffer(code) {
  const response = await fetch("https://carbonara.solopov.dev/api/cook", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    body: JSON.stringify({
      code: code,
      backgroundColor: "rgba(17, 24, 39, 1)", // brand dark background
      theme: "one-dark",
      language: "tsx",
      dropShadow: true,
      dropShadowOffsetY: "20px",
      dropShadowBlurRadius: "60px",
      windowTheme: "mac"
    })
  });

  if (!response.ok) {
    const txt = await response.text();
    throw new Error("Failed to fetch image: " + response.statusText + " " + txt);
  }

  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

async function createDoc() {
  console.log("Fetching images from Carbonara API...");
  const snippetNodes = [];

  for (let i = 0; i < snippets.length; i++) {
    const snip = snippets[i];
    console.log(`Fetching image ${i + 1}/4 for: ${snip.title}`);
    const imgBuffer = await fetchCarbonImageBuffer(snip.code);

    const dimensions = sizeOf(imgBuffer);
    const targetWidth = 550;
    const targetHeight = Math.round((targetWidth / dimensions.width) * dimensions.height);

    snippetNodes.push(
      new Paragraph({
        text: snip.title,
        heading: HeadingLevel.HEADING_3,
        spacing: { before: 400, after: 200 }
      }),
      new Paragraph({
        children: [
          new ImageRun({
            data: imgBuffer,
            transformation: {
              width: targetWidth,
              height: targetHeight,
            },
          }),
        ],
        alignment: AlignmentType.CENTER,
      })
    );

    // Add bullet points
    snip.explanation.forEach(point => {
      snippetNodes.push(
        new Paragraph({
          text: point,
          bullet: { level: 0 },
          spacing: { before: 50, after: 50 },
          indent: { left: 720, hanging: 360 } // Standard Word bullet indent
        })
      );
    });
  }

  console.log("Assembling Word document...");

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: "5.3 Sample Application Codes",
            heading: HeadingLevel.HEADING_2,
            spacing: { after: 300 }
          }),
          new Paragraph({
            text: "This section showcases the core logic, modular components, and interactive features of the landing page. The application adopts a modern tech stack centered heavily around React hooks and state management to guarantee a seamless and highly responsive user experience. Below are critical code snippets highlighting key implementation details alongside comprehensive logical explanations.",
            spacing: { after: 400 }
          }),
          ...snippetNodes
        ]
      }
    ]
  });

  const b64string = await Packer.toBuffer(doc);
  fs.writeFileSync("5.3_Sample_Application_Codes.docx", b64string);
  console.log("Successfully generated DOCX file.");
}

createDoc().catch(err => console.error(err));
