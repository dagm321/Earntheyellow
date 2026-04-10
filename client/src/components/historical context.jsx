import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useRef } from 'react';

// ====================== HERO (100% UNTOUCHED) ======================
const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-0">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/95 via-dark-900/80 to-dark-900/95" />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-yellow-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 bg-yellow-primary/10 border border-yellow-primary/20 rounded-full mb-8">
            <span className="w-2 h-2 bg-yellow-primary rounded-full mr-2 animate-pulse" />
            <span className="text-yellow-primary text-sm font-medium tracking-wide">Independent Analysis Platform</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-bold mb-6 leading-tight text-white tracking-tighter"
        >
          EARN THE <span className="text-yellow-primary">YELLOW</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Analyzing political systems through institutions, state capacity, and historical patterns. 
          <span className="block mt-2 text-yellow-primary font-medium italic">
            "Peace and stability are earned, not given."
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/articles"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-yellow-primary text-dark-900 font-bold shadow-lg shadow-yellow-primary/20 hover:scale-105 transition-transform active:scale-95"
          >
            Read Insights
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/20 text-white hover:bg-white/10 transition-all"
          >
            About Us
          </Link>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 flex items-center justify-center space-x-6 md:space-x-12 text-gray-400"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">50+</div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-yellow-primary/70">Articles</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">4</div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-yellow-primary/70">Categories</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">100%</div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-yellow-primary/70">Independent</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-yellow-primary/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 bg-yellow-primary rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

// ====================== FULL ETHIOPIAN HISTORY TIMELINE (Omna Tigray Style + All Text Visible) ======================
const HistoryTimeline = () => {
  const scrollRef = useRef(null);

  const historyEvents = [
    { date: "10,000 BC", title: "Early populations transition to sedentary lifestyles", desc: "in the Ethiopian Highlands. They utilized microlithic stone tools and started exploring the diverse flora of the plateau for consistent and reliable food sources." },
    { date: "9000 BC", title: "Early rock art appears in Laga Oda and Sourre caves", desc: "These paintings depict wild animals and human figures, providing insight into the spiritual and social lives of ancient Ethiopian inhabitants." },
    { date: "8000 BC", title: "Intensive gathering of wild grasses begins", desc: "leading toward the eventual domestication of Enset, also known as the 'false banana.' This plant became a staple carbohydrate source, allowing for higher population densities in the southern highland regions." },
    { date: "7000 BC", title: "Transition toward semi-nomadic pastoralism", desc: "as people in the Horn of Africa start keeping livestock. This shift allowed communities to exploit the vast grasslands and created a foundation for the complex social structures that followed." },
    { date: "6000 BC", title: "Early evidence of pottery production emerges", desc: "in the northern regions of the Ethiopian plateau. These ceramic remains indicate that communities were becoming more permanent and needed durable vessels for storing surplus grains and water." },
    { date: "5000 BC", title: "Domestication of Teff and Niger seed begins", desc: "in the highlands, marking a significant milestone in African agriculture. These indigenous crops are perfectly suited to the unique highland climate and remain central to the Ethiopian diet today." },
    { date: "4000 BC", title: "Permanent agricultural settlements become widespread", desc: "across the northern highlands. These early farmers developed sophisticated methods for managing the landscape, including basic irrigation techniques." },
    { date: "3000 BC", title: "Trade interactions begin with Nile Valley civilizations", desc: "Gold, ebony, and incense from the highlands were highly valued in Egypt, establishing the region as a vital source of exotic and luxury goods." },
    { date: "2500 BC", title: "Ancient Egyptian records first mention the Land of Punt", desc: "a region located in present-day Ethiopia and Eritrea. Punt was celebrated as a land of gods and riches, providing the Egyptians with precious myrrh and frankincense." },
    { date: "2000 BC", title: "Introduction of humped cattle (Zebu)", desc: "to the Ethiopian plateau through trade and migration. This hardy breed was better adapted to the local environment than earlier cattle." },
    { date: "1500 BC", title: "Queen Hatshepsut of Egypt sends major trade expedition to Punt", desc: "This mission brought back incense trees and exotic animals, highlighting sophisticated maritime and diplomatic relations." },
    { date: "1200 BC", title: "Iron use begins to trickle into the northern highlands", desc: "via Red Sea trade routes. This technological advancement allowed for stronger agricultural tools and weapons." },
    { date: "1000 BC", title: "Proto-Aksumite cultures organize into complex chiefdoms", desc: "These societies were the direct predecessors of the Aksumite Empire, characterized by sophisticated architecture and early Ge'ez script." },
    { date: "980 BC", title: "Traditional reign of the Queen of Sheba (Makeda)", desc: "Her legendary journey to Jerusalem to meet King Solomon is a cornerstone of Ethiopian national identity and religious heritage." },
    { date: "950 BC", title: "Traditional birth of Menelik I", desc: "the son of King Solomon and Queen Makeda. According to the Kebra Nagast, he became the first emperor of the Solomonic Dynasty and brought the Ark of the Covenant to Ethiopia." },
    { date: "800 BC", title: "Rise of the Kingdom of D’mt", desc: "in northern Ethiopia and Eritrea. This early state maintained strong cultural and trade links with Southern Arabia." },
    { date: "700 BC", title: "Construction of the Great Temple at Yeha", desc: "which remains the oldest standing structure in Ethiopia. The temple reflects a high level of architectural skill." },
    { date: "600 BC", title: "Development of the Sabaean-influenced script", desc: "which served as a precursor to the modern Ge'ez alphabet. This writing system was used for royal inscriptions." },
    { date: "500 BC", title: "Kingdom of D’mt begins to decentralize", desc: "into smaller city-states and independent chiefdoms. The local culture continued to flourish." },
    { date: "400 BC", title: "Expansion of irrigation systems and terraced farming", desc: "becomes more prominent in the Tigray highlands. These techniques demonstrated advanced soil conservation and water management." },
    { date: "300 BC", title: "Early Aksumite urban centers begin to emerge", desc: "near the site of the future city of Aksum. This period saw growth of specialized crafts." },
    { date: "200 BC", title: "Introduction of the camel to lowland trade routes", desc: "significantly improves logistics and strengthens connections between Ethiopia and the Mediterranean and Indian Ocean worlds." },
    { date: "100 BC", title: "Aksum surpasses other regional centers", desc: "to become the dominant political and economic power at the crossroads of trade routes." },
    { date: "50 BC", title: "Aksum begins issuing its first unique pottery styles", desc: "distinct from earlier Southern Arabian influences. This reflects growing independence." },
    { date: "1", title: "Aksumite state transitions into a fully centralized empire", desc: "with sophisticated administrative hierarchy. It exerts control over the Red Sea coast." },
    { date: "40", title: "Periplus of the Erythraean Sea mentions Adulis and King Zoskales", desc: "one of the earliest external records confirming Aksum as a major trading power." },
    { date: "100", title: "Development of the first Ge'ez vocalization systems", desc: "adding vowels to the previously purely consonantal script." },
    { date: "150", title: "Aksum expands territory into Southern Arabian Peninsula (Himyar)", desc: "to control both sides of the Red Sea and protect maritime trade routes." },
    { date: "200", title: "Aksum begins minting its own gold, silver, and bronze currency", desc: "becoming the first sub-Saharan African state to do so." },
    { date: "210", title: "King Gadarat invades Yemen", desc: "to secure trade routes and establish Aksumite hegemony." },
    { date: "230", title: "King Azaba dominates the Red Sea coast", desc: "ensuring Aksumite merchants had undisputed access to northern ports." },
    { date: "270", title: "Persian philosopher Mani lists Aksum as one of the four greatest empires", desc: "alongside Rome, Persia, and China." },
    { date: "300", title: "Construction of the largest monolithic stelae in Aksum", desc: "These massive stones served as funerary markers for the elite." },
    { date: "320", title: "Birth of Frumentius", desc: "a Phoenician youth who would later become the first Bishop of Ethiopia." },
    { date: "330", title: "King Ezana ascends the throne of Aksum", desc: "marking the beginning of a golden age." },
    { date: "333", title: "King Ezana officially converts to Christianity", desc: "making Aksum one of the first nations in the world to adopt the faith." },
    { date: "340", title: "Aksumite forces under King Ezana destroy the Kingdom of Meroë", desc: "expanding influence deep into the middle Nile Valley." },
    { date: "350", title: "Introduction of the Ezana Stone", desc: "written in Greek, Sabaean, and Ge'ez, recording military victories and religious transition." },
    { date: "400", title: "Arrival of the Nine Saints from the Byzantine Empire", desc: "instrumental in spreading Christianity and translating the Bible into Ge'ez." },
    { date: "450", title: "Many famous Aksumite monasteries established", desc: "such as Debre Damo, helping preserve Ethiopian culture and Orthodox faith." },
    { date: "480", title: "King Ebana expands the empire's reach", desc: "securing trade routes for ivory and gold with continued high-quality coinage." },
    { date: "500", title: "Aksum reaches its greatest territorial extent", desc: "controlling parts of Sudan, Djibouti, Eritrea, Yemen, and Saudi Arabia." },
    { date: "517", title: "King Kaleb launches massive military campaign into Yemen", desc: "to protect the Christian population of Najran." },
    { date: "525", title: "Aksumite forces take the city of Zafar", desc: "installing a pro-Aksumite Christian viceroy in Southern Arabia." },
    { date: "540", title: "Saint Yared creates the Zema liturgical chant system", desc: "His musical innovations remain the standard for Ethiopian Orthodox Church services today." },
    { date: "570", title: "The Year of the Elephant occurs", desc: "marking the decline of Aksumite influence in Arabia." },
    { date: "600", title: "Decline of Aksumite maritime power begins", desc: "due to the rise of the Sassanid Persians and changing trade routes." },
    { date: "615", title: "The First Hijra takes place", desc: "Aksumite King Armah grants asylum to early followers of Prophet Muhammad." },
    { date: "630", title: "Aksum loses control of vital Red Sea trade routes", desc: "as the Islamic caliphates rise, leading to economic isolation." },
    { date: "700", title: "Port city of Adulis is destroyed or abandoned", desc: "further isolating the Ethiopian highlands and beginning a dark age of records." },
    { date: "750", title: "Aksumite coinage ceases to be minted", desc: "reflecting the collapse of the international cash economy." },
    { date: "800", title: "Political center begins to move south", desc: "from Aksum toward Amhara and Lasta for more fertile and defensible land." },
    { date: "850", title: "Major revival of Ge'ez literature in mountain monasteries", desc: "preserving the empire's history, laws, and religious traditions." },
    { date: "900", title: "Queen Gudit leads devastating uprising", desc: "She burned churches and destroyed monuments in Aksum, marking the end of Aksumite glory." },
    { date: "950", title: "The Aksumite Empire effectively collapses", desc: "after centuries of decline. Solomonic dynasty members flee south." },
    { date: "1137", title: "The Zagwe Dynasty takes control", desc: "with capital at Roha. Rulers were of Agaw heritage but committed to Orthodox faith." },
    { date: "1150", title: "King Imrahane Kristos commissions stone church in a cave", desc: "transitioning between Aksumite techniques and later rock-hewn churches." },
    { date: "1185", title: "King Lalibela ascends the throne", desc: "beginning a reign that would redefine Ethiopian architecture as a New Jerusalem." },
    { date: "1200", title: "Work begins on the eleven monolithic rock-hewn churches of Lalibela", desc: "carved directly out of solid volcanic rock and now a UNESCO World Heritage site." },
    { date: "1210", title: "Completion of the major churches at Roha (renamed Lalibela)", desc: "connected by tunnels and trenches, serving as the spiritual heart of the Zagwe Empire." },
    { date: "1220", title: "King Na'aku La'ab succeeds Lalibela", desc: "continuing the dynasty's tradition of piety and church building." },
    { date: "1270", title: "Yekuno Amlak overthrows the last Zagwe king", desc: "restoring the Solomonic Dynasty using the Kebra Nagast for legitimacy." },
    { date: "1285", title: "Yagbe’u Seyon succeeds his father", desc: "stabilizing the Solomonic state while facing challenges from Muslim sultanates." },
    { date: "1314", title: "Amda Seyon I becomes Emperor", desc: "beginning aggressive military campaigns that expand the empire's borders." },
    { date: "1320", title: "Major conflicts with the Sultanate of Ifat", desc: "Amda Seyon’s victories secure Christian highlands and vital trade routes." },
    { date: "1332", title: "Amda Seyon I conquers Hadiya and Fatagar regions", desc: "expanding imperial influence with military exploits recorded in Ge'ez poems." },
    { date: "1344", title: "New monasteries established in conquered territories", desc: "to spread Orthodox Christianity and integrate new subjects." },
    { date: "1414", title: "Emperor Yeshaq I ascends the throne", desc: "continuing expansionist policies against the Sultanate of Adal." },
    { date: "1434", title: "Zara Yaqob begins his reign", desc: "one of Ethiopia’s greatest medieval rulers, unifying through religious reform." },
    { date: "1445", title: "Battle of Gomit occurs", desc: "Zara Yaqob decisively defeats the Sultanate of Adal, securing the eastern frontier." },
    { date: "1450", title: "Zara Yaqob initiates major religious reforms", desc: "including mandatory Sabbath observance and writing theological books." },
    { date: "1468", title: "Baeda Maryam succeeds his father", desc: "attempting to consolidate gains while facing internal resistance." },
    { date: "1478", title: "Emperor Eskender takes the throne at a young age", desc: "leading to political instability and growing influence of court nobility." },
    { date: "1494", title: "Emperor Na'od ascends the throne", desc: "defending against renewed attacks from the Sultanate of Adal." },
    { date: "1508", title: "Lebna Dengel becomes Emperor at age twelve", desc: "His reign began with promise but faced the greatest existential threat." },
    { date: "1520", title: "Portuguese diplomatic mission arrives", desc: "led by Rodrigo de Lima, seeking alliance against Ottoman influence." },
    { date: "1527", title: "Imam Ahmad ibn Ibrahim al-Ghazi (Gragn) declares Jihad", desc: "using Ottoman firearms for a devastating conquest of the highlands." },
    { date: "1529", title: "Battle of Shimbra Kure takes place", desc: "Ahmad Gragn’s forces decisively defeat Emperor Lebna Dengel." },
    { date: "1531", title: "Ahmad Gragn’s forces capture Amba Sel and royal treasury", desc: "Much of Ethiopia falls under Adal control for a decade." },
    { date: "July 1541", title: "400 Portuguese musketeers arrive under Cristóvão da Gama", desc: "providing a crucial turning point with advanced weaponry." },
    { date: "February 21, 1543", title: "Battle of Wayna Daga occurs", desc: "Combined Ethiopian-Portuguese forces defeat Adal; Ahmad Gragn is killed." },
    { date: "1550", title: "Massive Oromo migrations into central and northern highlands begin", desc: "reshaping the ethnic and political landscape of Ethiopia." },
    { date: "1559", title: "Emperor Galawdewos is killed in battle", desc: "against Harari forces, leading to renewed instability." },
    { date: "1563", title: "Sarsa Dengel becomes Emperor", desc: "spending much of his reign on military campaigns and integrating Oromo groups." },
    { date: "1570", title: "Ottoman Turks seize the port of Massawa", desc: "creating a persistent threat to Ethiopian sovereignty." },
    { date: "1590", title: "Jesuit missionaries gain influence at the royal court", desc: "creating deep religious divisions and civil unrest." },
    { date: "1604", title: "Emperor Za Dengel is deposed and killed", desc: "after attempting pro-Catholic reforms." },
    { date: "1607", title: "Susenyos I ascends the throne", desc: "and eventually becomes the only Emperor to officially convert to Catholicism." },
    { date: "1622", title: "Susenyos proclaims Roman Catholicism as state religion", desc: "sparking widespread rebellion and bringing the empire to the brink of collapse." },
    { date: "June 1632", title: "Susenyos abdicates after bloody battle", desc: "Fasilides restores Orthodox faith and expels Jesuit missionaries." },
    { date: "1636", title: "Emperor Fasilides founds the city of Gondar", desc: "as the permanent capital, beginning the Gondarine period." },
    { date: "1650", title: "Construction of the Fasil Ghebbi castle complex is completed", desc: "blending Ethiopian, Indian, and Portuguese architectural styles." },
    { date: "1667", title: "Yohannes I succeeds Fasilides", desc: "enacting laws to segregate the population by religion." },
    { date: "1682", title: "Iyasu I (the Great) begins a long and prosperous reign", desc: "bringing Gondar to the height of its glory." },
    { date: "1700", title: "Emperor Iyasu I conducts successful military campaigns", desc: "reasserting imperial authority; remembered as a time of peace and cultural achievement." },
    { date: "October 1706", title: "Iyasu the Great is assassinated by his son", desc: "ending the stable era and beginning frequent palace coups." },
    { date: "1708", title: "Emperor Tewoflos takes the throne", desc: "attempting to restore order as regional lords gain power." },
    { date: "1716", title: "Bakaffa becomes Emperor", desc: "using spies and ruthless tactics to suppress rivals." },
    { date: "1721", title: "Empress Mentewab begins to exert significant influence", desc: "as regent and patron of the arts, building the Qusquam palace." },
    { date: "1730", title: "Iyasu II succeeds his father", desc: "with Mentewab as real power; growing ethnic tensions emerge." },
    { date: "1755", title: "Iyoas I ascends the throne", desc: "Oromo relatives dominate court, sparking backlash from Amhara nobility." },
    { date: "May 1769", title: "Ras Mikael Sehul enters Gondar and deposes the Emperor", desc: "marking the beginning of the Zemene Mesafint (Era of the Princes)." },
    { date: "1770", title: "Scottish explorer James Bruce arrives in Gondar", desc: "documenting customs and searching for the source of the Blue Nile." },
    { date: "1780", title: "Provincial wars become constant", desc: "regional lords fight for control while the country remains divided." },
    { date: "1800", title: "The Era of the Princes reaches its height", desc: "the country functions as independent statelets; the church maintains national unity." },
    { date: "1813", title: "Sahle Selassie becomes Negus of Shewa", desc: "establishing independent diplomatic contacts with Britain and France." },
    { date: "1830", title: "European explorers and missionaries visit regional courts", desc: "bringing news of the industrial revolution and modern weaponry." },
    { date: "1840", title: "Wube Haile Mariam of Tigray emerges as powerful lord", desc: "seeking to unify northern provinces." },
    { date: "November 1852", title: "Kassa Hailu defeats forces at Battle of Gur Amba", desc: "first in a series of victories to end the Era of the Princes." },
    { date: "June 1853", title: "Kassa Hailu defeats combined forces at Battle of Ayshal", desc: "ending Yejju Oromo dominance and clearing path to imperial throne." },
    { date: "February 11, 1855", title: "Kassa Hailu crowned Emperor Tewodros II", desc: "at Derasge Maryam, based on prophecy of restoring Ethiopia’s greatness." },
    { date: "1860", title: "Tewodros II establishes capital at Maqdala", desc: "beginning ambitious reforms to modernize army and centralize administration." },
    { date: "1864", title: "Tewodros II imprisons British officials", desc: "after unanswered letters to Queen Victoria, leading to diplomatic crisis." },
    { date: "1867", title: "British government launches the Napier Expedition", desc: "massive force sent to rescue hostages at Maqdala." },
    { date: "April 13, 1868", title: "British forces storm Maqdala", desc: "Tewodros II commits suicide; captives rescued and artifacts looted." },
    { date: "July 1871", title: "Kassa Mercha of Tigray defeats rival", desc: "claiming the throne as next great unifier." },
    { date: "January 21, 1872", title: "Kassa Mercha crowned Emperor Yohannes IV at Aksum", desc: "ruling through decentralized federal system." },
    { date: "November 16, 1875", title: "Ethiopian forces defeat Egyptian army at Battle of Gundet", desc: "securing northern borders." },
    { date: "March 1876", title: "Battle of Gura occurs", desc: "Yohannes IV defeats much larger Egyptian force." },
    { date: "June 1882", title: "Treaty of Boru Meda is signed", desc: "Yohannes IV and Menelik of Shewa respect spheres of influence." },
    { date: "January 26, 1887", title: "Ras Alula defeats Italian force at Battle of Dogali", desc: "delaying colonial expansion." },
    { date: "March 9, 1889", title: "Yohannes IV killed at Battle of Metemma", desc: "leading to immediate political uncertainty and rise of Menelik II." },
    { date: "May 2, 1889", title: "Menelik II signs Treaty of Wuchale with Italy", desc: "discrepancy in versions would later lead to war." },
    { date: "November 3, 1889", title: "Menelik II crowned Emperor at Entoto", desc: "beginning intensive modernization and territorial expansion." },
    { date: "January 1, 1890", title: "Italy proclaims Colony of Eritrea", desc: "including former Ethiopian territories." },
    { date: "1894", title: "Menelik II grants railway concession from Djibouti", desc: "cornerstone of modernization connecting landlocked Ethiopia." },
    { date: "1895", title: "War breaks out with Italy", desc: "after Menelik denounces Treaty of Wuchale; national mobilization occurs." },
    { date: "December 7, 1895", title: "Ethiopian forces defeat Italians at Battle of Amba Alagi", desc: "boosting morale." },
    { date: "March 1, 1896", title: "Battle of Adwa takes place", desc: "Menelik II’s forces achieve stunning victory, ensuring independence." },
    { date: "October 26, 1896", title: "Treaty of Addis Ababa signed", desc: "Italy recognizes absolute independence of Ethiopia." },
    { date: "May 14, 1897", title: "Boundary treaty signed with Britain", desc: "defining Ethiopia-British Somaliland border." },
    { date: "1900", title: "Addis Ababa grows rapidly as modern city", desc: "with eucalyptus trees, stone buildings, and new roads." },
    { date: "1903", title: "First American diplomatic mission arrives", desc: "establishing trade relations." },
    { date: "February 15, 1905", title: "Bank of Abyssinia established", desc: "marking beginning of modern banking in Ethiopia." },
    { date: "1906", title: "Tripartite Treaty signed by Britain, France, Italy", desc: "Menelik II rejects spheres of influence." },
    { date: "October 1907", title: "Menelik II establishes first national cabinet", desc: "creating more stable professional government." },
    { date: "1908", title: "Menelik II designates Lij Iyasu as heir", desc: "as his health declines." },
    { date: "December 12, 1913", title: "Emperor Menelik II dies", desc: "remembered as the Father of Modern Ethiopia." },
    { date: "1914", title: "Lij Iyasu begins rule as uncrowned Emperor", desc: "policies alienate traditional elite." },
    { date: "September 27, 1916", title: "Lij Iyasu officially deposed", desc: "leading to brief civil war." },
    { date: "1916", title: "Zewditu crowned Empress, Ras Tafari named Regent", desc: "balancing traditionalist and modernist factions." },
    { date: "1917", title: "Djibouti railway reaches Addis Ababa", desc: "sparking new wave of economic growth." },
    { date: "September 28, 1923", title: "Ethiopia admitted to League of Nations", desc: "first independent African state to join." },
    { date: "March 31, 1924", title: "Ras Tafari issues decree for gradual abolition of slavery", desc: "key step toward modernization." },
    { date: "October 7, 1928", title: "Ras Tafari crowned Negus (King)", desc: "further consolidating power." },
    { date: "April 2, 1930", title: "Empress Zewditu dies", desc: "paving way for Ras Tafari to assume full control." },
    { date: "November 2, 1930", title: "Ras Tafari crowned Emperor Haile Selassie I", desc: "beginning ambitious modernization programs." },
    { date: "July 16, 1931", title: "Haile Selassie I introduces first written constitution", desc: "establishing bicameral parliament." },
    { date: "December 5, 1934", title: "Walwal Incident occurs", desc: "used by Italy as pretext for invasion." },
    { date: "October 3, 1935", title: "Fascist Italy launches invasion", desc: "using bombers, tanks, and chemical weapons." },
    { date: "May 5, 1936", title: "Italian forces enter Addis Ababa", desc: "Haile Selassie I goes into exile." },
    { date: "February 19, 1937", title: "Yekatit 12 Massacre in Addis Ababa", desc: "thousands of civilians killed after assassination attempt on Viceroy." },
    { date: "May 5, 1941", title: "Haile Selassie I returns to Addis Ababa", desc: "exactly five years after the fall, ending Italian occupation." },
    { date: "August 26, 1942", title: "Slavery officially and permanently abolished", desc: "by imperial decree with heavy penalties." },
    { date: "1943", title: "Weyane Rebellion breaks out in Tigray", desc: "suppressed with British air support." },
    { date: "1945", title: "Ethiopia becomes founding member of the United Nations", desc: "advocating for stronger protection of small nations." },
    { date: "1947", title: "New national currency (Ethiopian dollar) introduced", desc: "stabilizing the economy." },
    { date: "December 2, 1950", title: "UN votes to federate Eritrea with Ethiopia", desc: "as an autonomous unit." },
    { date: "September 11, 1952", title: "Federation between Ethiopia and Eritrea begins", desc: "tensions soon grew over autonomy." },
    { date: "1954", title: "Mutual defense agreement signed with United States", desc: "establishing Kagnew Station in Asmara." },
    { date: "November 4, 1955", title: "Revised constitution promulgated", desc: "celebrating silver jubilee of Haile Selassie’s coronation." },
    { date: "May 25, 1663", title: "Organization of African Unity (OAU) founded in Addis Ababa", desc: "with Haile Selassie I playing leading role." },
    { date: "December 1960", title: "Unsuccessful coup attempt by Imperial Guard", desc: "revealing dissatisfaction with slow reforms." },
    { date: "1961", title: "Eritrean War of Independence begins", desc: "armed struggle launched by ELF." },
    { date: "1967", title: "Brief border war with Somalia over Ogaden", desc: "driven by Somali desire to unite Somali-populated areas." },
    { date: "1969", title: "Student protests in Addis Ababa radicalize", desc: "demanding land reform and overthrow of feudal system." },
    { date: "1972", title: "Devastating famine begins in Wollo and Tigray", desc: "exacerbated by government neglect." },
    { date: "February 1974", title: "Widespread strikes and military mutinies break out", desc: "marking the beginning of the Ethiopian Revolution." },
    { date: "September 12, 1974", title: "Emperor Haile Selassie I deposed by the Derg", desc: "ending Solomonic Dynasty rule." },
    { date: "March 4, 1975", title: "Derg issues radical land reform decree", desc: "nationalizing all rural land." },
    { date: "August 27, 1975", title: "Former Emperor Haile Selassie I dies under house arrest", desc: "circumstances remain controversial." },
    { date: "1976", title: "Derg launches Red Terror (Qey Shibir) campaign", desc: "eliminating political rivals; thousands killed." },
    { date: "February 1977", title: "Mengistu Haile Mariam emerges as undisputed leader", desc: "moving Ethiopia closer to Soviet Union." },
    { date: "July 1977", title: "Somalia launches full-scale invasion of Ogaden", desc: "becoming major Cold War proxy conflict." },
    { date: "March 1978", title: "Ethiopia defeats Somali army with Cuban and Soviet support", desc: "regaining control of Ogaden." },
    { date: "1984", title: "Catastrophic famine hits northern regions", desc: "global Live Aid response brings aid." },
    { date: "September 1984", title: "Workers' Party of Ethiopia (WPE) established", desc: "formalizing one-party communist state." },
    { date: "February 22, 1987", title: "New constitution adopted", desc: "declaring People's Democratic Republic of Ethiopia." },
    { date: "1988", title: "Major defeat at Battle of Afabet", desc: "against EPLF in Eritrea." },
    { date: "1989", title: "Failed coup against Mengistu", desc: "leading to brutal military purge." },
    { date: "May 21, 1991", title: "Mengistu Haile Mariam flees to Zimbabwe", desc: "total collapse of Derg regime." },
    { date: "May 28, 1991", title: "EPRDF enters Addis Ababa", desc: "led by Meles Zenawi, establishing transitional government." },
    { date: "May 24, 1993", title: "Eritrea declares independence", desc: "following UN-supervised referendum." },
    { date: "December 8, 1994", title: "New constitution adopted", desc: "establishing Federal Democratic Republic with ethnic federalism." },
    { date: "August 1995", title: "FDRE officially inaugurated", desc: "Meles Zenawi becomes first Prime Minister." },
    { date: "May 1998", title: "Border dispute escalates into full-scale war with Eritrea", desc: "over Badme." },
    { date: "December 12, 2000", title: "Algiers Agreement signed", desc: "ending border war." },
    { date: "May 15, 2005", title: "Third multi-party elections held", desc: "results disputed, leading to protests and crackdown." },
    { date: "December 2006", title: "Ethiopia launches military intervention in Somalia", desc: "to oust Union of Islamic Courts." },
    { date: "2008", title: "Ethiopia celebrates its unique Millennium", desc: "showcasing economic growth." },
    { date: "April 2, 2011", title: "Foundation stone laid for Grand Ethiopian Renaissance Dam (GERD)", desc: "on the Blue Nile." },
    { date: "August 20, 2012", title: "Prime Minister Meles Zenawi dies", desc: "after leading for over two decades." },
    { date: "September 21, 2012", title: "Hailemariam Desalegn sworn in as Prime Minister", desc: "first peaceful transition of power." },
    { date: "2015", title: "Ethiopia recognized as one of fastest-growing economies", desc: "driven by infrastructure investment." },
    { date: "2016", title: "Widespread protests in Oromia and Amhara regions", desc: "against land grabs and marginalization." },
    { date: "February 15, 2018", title: "Prime Minister Hailemariam Desalegn resigns", desc: "citing need for reforms." },
    { date: "April 2, 2018", title: "Abiy Ahmed sworn in as Prime Minister", desc: "beginning radical reforms and releasing prisoners." },
    { date: "July 9, 2018", title: "Historic peace agreement signed with Eritrea in Asmara", desc: "ending twenty-year hostility." },
    { date: "October 11, 2019", title: "Abiy Ahmed awarded Nobel Peace Prize", desc: "for Eritrea peace efforts." },
    { date: "November 4, 2020", title: "Major conflict erupts in Tigray region", desc: "between federal government and TPLF." },
    { date: "July 2021", title: "Second filling of GERD reservoir begins", desc: "despite protests from downstream countries." },
    { date: "November 2, 2022", title: "Permanent cessation of hostilities agreement signed in Pretoria", desc: "ending Tigray war." },
    { date: "August 2023", title: "State of emergency declared in Amhara region", desc: "due to clashes with Fano militia." },
    { date: "January 1, 2024", title: "Memorandum of understanding signed with Somaliland", desc: "for Red Sea access." },
    { date: "July 2024", title: "Major macroeconomic reforms implemented", desc: "including floating of the Ethiopian Birr." },
    { date: "2025", title: "Ethiopia joins BRICS+ group of nations", desc: "expanding diplomatic influence." },
    { date: "April 10, 2026", title: "Ethiopia stands at critical crossroads", desc: "balancing ancient heritage with modern globalized future." },
    { date: "2026", title: "Ethiopia becomes regional exporter of hydroelectricity", desc: "positioning as leader in sustainable development." },
    { date: "2026", title: "Educational reforms implemented", desc: "focusing on digital literacy and vocational training for youth." }
  ];

  return (
    <section className="relative py-24 bg-dark-900 text-white overflow-hidden">
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="text-center text-yellow-300 text-sm font-medium tracking-[3px] mb-6">
          SCROLL SIDEWAYS → WATCH HISTORY COME ALIVE
        </div>

        <div className="relative h-1 bg-yellow-primary mx-auto max-w-full rounded-full mb-8 hidden md:block" />

        <div
          ref={scrollRef}
          className="flex items-center gap-12 overflow-x-auto pb-20 snap-x snap-mandatory scroll-smooth scrollbar-hide"
        >
          {historyEvents.map((event, index) => {
            const isAbove = index % 2 === 0;

            return (
              <div
                key={index}
                className="flex-shrink-0 w-[520px] flex flex-col items-center relative"
              >
                {isAbove && (
                  <div className="w-full mb-10">
                    <div className="bg-[#1a1a1a] border border-white/10 rounded-3xl p-7 shadow-2xl">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-5 bg-yellow-primary rounded-full border-2 border-white flex-shrink-0" />
                        <div className="text-yellow-primary font-semibold text-lg tracking-tight">{event.date}</div>
                      </div>
                      <h3 className="text-white text-xl font-semibold leading-tight mb-3">{event.title}</h3>
                      <p className="text-stone-300 text-[14.5px] leading-relaxed">{event.desc}</p>
                    </div>
                  </div>
                )}

                <div className="relative z-20 flex items-center justify-center">
                  <div className="w-6 h-6 bg-yellow-primary rounded-full border-4 border-dark-900 flex-shrink-0 shadow-md" />
                </div>

                {!isAbove && (
                  <div className="w-full mt-10">
                    <div className="bg-[#1a1a1a] border border-white/10 rounded-3xl p-7 shadow-2xl">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-5 bg-yellow-primary rounded-full border-2 border-white flex-shrink-0" />
                        <div className="text-yellow-primary font-semibold text-lg tracking-tight">{event.date}</div>
                      </div>
                      <h3 className="text-white text-xl font-semibold leading-tight mb-3">{event.title}</h3>
                      <p className="text-stone-300 text-[14.5px] leading-relaxed">{event.desc}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex justify-center items-center gap-3 text-yellow-300 text-sm font-medium tracking-widest mt-6"
        >
          <div className="flex-1 h-px bg-yellow-300/40 max-w-[100px]" />
          SCROLL SIDEWAYS TO EXPLORE ETHIOPIA'S EPIC PAST
          <div className="flex-1 h-px bg-yellow-300/40 max-w-[100px]" />
        </motion.div>
      </div>
    </section>
  );
};

// ====================== HOME PAGE ======================
const Home = () => {
  return (
    <>
      <Hero />
      <HistoryTimeline />
    </>
  );
};

export default Home;