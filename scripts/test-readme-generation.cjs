const fs = require('fs');
const path = require('path');

// Sample ProjectPlan data for testing
const sampleProjectPlan = {
  boardName: "Task Manager Pro",
  applicationDescription: "A comprehensive task management application that helps teams collaborate effectively with real-time updates, AI-powered prioritization, and advanced analytics.",
  keyFeatures: [
    "Real-time collaborative task boards",
    "AI-powered task prioritization",
    "Advanced analytics and reporting",
    "Custom workflows and automation",
    "Integration with popular tools"
  ],
  architecture: "The application follows a clean architecture pattern with React components for the UI, Convex for real-time backend operations, and Module Federation for scalable micro-frontend deployment. The system is designed for high availability and seamless collaboration.",
  techStack: ["React", "TypeScript", "Vite", "Convex", "Tailwind CSS"],
  projectType: "productivity",
  teamSize: "5-10",
  timeline: "3 months",
  implementationApproach: "Agile development with 2-week sprints",
  developmentPhases: [
    {
      phase: "Foundation",
      description: "Set up core infrastructure and basic task management",
      deliverables: ["Basic CRUD operations", "User authentication", "Database schema"]
    },
    {
      phase: "Collaboration",
      description: "Add real-time features and team collaboration",
      deliverables: ["Real-time updates", "User presence", "Comments and mentions"]
    }
  ],
  technicalConsiderations: [
    "Ensure scalability for 10,000+ concurrent users",
    "Implement proper data encryption",
    "Optimize for mobile devices"
  ],
  suggestedTasks: [
    { title: "Set up authentication", description: "Implement user login and registration", priority: "critical" },
    { title: "Create task board UI", description: "Build the main kanban board interface", priority: "high" },
    { title: "Add drag and drop", description: "Enable task reordering", priority: "medium" },
    { title: "Dark mode support", description: "Add theme switching", priority: "low" },
    { title: "Export to PDF", description: "Generate reports", priority: "low" }
  ]
};

// Load and populate the README template
function testReadmeGeneration() {
  try {
    // Load template
    const templatePath = path.join(__dirname, '..', 'src', 'templates', 'README.md.template');
    const template = fs.readFileSync(templatePath, 'utf-8');
    
    // Populate template (mimicking the populateReadmeTemplate method)
    const projectNameKebab = sampleProjectPlan.boardName.toLowerCase().replace(/\s+/g, '-');
    
    const keyFeaturesList = sampleProjectPlan.keyFeatures.map(feature => `- ✨ ${feature}`).join('\n');
    
    const techStackDetailed = `- **Frontend**: React 19 with TypeScript 5.0
- **Build Tool**: Vite 5.4
- **Backend**: Convex (real-time, reactive database)
- **Styling**: Tailwind CSS 3.0
- **Module Federation**: Webpack for micro-frontend architecture
- **Testing**: Vitest for unit tests, React Testing Library
- **Code Quality**: ESLint, Prettier, TypeScript strict mode`;

    const roadmapItems = sampleProjectPlan.suggestedTasks
      .filter(task => task.priority === 'low' || task.priority === 'medium')
      .slice(0, 5)
      .map(task => `- [ ] ${task.title}`)
      .join('\n');

    const repositoryUrl = `https://github.com/yourusername/${projectNameKebab}`;
    const supportEmail = 'support@example.com';
    const discordLink = '[Join Discord](#)';
    const docsLink = '[Documentation](#)';

    const replacements = {
      '{{PROJECT_NAME}}': sampleProjectPlan.boardName,
      '{{PROJECT_NAME_KEBAB}}': projectNameKebab,
      '{{PROJECT_DESCRIPTION}}': sampleProjectPlan.applicationDescription,
      '{{KEY_FEATURES}}': keyFeaturesList,
      '{{ARCHITECTURE}}': sampleProjectPlan.architecture,
      '{{TECH_STACK_DETAILED}}': techStackDetailed,
      '{{REPOSITORY_URL}}': repositoryUrl,
      '{{ROADMAP_ITEMS}}': roadmapItems,
      '{{SUPPORT_EMAIL}}': supportEmail,
      '{{DISCORD_LINK}}': discordLink,
      '{{DOCS_LINK}}': docsLink
    };

    let populatedContent = template;
    for (const [placeholder, value] of Object.entries(replacements)) {
      const regex = new RegExp(placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      populatedContent = populatedContent.replace(regex, value);
    }

    // Check for any remaining placeholders
    const remainingPlaceholders = populatedContent.match(/\{\{[^}]+\}\}/g);
    if (remainingPlaceholders) {
      console.error('❌ Found unpopulated placeholders:', remainingPlaceholders);
      return false;
    }

    // Write the generated README for review
    const outputPath = path.join(__dirname, 'test-output-README.md');
    fs.writeFileSync(outputPath, populatedContent);
    
    console.log('✅ README generation successful!');
    console.log(`📄 Generated README saved to: ${outputPath}`);
    console.log('\n📊 Statistics:');
    console.log(`  - Template size: ${template.length} characters`);
    console.log(`  - Generated size: ${populatedContent.length} characters`);
    console.log(`  - Features listed: ${sampleProjectPlan.keyFeatures.length}`);
    console.log(`  - Roadmap items: ${roadmapItems.split('\n').length}`);
    
    return true;
  } catch (error) {
    console.error('❌ Error testing README generation:', error.message);
    return false;
  }
}

// Run the test
const success = testReadmeGeneration();
process.exit(success ? 0 : 1);