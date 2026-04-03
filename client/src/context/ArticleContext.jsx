import { createContext, useContext, useState, useEffect } from 'react';
import { getArticles, getCategories, getFeaturedArticles } from '../utils/api';

const ArticleContext = createContext();

export const useArticles = () => {
  const context = useContext(ArticleContext);
  if (!context) {
    throw new Error('useArticles must be used within ArticleProvider');
  }
  return context;
};

export const ArticleProvider = ({ children }) => {
  const [articles, setArticles] = useState([]);
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchArticles = async (params = {}) => {
    try {
      setLoading(true);
      const data = await getArticles(params);
      setArticles(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      // Use sample data as fallback
      setArticles(sampleArticles);
    } finally {
      setLoading(false);
    }
  };

  const fetchFeaturedArticles = async () => {
    try {
      const data = await getFeaturedArticles();
      setFeaturedArticles(data);
    } catch (err) {
      setFeaturedArticles(sampleArticles.filter(a => a.featured));
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (err) {
      setCategories([
        { _id: 'Social Structures', count: 3 },
        { _id: 'Historical Structures', count: 2 },
        { _id: 'Theory & Frameworks', count: 2 },
        { _id: 'Deep Reports', count: 2 },
      ]);
    }
  };

  useEffect(() => {
    fetchArticles();
    fetchFeaturedArticles();
    fetchCategories();
  }, []);

  return (
    <ArticleContext.Provider
      value={{
        articles,
        featuredArticles,
        categories,
        loading,
        error,
        fetchArticles,
      }}
    >
      {children}
    </ArticleContext.Provider>
  );
};

// Sample articles for demo
export const sampleArticles = [
  {
    _id: '1',
    title: 'Understanding Ethiopian Federalism: A Systems Analysis',
    slug: 'understanding-ethiopian-federalism',
    abstract: 'This article examines the structural foundations of Ethiopian federalism, analyzing how ethnic-based federalism shapes political outcomes and state capacity in Ethiopia.',
    systemDefinition: 'Ethiopian federalism is a unique system built on ethnic representation, where states are organized along ethnic lines with significant cultural and administrative autonomy.',
    structuralAnalysis: 'The structural analysis reveals that Ethiopian federalism creates both opportunities for representation and challenges for national cohesion. The House of Federation and the Council of State represent unique institutional designs.',
    historicalContext: 'Ethiopian federalism emerged from the 1995 constitution following the fall of the Derg regime. The system was designed to address ethnic tensions while maintaining territorial integrity.',
    evidenceData: 'Data from the Ethiopian Central Statistical Agency and academic research from Addis Ababa University provide insights into how federal structures operate at regional levels.',
    conclusion: 'Understanding Ethiopian federalism requires looking beyond surface-level ethnic politics to the underlying institutional structures that shape political outcomes and state capacity.',
    references: [
      'Bahru Zewde, "A History of Modern Ethiopia"',
      'Jonah D. Levine, "Ethiopia\'s Federalist Journey"',
      'World Bank Development Report 2022',
    ],
    category: 'Social Structures',
    featured: true,
    publishedAt: '2024-01-15',
    readTime: 15,
  },
  {
    _id: '2',
    title: 'State Capacity in the Horn of Africa: Comparative Analysis',
    slug: 'state-capacity-horn-africa',
    abstract: 'A comparative analysis of state capacity across the Horn of Africa region, examining institutional development, governance structures, and their impact on political stability.',
    systemDefinition: 'State capacity refers to the ability of state institutions to effectively implement policies, collect revenues, and maintain order across territorial boundaries.',
    structuralAnalysis: 'The analysis compares Ethiopia, Somalia, Eritrea, and Djibouti across multiple dimensions of state capacity including bureaucratic quality, revenue mobilization, and service delivery.',
    historicalContext: 'The colonial and post-colonial history of the Horn has significantly shaped current state capacity trajectories, with Ethiopia maintaining stronger institutions due to early independence.',
    evidenceData: 'Data from Mo Ibrahim Foundation, World Governance Indicators, and regional studies provide comparative metrics.',
    conclusion: 'State capacity in the Horn of Africa remains uneven, with significant implications for regional stability and development outcomes.',
    references: [
      'Mo Ibrahim Foundation Index 2023',
      'World Bank Governance Indicators',
      'Axel Hadenius, "Democracy and Development"',
    ],
    category: 'Theory & Frameworks',
    featured: true,
    publishedAt: '2024-02-20',
    readTime: 20,
  },
  {
    _id: '3',
    title: 'Historical Patterns of Power in Ethiopia: From Axum to the Modern State',
    slug: 'historical-patterns-power-ethiopia',
    abstract: 'An analysis of long-term historical patterns that have shaped contemporary Ethiopian political structures, examining continuity and change from ancient civilizations to modern institutions.',
    systemDefinition: 'Historical institutionalism provides the framework for understanding how past political decisions and structures continue to influence present-day governance in Ethiopia.',
    structuralAnalysis: 'The analysis identifies key historical junctures including the Axumite Empire, Solomonic dynasty, Zemene Mesafint, and the modern federal state as critical moments of institutional development.',
    historicalContext: 'Ethiopia\'s political development shows remarkable continuity in certain patterns while experiencing dramatic ruptures at other moments.',
    evidenceData: 'Primary sources from Ethiopian chronicles, archaeological evidence, and secondary historical scholarship inform this analysis.',
    conclusion: 'Understanding Ethiopia\'s current political landscape requires historical depth that reveals path dependencies and institutional legacies.',
    references: [
      'Sergew Hable Selassie, "Ancient and Medieval Ethiopian History"',
      'Bahru Zewde, "A History of Modern Ethiopia"',
      'Donald Crummey, "Land and Society in the Christian Kingdom of Ethiopia"',
    ],
    category: 'Historical Structures',
    featured: true,
    publishedAt: '2024-03-10',
    readTime: 25,
  },
  {
    _id: '4',
    title: 'Institutional Analysis of the Ethiopian Ministry of Peace',
    slug: 'institutional-analysis-ministry-of-peace',
    abstract: 'A deep dive into the institutional design and operational capacity of Ethiopia\'s Ministry of Peace, examining its role in coordinating national security and conflict management.',
    systemDefinition: 'The Ministry of Peace represents a key institutional innovation in Ethiopia\'s security architecture, designed to coordinate peacebuilding and conflict prevention efforts.',
    structuralAnalysis: 'The structural analysis examines the Ministry\'s mandate, organizational structure, relationships with other security institutions, and operational effectiveness.',
    historicalContext: 'The Ministry was established in 2018 as part of broader security sector reforms following Prime Minister Abiy\'s assumption of office.',
    evidenceData: 'Government documents, interviews with security sector experts, and independent assessments provide evidence for this analysis.',
    conclusion: 'The effectiveness of the Ministry of Peace depends on broader institutional development and inter-agency coordination.',
    references: [
      'Federal Democratic Republic of Ethiopia, "Proclamation No. 1097/2018"',
      'ISS Ethiopia Analysis',
      'ACLED Conflict Assessment',
    ],
    category: 'Deep Reports',
    featured: false,
    publishedAt: '2024-04-05',
    readTime: 18,
  },
  {
    _id: '5',
    title: 'The Role of Civil Society in Ethiopian Democratic Transition',
    slug: 'civil-society-ethiopian-democratic-transition',
    abstract: 'Examining the evolving role of civil society organizations in Ethiopia\'s democratic transition, analyzing their capacity, constraints, and impact on political reform.',
    systemDefinition: 'Civil society in Ethiopia encompasses a diverse range of organizations including NGOs, community associations, professional groups, and informal networks that operate between the state and individuals.',
    structuralAnalysis: 'The structural analysis examines the legal framework governing civil society, funding mechanisms, relationships with government, and operational capacity.',
    historicalContext: 'Civil society space in Ethiopia has undergone significant changes from restrictive laws under previous governments to recent reforms expanding freedoms.',
    evidenceData: 'Data from the Civic Freedom Monitor, Ethiopian Civil Society Organizations, and academic research.',
    conclusion: 'The development of civil society remains crucial for Ethiopia\'s democratic transition but faces ongoing challenges.',
    references: [
      'ICNL Civic Freedom Monitor',
      'World Movement for Democracy',
      'African Democracy Encyclopaedia',
    ],
    category: 'Social Structures',
    featured: false,
    publishedAt: '2024-05-12',
    readTime: 16,
  },
  {
    _id: '6',
    title: 'Economic Development and Political Stability: The Ethiopian Paradox',
    slug: 'economic-development-political-stability',
    abstract: 'Exploring the complex relationship between economic development trajectories and political stability in Ethiopia, examining why high growth has not translated into stable politics.',
    systemDefinition: 'The analysis applies modernization theory and institutional economics frameworks to understand the Ethiopia case.',
    structuralAnalysis: 'The structural analysis examines economic sectors, investment patterns, employment, and their relationship to political outcomes.',
    historicalContext: 'Ethiopia\'s growth trajectory since 2000 has been remarkable but has faced recent challenges including conflict and global economic factors.',
    evidenceData: 'World Bank data, National Bank of Ethiopia reports, and academic research on development.',
    conclusion: 'Economic development alone is insufficient for political stability without accompanying institutional and governance reforms.',
    references: [
      'World Bank Ethiopia Economic Update',
      'National Bank of Ethiopia Annual Report',
      'Daron Acemoglu, "Why Nations Fail"',
    ],
    category: 'Theory & Frameworks',
    featured: false,
    publishedAt: '2024-06-20',
    readTime: 22,
  },
];
