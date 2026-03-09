export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const faqCategories = [
  "Understanding Technology",
  "Choosing a System",
  "Installation & Setup",
  "Maintenance & Lifespan",
  "Performance & Expectations",
  "Cost & Value",
  "Technical Questions",
  "Troubleshooting",
  "Safety & Compatibility",
  "Getting Help",
];

export const faqs: FAQItem[] = [
  // Understanding Technology (5 Q&As)
  {
    category: "Understanding Technology",
    question: "What is cathodic protection and how does it work?",
    answer:
      "Cathodic protection is an electrochemical technique that prevents corrosion by making the protected metal (your HVAC coil) the cathode in an electrochemical cell. CoilShield systems use either a sacrificial anode (which corrodes instead of your coil) or an impressed current system (ICCP) that applies a small electrical current to prevent corrosion. This is the same proven technology used to protect ships, pipelines, and infrastructure for over 200 years.",
  },
  {
    category: "Understanding Technology",
    question: "How does CoilShield prevent coil corrosion?",
    answer:
      "CoilShield creates a protective electrical current that flows through the coil when it's wet (when corrosion occurs). This current prevents the electrochemical reactions that cause corrosion. The system is self-regulating—it only activates when the coil is wet, which is exactly when corrosion happens. This targeted protection extends coil life by 10+ years.",
  },
  {
    category: "Understanding Technology",
    question:
      "What's the difference between sacrificial anode and ICCP systems?",
    answer:
      "Sacrificial anode systems use a metal anode (typically zinc or magnesium) that corrodes instead of your coil. They're economical, easy to install, and perfect for residential and light commercial applications. ICCP (Impressed Current Cathodic Protection) systems use a power supply to create the protective current, offering more precise control and longer service life. ICCP is ideal for critical commercial and industrial facilities.",
  },
  {
    category: "Understanding Technology",
    question: "Is this technology proven and reliable?",
    answer:
      "Yes. Cathodic protection has been protecting metal infrastructure for over 200 years. It's the standard method for protecting ships, oil pipelines, water tanks, and bridges. CoilShield adapts this proven technology specifically for HVAC coils, with thousands of successful installations protecting coils from corrosion worldwide.",
  },
  {
    category: "Understanding Technology",
    question: "Will CoilShield work with my existing HVAC system?",
    answer:
      "Yes. CoilShield is compatible with all HVAC systems, including residential, commercial, and industrial units. It works with aluminum coils, copper coils, and mixed-metal coils. The system installs on the suction line without requiring modifications to your existing HVAC equipment or refrigerant handling.",
  },

  // Choosing a System (4 Q&As)
  {
    category: "Choosing a System",
    question: "Which CoilShield system is right for my application?",
    answer:
      "For residential and light commercial applications, the sacrificial anode system offers excellent protection at an economical price. For critical commercial facilities, industrial applications, or properties in highly corrosive environments (coastal areas, pool facilities), the ICCP device provides more precise control and longer service life. Our team can help you choose the right system for your specific needs.",
  },
  {
    category: "Choosing a System",
    question: "Do I need professional installation?",
    answer:
      "While CoilShield systems are designed for straightforward installation, we recommend professional installation by a qualified HVAC technician for optimal results. Professional installation ensures proper placement, electrical connections (for ICCP), and system verification. We provide detailed installation guides and can help you find qualified installers in your area.",
  },
  {
    category: "Choosing a System",
    question: "Can I install CoilShield on multiple units?",
    answer:
      "Yes. CoilShield can protect multiple HVAC units. Each unit typically requires its own protection system, though some ICCP systems can protect multiple coils depending on the configuration. For properties with multiple units, we offer volume pricing and can help design a protection strategy for your entire facility.",
  },
  {
    category: "Choosing a System",
    question: "What if my coil has already started corroding?",
    answer:
      "CoilShield is most effective when installed before significant corrosion occurs. However, if your coil shows early signs of corrosion, installing CoilShield can slow or stop further deterioration, potentially extending the coil's remaining life. For coils with advanced corrosion, replacement may be necessary, but installing CoilShield on the new coil will prevent future failures.",
  },

  // Installation & Setup (5 Q&As)
  {
    category: "Installation & Setup",
    question: "How long does installation take?",
    answer:
      "Installation typically takes 1-2 hours for a sacrificial anode system and 2-4 hours for an ICCP device, depending on system accessibility and electrical requirements. The installation is non-invasive and doesn't require disassembling your air handler or handling refrigerant.",
  },
  {
    category: "Installation & Setup",
    question: "Where is CoilShield installed?",
    answer:
      "CoilShield installs on the suction line of your HVAC system, which is typically accessible without disassembling the air handler. The system connects to the coil through the refrigerant lines, creating the protective current path. Installation requires no modifications to your existing HVAC equipment.",
  },
  {
    category: "Installation & Setup",
    question: "Do I need electrical work for installation?",
    answer:
      "Sacrificial anode systems require no electrical connections—they work through electrochemical principles. ICCP devices require a standard 120V electrical connection (or 240V for some models) and should be installed by a qualified electrician. Both systems are designed for straightforward installation.",
  },
  {
    category: "Installation & Setup",
    question: "Can I install CoilShield myself?",
    answer:
      "While CoilShield systems are designed for straightforward installation, we strongly recommend professional installation by a qualified HVAC technician. Professional installation ensures proper placement, correct electrical connections (for ICCP), system verification, and warranty compliance. DIY installation may void warranties.",
  },
  {
    category: "Installation & Setup",
    question: "What tools and materials do I need for installation?",
    answer:
      "Installation requires basic HVAC tools (pipe wrenches, tubing cutters), electrical tools for ICCP systems, and standard installation materials. All necessary components are included in the CoilShield kit. Detailed installation guides list all required tools and provide step-by-step instructions.",
  },

  // Maintenance & Lifespan (5 Q&As)
  {
    category: "Maintenance & Lifespan",
    question: "How long does CoilShield last?",
    answer:
      "Sacrificial anode systems typically last 5-10 years before anode replacement is needed. ICCP devices can last 15-20+ years with minimal maintenance. Both systems are designed for long service life and require minimal ongoing maintenance. Regular visual inspections are recommended to ensure proper operation.",
  },
  {
    category: "Maintenance & Lifespan",
    question: "What maintenance does CoilShield require?",
    answer:
      "CoilShield systems require minimal maintenance. Visual inspections every 6-12 months are recommended to check for proper installation and signs of wear. Sacrificial anodes may need replacement every 5-10 years depending on water chemistry and usage. ICCP systems may require periodic calibration checks. All maintenance requirements are detailed in the system documentation.",
  },
  {
    category: "Maintenance & Lifespan",
    question: "How do I know if CoilShield is working?",
    answer:
      "ICCP systems include indicator lights and monitoring capabilities that show system status. For sacrificial anode systems, visual inspection of the anode condition indicates system operation. Most importantly, your coil should show no signs of corrosion. Regular HVAC maintenance should include checking the CoilShield system as part of routine service.",
  },
  {
    category: "Maintenance & Lifespan",
    question: "What happens when the sacrificial anode is consumed?",
    answer:
      "When a sacrificial anode is consumed (typically after 5-10 years), it needs replacement. Anode replacement is straightforward and can be done during routine HVAC maintenance. The old anode is removed and a new one is installed. This is much more economical than replacing the entire coil.",
  },
  {
    category: "Maintenance & Lifespan",
    question: "Will CoilShield affect my HVAC system's performance?",
    answer:
      "No. CoilShield has no impact on your HVAC system's cooling or heating performance. It operates independently, only providing corrosion protection. The system doesn't interfere with refrigerant flow, air flow, or any other HVAC functions. Your system will operate exactly as before, but with protection against corrosion.",
  },

  // Performance & Expectations (4 Q&As)
  {
    category: "Performance & Expectations",
    question: "How much longer will my coil last with CoilShield?",
    answer:
      "CoilShield typically extends coil life by 10+ years. The exact extension depends on factors like water chemistry, operating conditions, and initial coil condition. In many cases, coils protected by CoilShield outlast the rest of the HVAC system, eliminating the need for premature coil replacement.",
  },
  {
    category: "Performance & Expectations",
    question: "Does CoilShield work in all environments?",
    answer:
      "Yes. CoilShield is effective in all environments, but it's especially valuable where corrosion is accelerated: coastal properties, pool facilities, agricultural operations, and areas with aggressive water chemistry. CoilShield helps prevent coil failure; manufacturer warranty terms remain with the OEM.",
  },
  {
    category: "Performance & Expectations",
    question: "What if my warranty doesn't cover coil failure?",
    answer:
      "Manufacturer warranty terms are between you and the manufacturer; CoilShield does not replace or extend OEM warranty. Many manufacturers exclude challenging environments (coastal, pool, agricultural, corrosive). CoilShield is a corrosion-prevention product that can help extend coil life and reduce the likelihood of failure—so you may never need to make a claim. Check your warranty for exclusions; we recommend professional installation and can help with product selection.",
  },
  {
    category: "Performance & Expectations",
    question: "Can CoilShield prevent all types of coil failure?",
    answer:
      "CoilShield prevents corrosion-related failures, which are the leading cause of premature coil replacement. It doesn't protect against mechanical damage, refrigerant leaks from other causes, or failures unrelated to corrosion. However, by preventing the most common failure mode, CoilShield significantly extends coil life and reduces replacement frequency.",
  },

  // Cost & Value (5 Q&As)
  {
    category: "Cost & Value",
    question: "How much does CoilShield cost?",
    answer:
      "CoilShield systems range from economical sacrificial anode systems for residential applications to professional ICCP devices for commercial facilities. Pricing depends on system type, installation requirements, and application size. Contact us for a quote tailored to your specific needs. Most systems pay for themselves by preventing just one coil replacement.",
  },
  {
    category: "Cost & Value",
    question: "What's the return on investment for CoilShield?",
    answer:
      "CoilShield typically pays for itself by preventing a single coil replacement, which costs $850-$2,400 even with warranty coverage. When you factor in the cost of downtime (1-3 weeks without cooling), lost productivity, and inconvenience, the ROI is even more compelling. Most systems provide 10+ years of protection, making the investment highly cost-effective.",
  },
  {
    category: "Cost & Value",
    question: "Does CoilShield affect my energy bills?",
    answer:
      "No. CoilShield has no impact on your HVAC system's energy consumption. The system operates independently and doesn't affect cooling efficiency, heating performance, or energy usage. In fact, by preventing coil corrosion and maintaining optimal heat transfer, CoilShield may help maintain system efficiency over time.",
  },
  {
    category: "Cost & Value",
    question: "Are there any ongoing costs?",
    answer:
      "Sacrificial anode systems require anode replacement every 5-10 years (a relatively small cost compared to coil replacement). ICCP systems have minimal ongoing costs, primarily periodic maintenance checks. Both systems are designed for low total cost of ownership over their service life.",
  },
  {
    category: "Cost & Value",
    question: "Is CoilShield covered by warranty?",
    answer:
      "Yes. Sacrificial anode systems come with a 1-year warranty; ICCP devices come with a 5-year warranty (defects in materials and workmanship). CoilShield helps prevent coil failure; it does not replace or extend your HVAC manufacturer's warranty. Warranty terms for your coil and equipment remain with the OEM.",
  },
  {
    category: "Cost & Value",
    question:
      "What does HVAC warranty typically cover vs. NOT cover for coil failures?",
    answer:
      "Most manufacturer warranties cover only the replacement coil part itself—not the costs you'll actually pay. What warranty typically does NOT cover: labor to diagnose the problem ($150-300), labor to remove and install the new coil ($400-1,200), refrigerant recovery and recharge ($200-600), emergency/after-hours service premiums ($100-300), modifications needed for replacement coil fit, and your time without AC waiting for parts and scheduling. Total out-of-pocket even WITH warranty coverage: $850-$2,400. And during peak summer season, you could wait 1-3 weeks for parts and scheduling while living in an uncomfortable—or even dangerous—environment. CoilShield prevents these failures from happening in the first place.",
  },

  // Technical Questions (5 Q&As)
  {
    category: "Technical Questions",
    question: "What voltage and current does CoilShield use?",
    answer:
      "Sacrificial anode systems operate on electrochemical principles and require no external power. ICCP systems use standard 120V or 240V AC power and generate a low-voltage DC current (typically 1-5 volts, milliamps) that flows through the coil. The current is precisely controlled and poses no safety risk.",
  },
  {
    category: "Technical Questions",
    question: "How does CoilShield work with different coil materials?",
    answer:
      "CoilShield works with all common coil materials including aluminum, copper, and mixed-metal coils. The protection system adapts to the specific electrochemical properties of your coil material, providing appropriate current levels for optimal protection. The system is designed to work with standard HVAC coil configurations.",
  },
  {
    category: "Technical Questions",
    question: "What water chemistry conditions does CoilShield handle?",
    answer:
      "CoilShield is effective across a wide range of water chemistry conditions, including high chloride content (coastal areas), high mineral content, and aggressive water chemistries. The system is self-regulating and adjusts to water conditions. In extremely aggressive environments, ICCP systems provide more precise control.",
  },
  {
    category: "Technical Questions",
    question: "Can CoilShield be used with water treatment systems?",
    answer:
      "Yes. CoilShield is compatible with water treatment systems and can work in conjunction with chemical treatment programs. In fact, combining CoilShield with proper water treatment provides comprehensive protection. The systems complement each other—water treatment addresses scale and biological growth, while CoilShield prevents corrosion.",
  },
  {
    category: "Technical Questions",
    question: "What are the electrical requirements for ICCP systems?",
    answer:
      "ICCP systems require standard 120V AC power (or 240V for some models) and should be installed by a qualified electrician. The system includes proper grounding and safety features. Power consumption is minimal—typically less than 10 watts—so operating costs are negligible.",
  },

  // Troubleshooting (4 Q&As)
  {
    category: "Troubleshooting",
    question: "What should I do if CoilShield isn't working?",
    answer:
      "If you suspect CoilShield isn't working properly, first check the system indicators (for ICCP) or visually inspect the anode (for sacrificial systems). Ensure electrical connections are secure (ICCP) and that the system is properly installed. Contact CoilShield support for troubleshooting assistance—we can help diagnose issues and recommend solutions.",
  },
  {
    category: "Troubleshooting",
    question: "My coil still failed—what went wrong?",
    answer:
      "While CoilShield significantly reduces the risk of corrosion-related failures, coil failures can occur due to other causes (mechanical damage, refrigerant leaks, etc.). If a protected coil fails, contact us immediately. We'll investigate the cause and work with you to determine if it's related to the protection system or another factor.",
  },
  {
    category: "Troubleshooting",
    question: "The ICCP indicator light is off—is there a problem?",
    answer:
      "If the ICCP indicator light is off, check the power connection and circuit breaker. The system may have lost power or tripped a breaker. If power is connected and the light remains off, contact CoilShield support for assistance. The system includes diagnostic features to help identify issues.",
  },
  {
    category: "Troubleshooting",
    question: "How do I know if my sacrificial anode needs replacement?",
    answer:
      "Sacrificial anodes typically need replacement every 5-10 years, depending on water chemistry and usage. Visual inspection during routine HVAC maintenance will show anode condition—significant consumption indicates replacement is needed. If you're unsure, contact CoilShield support or your HVAC technician for evaluation.",
  },

  // Safety & Compatibility (4 Q&As)
  {
    category: "Safety & Compatibility",
    question: "Is CoilShield safe for my HVAC system?",
    answer:
      "Yes. CoilShield is completely safe for your HVAC system. The protection current is very low (milliamps) and poses no risk to equipment or occupants. The system is designed to work with standard HVAC systems without affecting performance, efficiency, or safety. Thousands of installations worldwide demonstrate the system's safety and reliability.",
  },
  {
    category: "Safety & Compatibility",
    question: "Will CoilShield void my HVAC warranty?",
    answer:
      "CoilShield is designed to be non-invasive and shouldn't affect your HVAC manufacturer's warranty. The system doesn't modify your HVAC equipment or require refrigerant handling. However, warranty terms vary by manufacturer, so we recommend checking with your HVAC manufacturer if you have concerns.",
  },
  {
    category: "Safety & Compatibility",
    question: "Is CoilShield safe around water and moisture?",
    answer:
      "Yes. CoilShield is specifically designed to operate in wet environments—that's when corrosion occurs and when protection is needed. The system's electrical components (for ICCP) are properly sealed and rated for the operating environment. All installations follow electrical safety codes and best practices.",
  },
  {
    category: "Safety & Compatibility",
    question: "Can CoilShield be used with heat pumps?",
    answer:
      "Yes. CoilShield works with all types of HVAC systems including heat pumps, air conditioners, and furnaces with AC coils. The protection system adapts to the specific configuration of your system. Installation requirements are similar across system types.",
  },

  // Getting Help (4 Q&As)
  {
    category: "Getting Help",
    question: "How do I contact CoilShield support?",
    answer:
      "You can contact CoilShield support through our website contact form, by email, or by phone. Our support team is available to answer questions, provide technical assistance, help with installation, and troubleshoot issues. We're committed to ensuring your CoilShield system provides optimal protection.",
  },
  {
    category: "Getting Help",
    question: "Do you provide installation services?",
    answer:
      "CoilShield can be installed by qualified HVAC technicians. We provide detailed installation guides and can help you find qualified installers in your area. For complex installations or commercial applications, we recommend working with our certified installation partners who have specific training on CoilShield systems.",
  },
  {
    category: "Getting Help",
    question: "Where can I find installation guides and documentation?",
    answer:
      "Installation guides, technical documentation, and support resources are available on our website. Each CoilShield system includes printed documentation, and digital copies are available for download. Our support team can also provide additional guidance and answer specific questions about your installation.",
  },
  {
    category: "Getting Help",
    question: "What if I need help choosing the right system?",
    answer:
      "Our team is here to help you choose the right CoilShield system for your specific application. Contact us with details about your property, HVAC system, and environment, and we'll recommend the best protection solution. We can also provide quotes, answer technical questions, and connect you with qualified installers.",
  },
];
