const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const Article = require('./models/Article');

const sampleArticles = [
  {
    title: 'Understanding Ethiopian Federalism: A Systems Analysis',
    slug: 'understanding-ethiopian-federalism',
    abstract: 'This article examines the structural foundations of Ethiopian federalism, analyzing how ethnic-based federalism shapes political outcomes and state capacity in Ethiopia.',
    systemDefinition: 'Ethiopian federalism is a unique system built on ethnic representation, where states are organized along ethnic lines with significant cultural and administrative autonomy. The 1995 Constitution established a federal structure composed of nine regional states and two city administrations, each with defined boundaries and constitutional powers.',
    structuralAnalysis: 'The structural analysis reveals that Ethiopian federalism creates both opportunities for representation and challenges for national cohesion. The House of Federation represents ethnic interests, while the House of Peoples\' Representatives handles national legislation. This dual structure attempts to balance ethnic autonomy with national unity, though tensions persist between regional and federal authority.',
    historicalContext: 'Ethiopian federalism emerged from the 1995 constitution following the fall of the Derg regime in 1991. The system was designed to address ethnic tensions that contributed to the collapse of the previous centralized state. The EPRDF-led transitional government viewed ethnic federalism as a mechanism to prevent domination by any single ethnic group.',
    evidenceData: 'Data from the Ethiopian Central Statistical Agency and academic research indicate significant variation in regional economic performance and governance capacity. Studies from Addis Ababa University\'s political science department provide insights into how federal structures operate at regional levels.',
    conclusion: 'Understanding Ethiopian federalism requires looking beyond surface-level ethnic politics to the underlying institutional structures that shape political outcomes and state capacity. The system\'s success depends on balancing autonomy with coordination.',
    references: [
      'Bahru Zewde, "A History of Modern Ethiopia" (James Currey, 2001)',
      'Jonah D. Levine, "Ethiopia\'s Federalist Journey: Understanding the 1995 Constitution" (African Studies Review, 2017)',
      'World Bank Development Report 2022: Climate Change and Development',
      'Federal Democratic Republic of Ethiopia, "The Constitution of the Federal Democratic Republic of Ethiopia" (1995)',
    ],
    category: 'Social Structures',
    featured: true,
    publishedAt: new Date('2024-01-15'),
    readTime: 15,
  },
  {
    title: 'State Capacity in the Horn of Africa: Comparative Analysis',
    slug: 'state-capacity-horn-africa',
    abstract: 'A comparative analysis of state capacity across the Horn of Africa region, examining institutional development, governance structures, and their impact on political stability.',
    systemDefinition: 'State capacity refers to the ability of state institutions to effectively implement policies, collect revenues, and maintain order across territorial boundaries. In the Horn of Africa, state capacity varies dramatically between countries that share historical, cultural, and economic connections.',
    structuralAnalysis: 'The analysis compares Ethiopia, Somalia, Eritrea, and Djibouti across multiple dimensions of state capacity including bureaucratic quality, revenue mobilization, and service delivery. Ethiopia maintains the most developed state apparatus, though capacity remains uneven across regions. Somalia\'s federal structure struggles with territorial control, while Eritrea\'s military-centered state prioritizes security over service delivery.',
    historicalContext: 'The colonial and post-colonial history of the Horn has significantly shaped current state capacity trajectories. Ethiopia\'s early independence and historical statehood provided foundations for institutional development, while British and Italian colonial legacies created different starting points for Somalia and Eritrea.',
    evidenceData: 'Data from Mo Ibrahim Foundation\'s Ibrahim Index of African Governance, World Bank Governance Indicators, and regional studies provide comparative metrics on state capacity dimensions across the region.',
    conclusion: 'State capacity in the Horn of Africa remains uneven, with significant implications for regional stability and development outcomes. Building state capacity requires long-term institutional development rather than short-term interventions.',
    references: [
      'Mo Ibrahim Foundation, "Ibrahim Index of African Governance" (2023)',
      'World Bank, "World Governance Indicators" (2023)',
      'Axel Hadenius, "Democracy and Development" (Cambridge University Press, 1992)',
      'Jeffrey Herbst, "States and Power in Africa" (Princeton University Press, 2000)',
    ],
    category: 'Theory & Frameworks',
    featured: true,
    publishedAt: new Date('2024-02-20'),
    readTime: 20,
  },
  {
    title: 'Historical Patterns of Power in Ethiopia: From Axum to the Modern State',
    slug: 'historical-patterns-power-ethiopia',
    abstract: 'An analysis of long-term historical patterns that have shaped contemporary Ethiopian political structures, examining continuity and change from ancient civilizations to modern institutions.',
    systemDefinition: 'Historical institutionalism provides the framework for understanding how past political decisions and structures continue to influence present-day governance in Ethiopia. This approach examines critical junctures and path dependencies that have shaped Ethiopian political development.',
    structuralAnalysis: 'The analysis identifies key historical junctures including the Axumite Empire (100-940 CE), the Solomonic dynasty\'s establishment (1270), the Zemene Mesafint era of noble conflicts (1769-1855), and the modern federal state (1995) as critical moments of institutional development and change.',
    historicalContext: 'Ethiopia\'s political development shows remarkable continuity in certain patterns while experiencing dramatic ruptures at other moments. The concept of divine kingship, the role of the Orthodox Church, and the importance of territorial control have persisted across regimes.',
    evidenceData: 'Primary sources from Ethiopian chronicles, archaeological evidence from Axum and other historical sites, and secondary historical scholarship provide the evidentiary foundation for this analysis.',
    conclusion: 'Understanding Ethiopia\'s current political landscape requires historical depth that reveals path dependencies and institutional legacies. Current political structures cannot be fully understood without reference to their historical antecedents.',
    references: [
      'Sergew Hable Selassie, "Ancient and Medieval Ethiopian History" (Haile Selassie I University, 1972)',
      'Bahru Zewde, "A History of Modern Ethiopia" (James Currey, 2001)',
      'Donald Crummey, "Land and Society in the Christian Kingdom of Ethiopia" (Cambridge University Press, 2000)',
      'Harold G. Marcus, "A History of Ethiopia" (University of California Press, 1994)',
    ],
    category: 'Historical Structures',
    featured: true,
    publishedAt: new Date('2024-03-10'),
    readTime: 25,
  },
  {
    title: 'Institutional Analysis of the Ethiopian Ministry of Peace',
    slug: 'institutional-analysis-ministry-of-peace',
    abstract: 'A deep dive into the institutional design and operational capacity of Ethiopia\'s Ministry of Peace, examining its role in coordinating national security and conflict management.',
    systemDefinition: 'The Ministry of Peace represents a key institutional innovation in Ethiopia\'s security architecture, designed to coordinate peacebuilding and conflict prevention efforts across government agencies and with international partners.',
    structuralAnalysis: 'The structural analysis examines the Ministry\'s mandate, organizational structure, relationships with other security institutions, and operational effectiveness. The Ministry coordinates with regional peace bureaus, manages community policing initiatives, and oversees diaspora engagement on peace issues.',
    historicalContext: 'The Ministry was established in 2018 as part of broader security sector reforms following Prime Minister Abiy\'s assumption of office. Its creation reflected a shift from reactive security measures to proactive peacebuilding approaches.',
    evidenceData: 'Government documents including Proclamation No. 1097/2018, interviews with security sector experts, and independent assessments from the Institute for Security Studies provide evidence for this analysis.',
    conclusion: 'The effectiveness of the Ministry of Peace depends on broader institutional development and inter-agency coordination. Its success will shape Ethiopia\'s approach to conflict prevention and peacebuilding.',
    references: [
      'Federal Democratic Republic of Ethiopia, "Proclamation No. 1097/2018" (Federal Negarit Gazeta, 2018)',
      'Institute for Security Studies, "Ethiopia\'s Security Sector Reform" (ISS Paper, 2020)',
      'ACLED, "Conflict Assessment in Ethiopia" (Armed Conflict Location and Event Data Project, 2023)',
    ],
    category: 'Deep Reports',
    featured: false,
    publishedAt: new Date('2024-04-05'),
    readTime: 18,
  },
  {
    title: 'The Role of Civil Society in Ethiopian Democratic Transition',
    slug: 'civil-society-ethiopian-democratic-transition',
    abstract: 'Examining the evolving role of civil society organizations in Ethiopia\'s democratic transition, analyzing their capacity, constraints, and impact on political reform.',
    systemDefinition: 'Civil society in Ethiopia encompasses a diverse range of organizations including NGOs, community associations, professional groups, and informal networks that operate between the state and individuals. The sector has undergone significant transformation in recent years.',
    structuralAnalysis: 'The structural analysis examines the legal framework governing civil society under the 2009 Charities and Societies Proclamation, funding mechanisms and their constraints, relationships with government, and operational capacity for advocacy and service delivery.',
    historicalContext: 'Civil society space in Ethiopia has undergone significant changes from restrictive laws under previous governments to recent reforms expanding freedoms. The 2018 reforms included releasing civil society restrictions and allowing greater operational space.',
    evidenceData: 'Data from the International Center for Not-for-Profit Law Civic Freedom Monitor, World Movement for Democracy, and academic research on African civil society provide evidence for this analysis.',
    conclusion: 'The development of civil society remains crucial for Ethiopia\'s democratic transition but faces ongoing challenges including capacity constraints, funding limitations, and the need for constructive engagement with government.',
    references: [
      'ICNL, "Civic Freedom Monitor: Ethiopia" (International Center for Not-for-Profit Law, 2023)',
      'World Movement for Democracy, "Civil Society and Democratic Transitions" (2009)',
      'John Makgoba, "African Democracy and Society" (Human Sciences Research Council, 2018)',
    ],
    category: 'Social Structures',
    featured: false,
    publishedAt: new Date('2024-05-12'),
    readTime: 16,
  },
  {
    title: 'Economic Development and Political Stability: The Ethiopian Paradox',
    slug: 'economic-development-political-stability',
    abstract: 'Exploring the complex relationship between economic development trajectories and political stability in Ethiopia, examining why high growth has not translated into stable politics.',
    systemDefinition: 'The analysis applies modernization theory and institutional economics frameworks to understand why Ethiopia\'s impressive economic growth has been accompanied by political instability, challenging the conventional expectation that development produces stability.',
    structuralAnalysis: 'The structural analysis examines economic sectors, investment patterns, employment generation, and their relationship to political outcomes. Ethiopia\'s growth model relied heavily on state-led investment and aid flows, creating vulnerabilities.',
    historicalContext: 'Ethiopia\'s growth trajectory since 2000 has been remarkable, averaging 10% annual GDP growth. However, this growth was disrupted by internal conflict, global economic shocks, and the COVID-19 pandemic, revealing underlying structural vulnerabilities.',
    evidenceData: 'World Bank data, National Bank of Ethiopia reports, and academic research on development economics and political stability provide the empirical foundation for this analysis.',
    conclusion: 'Economic development alone is insufficient for political stability without accompanying institutional and governance reforms. The Ethiopian case demonstrates the complex interplay between economic and political factors.',
    references: [
      'World Bank, "Ethiopia Economic Update" (2023)',
      'National Bank of Ethiopia, "Annual Report" (2022)',
      'Daron Acemoglu and James Robinson, "Why Nations Fail" (Crown Business, 2012)',
      'Samuel Huntington, "Political Order in Changing Societies" (Yale University Press, 1968)',
    ],
    category: 'Theory & Frameworks',
    featured: false,
    publishedAt: new Date('2024-06-20'),
    readTime: 22,
  },
];

async function seedDatabase() {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/earntheyellow';
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB');

    // Clear existing articles
    await Article.deleteMany({});
    console.log('Cleared existing articles');

    // Insert sample articles
    await Article.insertMany(sampleArticles);
    console.log(`Inserted ${sampleArticles.length} sample articles`);

    console.log('Database seeding completed');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
