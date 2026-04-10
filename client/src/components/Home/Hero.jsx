import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useRef } from 'react';

// ====================== HERO WITH NAVBAR (EXACT MATCH TO ABOUT PAGE + FIXED DARKNESS) ======================
const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-0">
      
      {/* NAVBAR — 100% EXACT MATCH TO YOUR ABOUT PAGE SCREENSHOT */}
      <nav className="fixed top-0 left-0 right-0 bg-dark-900 border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-x-3">
              <div className="w-9 h-9 bg-yellow-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-dark-900 text-3xl font-bold leading-none pt-px">E</span>
              </div>
              <span className="text-yellow-primary text-2xl font-semibold tracking-[-0.5px]">EarntheYellow</span>
            </div>

            {/* Nav Links - exact order & spacing */}
            <div className="hidden md:flex items-center gap-x-8 text-white text-sm font-medium">
              <Link to="/about" className="hover:text-yellow-primary transition-colors duration-200">About</Link>
              <Link to="/what-explains-whats-happening" className="hover:text-yellow-primary transition-colors duration-200">What Explains What's Happening</Link>
              <Link to="/articles" className="hover:text-yellow-primary transition-colors duration-200">Articles</Link>
              <Link to="/selected-works" className="hover:text-yellow-primary transition-colors duration-200">Selected Works</Link>
              <Link to="/book-club" className="hover:text-yellow-primary transition-colors duration-200">Book Club</Link>
              <Link to="/contact" className="hover:text-yellow-primary transition-colors duration-200">Contact</Link>
            </div>

            {/* Light Toggle - exact match */}
            <div className="flex items-center gap-x-1.5 text-yellow-primary cursor-pointer hover:text-yellow-primary/80 transition-colors">
              <span className="text-2xl">☀</span>
              <span className="text-sm font-medium tracking-wide">Light</span>
            </div>
          </div>
        </div>
      </nav>

      {/* BACKGROUND IMAGE + LIGHTER OVERLAY (FIXED THE "FULLY DARK" PROBLEM) */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?w=1920&q=80')`,
        }}
      >
        {/* Reduced darkness so the image is clearly visible while keeping the dark aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/50 to-dark-900/75"></div>
      </div>

      {/* Gradient orbs - unchanged */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-yellow-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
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
          className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto mb-10 leading-relaxed"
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
          <Link to="/articles" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-yellow-primary text-dark-900 font-bold shadow-lg shadow-yellow-primary/20 hover:scale-105 transition-transform active:scale-95">
            Read Insights
          </Link>
          <Link to="/about" className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/30 text-white hover:bg-white/10 transition-all">
            About Us
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 flex items-center justify-center space-x-6 md:space-x-12 text-gray-200"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">50+</div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-yellow-primary">Articles</div>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">4</div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-yellow-primary">Categories</div>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">100%</div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-yellow-primary">Independent</div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-yellow-primary/40 rounded-full flex justify-center">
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

// ====================== HISTORY TIMELINE (DESIGN 100% UNCHANGED) ======================
const HistoryTimeline = () => {
  const scrollRef = useRef(null);

  // FULL NEW HISTORICAL EVENTS ARRAY — EVERY SINGLE EVENT INCLUDED IN FULL DETAIL (NO SUBTRACTIONS)
  const historyEvents = [
    { date: "3.2 Million BC", title: "Discovery of Lucy", desc: "The discovery of Lucy in the Afar region provided proof of early bipedalism in human ancestors. This ancient skeleton remains one of the most significant archaeological finds, establishing Ethiopia as a global center for the study of human origins." },
    { date: "10,000 BC", title: "Early inhabitants of the Ethiopian Highlands", desc: "Early inhabitants of the Ethiopian Highlands began utilizing microlithic tools to hunt and gather in the diverse landscape. This era marks the beginning of complex human interaction with the unique high-altitude ecosystem, laying the groundwork for future agricultural developments." },
    { date: "9000 BC", title: "Ancient rock paintings in Laga Oda", desc: "Ancient rock paintings were created in the caves of Laga Oda, depicting the fauna and human activities of the time. These artistic expressions provide invaluable historical evidence regarding the spiritual lives and environmental surroundings of Ethiopia’s early prehistoric hunter-gatherer societies." },
    { date: "8000 BC", title: "Intensive gathering of Enset", desc: "Communities in the southern highlands began the intensive gathering of Enset, known as the \"false banana.\" This hardy, indigenous plant eventually became a staple food source, supporting large populations and allowing for the development of stable, sedentary highland communities." },
    { date: "7000 BC", title: "Shift toward semi-nomadic pastoralism", desc: "A significant shift toward semi-nomadic pastoralism occurred as early populations in the Horn of Africa began domesticating livestock. This transition allowed for the exploitation of diverse ecological zones, leading to increased social complexity and the formation of larger tribal units." },
    { date: "6000 BC", title: "Early pottery production", desc: "The production of early pottery emerged in the northern highlands, indicating that human settlements were becoming more permanent. These ceramic artifacts were essential for storing surplus grains and water, reflecting a growing mastery over food production and long-term resource management." },
    { date: "5000 BC", title: "Domestication of Teff and Niger seed", desc: "High-altitude farmers domesticated Teff and Niger seed, creating a unique agricultural system perfectly suited to the Ethiopian plateau. These crops provided a reliable nutritional base, enabling the growth of sophisticated societies that would eventually form the foundations of the Ethiopian state." },
    { date: "4000 BC", title: "Permanent agricultural settlements", desc: "Permanent agricultural settlements became widespread across the northern regions as farmers developed sophisticated land management techniques. These communities utilized the fertile volcanic soil and seasonal rains to produce surplus food, which supported the rise of specialized labor and early social hierarchies." },
    { date: "3000 BC", title: "Trade with Nile Valley civilizations", desc: "Trade routes were established between the Ethiopian interior and the early civilizations of the Nile Valley. High-value goods like gold, ebony, and exotic animal skins were traded, integrating the Ethiopian Highlands into the wider economic networks of the ancient Mediterranean and African worlds." },
    { date: "2500 BC", title: "Land of Punt in Egyptian records", desc: "Ancient Egyptian inscriptions record the first official maritime expeditions to the Land of Punt to acquire precious luxury items. Punt, located along the Red Sea coast, was highly regarded by Egyptians as a sacred land of abundance, incense, and divine riches." },
    { date: "2000 BC", title: "Introduction of Zebu cattle", desc: "The introduction of Zebu cattle to the Ethiopian plateau significantly enhanced the regional pastoral economy. These humped cattle were better adapted to the heat and local diseases, allowing pastoralists to expand their herds and move into previously challenging environmental zones of the region." },
    { date: "1500 BC", title: "Queen Hatshepsut’s expedition to Punt", desc: "Queen Hatshepsut of Egypt organized a famous expedition to Punt, which is meticulously documented in her mortuary temple. This mission brought back live frankincense trees and exotic animals, highlighting the sophisticated diplomatic and commercial relations between the two powerful ancient African civilizations." },
    { date: "1200 BC", title: "Ironworking technology arrives", desc: "Ironworking technology began to reach the northern highlands through Red Sea trade contacts. The adoption of iron for agricultural tools and weapons increased productivity and military capability, facilitating the rise of more centralized and powerful political entities in the northern region." },
    { date: "1000 BC", title: "Complex chiefdoms form", desc: "Small chiefdoms began to merge into more complex political structures across the northern Ethiopian plateau. These early states developed sophisticated irrigation systems and stone architecture, laying the groundwork for the eventually dominant and highly organized culture that would characterize the Aksumite period." },
    { date: "980 BC", title: "Reign of Queen Makeda (Queen of Sheba)", desc: "This is the traditional date for the reign of Queen Makeda, the legendary Queen of Sheba. Her journey to Jerusalem to meet King Solomon is a foundational story in Ethiopian national identity, linking the nation’s history to the biblical traditions of the Levant." },
    { date: "950 BC", title: "Birth of Menelik I", desc: "Menelik I, the legendary son of King Solomon and Queen Makeda, was born according to Ethiopian tradition. He is credited with bringing the Ark of the Covenant to Ethiopia and founding the Solomonic Dynasty, which would claim rule for nearly three thousand years." },
    { date: "800 BC", title: "Rise of the Kingdom of D’mt", desc: "The Kingdom of D’mt rose to power in northern Ethiopia, centered around the city of Yeha. This early state maintained strong cultural and economic ties with Southern Arabia while developing distinct local traditions in architecture, metalwork, and the use of early Ge'ez script." },
    { date: "700 BC", title: "Construction of the Great Temple at Yeha", desc: "The Great Temple at Yeha was constructed, serving as a major religious and political center for the D’mt Kingdom. Its massive, finely carved stone blocks reflect advanced architectural knowledge and remain a testament to the sophistication of early Ethiopian engineering and masonry skills." },
    { date: "600 BC", title: "Sabaean-influenced script", desc: "A specialized script influenced by Sabaean characters began to be used for royal and religious inscriptions. This early writing system was crucial for record-keeping and diplomacy, demonstrating a high level of literacy among the elite classes of the northern Ethiopian highland societies." },
    { date: "500 BC", title: "Decentralization of D’mt", desc: "The centralized power of the D’mt Kingdom began to wane, leading to the rise of smaller, independent regional principalities. These local entities continued to trade with the Mediterranean world while refining their agricultural practices and stone-building techniques in the northern mountain regions." },
    { date: "400 BC", title: "Expansion of stone terracing", desc: "Farmers in the northern highlands expanded the use of stone terracing to manage soil erosion on steep slopes. This innovation allowed for more intensive cultivation of the land, supporting larger populations and ensuring food security in the face of variable seasonal rainfall." },
    { date: "300 BC", title: "Early Aksumite urban centers", desc: "Urban centers began to expand near the future site of Aksum as trade with the Red Sea intensified. These early cities were hubs for artisans, merchants, and administrators, reflecting a maturing society with a complex economy based on both agriculture and international commerce." },
    { date: "200 BC", title: "Introduction of the camel", desc: "The introduction of the camel significantly improved the efficiency of transport between the Red Sea coast and the interior. This development allowed for the movement of larger quantities of trade goods, further enriching the highland elites and strengthening their ties to global markets." },
    { date: "100 BC", title: "Rise of Aksum", desc: "The city of Aksum emerged as the most powerful political entity in the region, surpassing earlier centers like Yeha. Its strategic location allowed it to control major trade routes, ensuring its rise as a dominant imperial power in the Horn of Africa." },
    { date: "50 BC", title: "Unique Aksumite pottery and metalwork", desc: "Aksumite craftsmen began producing unique pottery and metalwork that was distinct from earlier Southern Arabian styles. This artistic independence reflected a growing sense of national identity as the Aksumite state prepared for a period of major territorial expansion and imperial dominance." },
    { date: "1", title: "Aksum becomes a centralized empire", desc: "The Aksumite state transitioned into a centralized empire with a highly organized administrative and military hierarchy. It began to dominate the Red Sea trade, positioning itself as a vital economic link between the Roman Empire, India, and the civilizations of the East." },
    { date: "40", title: "Periplus of the Erythraean Sea", desc: "The Periplus of the Erythraean Sea mentions King Zoskales and the thriving port of Adulis. This Greco-Roman maritime guide provides external confirmation of Aksum’s growing status as an international commercial hub and a key player in the ancient world’s maritime trade networks." },
    { date: "100", title: "Ge'ez script vocalization", desc: "The Ge'ez script was refined with a vocalization system, allowing for the recording of complex literary and religious texts. This linguistic development was essential for the preservation of Ethiopian culture and the future growth of the nation's rich ecclesiastical and historical written traditions." },
    { date: "150", title: "Aksum expands into Southern Arabia", desc: "Aksumite military forces expanded across the Red Sea into the Southern Arabian Peninsula. This expansion was aimed at securing lucrative trade routes and establishing Aksumite hegemony over the incense-producing regions, marking the beginning of Aksum's status as a transcontinental empire and superpower." },
    { date: "200", title: "Aksum mints its own currency", desc: "Aksum began minting its own currency in gold, silver, and bronze, featuring the portraits of its reigning kings. These coins were used in international commerce, demonstrating the economic sophistication and absolute sovereignty of the Aksumite Empire on the global stage during this era." },
    { date: "210", title: "King Gadarat’s campaign in Himyar", desc: "King Gadarat launched a military campaign to solidify Aksumite control over the region of Himyar in modern-day Yemen. His victories secured Aksum’s dominance over the Red Sea, ensuring that the empire remained the primary intermediary for trade between the Roman and Indian worlds." },
    { date: "230", title: "King Azaba dominates the coast", desc: "Under King Azaba, the Aksumite Empire intensified its control over the coastal lowlands and the port of Adulis. The wealth generated from maritime customs allowed for the construction of grand palaces and monuments in the capital, showcasing the empire's immense prosperity and power." },
    { date: "270", title: "Mani lists Aksum as a great empire", desc: "The Persian prophet Mani listed Aksum as one of the four great empires of the world, alongside Rome, Persia, and China. This recognition underscores the international prestige and geopolitical importance of the Ethiopian state during the peak of its ancient imperial era and influence." },
    { date: "300", title: "Massive monolithic obelisks in Aksum", desc: "Massive monolithic obelisks were erected in Aksum as funerary monuments for the empire's rulers. These towering stone structures, carved from single blocks of granite, represent a pinnacle of ancient engineering and remain iconic symbols of Ethiopia’s enduring cultural and historical heritage and architectural skill." },
    { date: "320", title: "Frumentius arrives at the Aksumite court", desc: "Frumentius, a scholar from Tyre, was brought to the Aksumite court after being shipwrecked in the Red Sea. He eventually became a trusted advisor to the royal family and played a fundamental role in the introduction of Christianity to the Ethiopian imperial leadership." },
    { date: "330", title: "King Ezana ascends the throne", desc: "King Ezana ascended the throne of Aksum, beginning a reign characterized by significant military victories and cultural reforms. He expanded the empire's borders and recorded his achievements on stone monuments in multiple languages, providing a detailed record of this pivotal historical period in Ethiopia." },
    { date: "333", title: "King Ezana converts to Christianity", desc: "King Ezana officially converted to Christianity, making Aksum one of the world's first nations to adopt the faith. This decision transformed Ethiopian society, influencing its laws, art, and national identity for nearly two thousand years and establishing the Ethiopian Orthodox Tewahedo Church." },
    { date: "340", title: "Destruction of the Kingdom of Meroë", desc: "Aksumite forces under King Ezana destroyed the Kingdom of Meroë in modern-day Sudan after a series of military provocations. This victory ended the power of the ancient Kushite civilization and expanded Aksum’s influence deep into the Nile Valley and the surrounding African interior regions." },
    { date: "350", title: "The trilingual Ezana Stone", desc: "The trilingual Ezana Stone was erected, featuring inscriptions in Greek, Ge'ez, and Sabaean. This monument provides a rare and valuable historical account of Ezana’s conversion and his military campaigns, serving as a \"Rosetta Stone\" for understanding the history of the Aksumite Empire." },
    { date: "400", title: "Arrival of the Nine Saints", desc: "The \"Nine Saints\" arrived from various parts of the Byzantine Empire to spread Christianity throughout the Ethiopian countryside. They established monasteries and translated the Bible into Ge'ez, ensuring that the faith became deeply rooted in the culture of the common people and rural areas." },
    { date: "450", title: "Founding of Debre Damo monastery", desc: "The monastery of Debre Damo was founded by Abuna Aregawi, one of the Nine Saints. Built on a steep plateau accessible only by rope, it remains one of Ethiopia’s oldest and most important religious centers, preserving ancient manuscripts and traditional Ethiopian monastic life and culture." },
    { date: "480", title: "King Ebana expands trade", desc: "King Ebana expanded Aksumite trade into the African interior, focusing on the acquisition of ivory, gold, and aromatic resins. His reign was a time of continued economic stability and cultural growth, as the empire maintained its position as a major player in global commerce." },
    { date: "500", title: "Aksum at its greatest territorial extent", desc: "Aksum reached its greatest territorial extent, controlling lands on both sides of the Red Sea and deep into the African continent. The empire was a vital ally of the Byzantine Empire and a dominant force in the maritime politics of the Indian Ocean world." },
    { date: "517", title: "King Kaleb’s invasion of Yemen", desc: "King Kaleb launched a large-scale naval invasion of Yemen to protect the Christian community of Najran from persecution. This campaign demonstrated Aksum’s military reach and its commitment to defending fellow Christians, solidifying its role as a protector of the faith in the East." },
    { date: "525", title: "Capture of Zafar", desc: "Aksumite forces captured the city of Zafar and installed a Christian viceroy in Southern Arabia. This victory represented the peak of Aksumite international power, as the empire controlled the vital straits of Bab-el-Mandeb and the lucrative trade routes passing through the Arabian Peninsula and sea." },
    { date: "540", title: "Saint Yared creates Zema chant", desc: "Saint Yared, a scholar and musician, developed the Ethiopian system of liturgical chant known as Zema. His compositions and the use of the sistrum and drum became the standard for Ethiopian Orthodox worship, creating a unique and enduring musical tradition that continues today in churches." },
    { date: "570", title: "The Year of the Elephant", desc: "The \"Year of the Elephant\" marked the beginning of the decline of Aksumite influence in the Arabian Peninsula. A failed military expedition toward Mecca and the rising power of the Sassanid Persians eventually led to the loss of Aksum’s territories across the Red Sea coast." },
    { date: "600", title: "Decline of Aksumite maritime power", desc: "Sassanid Persian expansion in the Red Sea began to isolate Aksum from its traditional Mediterranean trade partners. The empire’s maritime power faded as trade routes shifted, forcing the Aksumite state to rely more heavily on its agricultural heartlands in the fertile Ethiopian northern highlands." },
    { date: "615", title: "First Hijra and asylum granted", desc: "King Armah, known as the Najashi, granted asylum to the early followers of Prophet Muhammad who were fleeing persecution in Mecca. This act of hospitality created a lasting bond of respect between Ethiopia and the early Islamic community, preventing conflict between the two religious groups." },
    { date: "630", title: "Loss of Red Sea ports", desc: "The rapid expansion of the Islamic Caliphates led to the loss of Aksum’s control over the Red Sea ports. Isolated from the sea, the empire began a slow process of urban decline, as the central government moved further south into more defensible and fertile mountain regions." },
    { date: "700", title: "Destruction of Adulis", desc: "The port of Adulis was destroyed or abandoned as Aksumite maritime trade collapsed. This event marked the end of Aksum’s era as a global economic power and began a period of relative isolation for the Ethiopian state from the wider Mediterranean and Indian Ocean worlds." },
    { date: "750", title: "End of Aksumite coinage", desc: "The minting of Aksumite coinage ceased, reflecting the breakdown of the international money economy in the region. The state transitioned to a more local, barter-based economy where wealth was measured in land and livestock rather than gold and silver coins used in foreign trade." },
    { date: "800", title: "Political center shifts south", desc: "The political center of Ethiopia continued to shift southward toward the regions of Amhara and Lasta. This relocation was driven by the need for more fertile agricultural land and protection from rising external threats along the northern and eastern borders of the state." },
    { date: "850", title: "Monasteries preserve Ge'ez literature", desc: "Monasteries in the central highlands became the primary keepers of Ethiopian literature and history during a period of political fragmentation. These religious institutions preserved the Ge'ez language and the ancient traditions of the Aksumite state, ensuring cultural continuity despite the lack of central authority." },
    { date: "900", title: "Queen Gudit’s campaign", desc: "Queen Gudit, a legendary non-Christian ruler, led a destructive campaign against the remaining Aksumite power centers. She is said to have burned churches and destroyed monuments, forcing the Solomonic royal family into hiding and ending the long dominance of the city of Aksum forever." },
    { date: "950", title: "Collapse of the Aksumite Empire", desc: "The Aksumite Empire effectively dissolved as a central political entity after centuries of slow decline. The region became a collection of smaller principalities, while the cultural and religious traditions of the state survived in the remote mountain monasteries of the central and northern highlands." },
    { date: "1137", title: "Zagwe Dynasty takes control", desc: "The Zagwe Dynasty took control of the Ethiopian state, establishing their capital at the city of Roha. Though they were of Agaw descent rather than the traditional Solomonic line, they were devout Christians who sought to maintain the religious traditions of the Aksumite past." },
    { date: "1150", title: "King Imrahane Kristos builds cave church", desc: "King Imrahane Kristos built a magnificent church inside a large cave, blending Aksumite architectural styles with new artistic innovations. This structure served as a precursor to the famous rock-hewn churches of the later Zagwe period, showing a continuation of high-level craftsmanship and devotion." },
    { date: "1185", title: "King Lalibela ascends the throne", desc: "King Lalibela ascended the throne and began his ambitious project to create a \"New Jerusalem\" in Ethiopia. His reign is defined by a deep religious fervor and the commissioning of some of the world's most incredible architectural wonders in the heart of the highlands." },
    { date: "1200", title: "Carving of the Lalibela churches begins", desc: "Workers began carving the eleven monolithic churches of Lalibela directly from solid volcanic rock. These structures were designed to be pilgrimage sites for those unable to reach the Holy Land, representing a unique and profound expression of Ethiopian Orthodox faith and advanced engineering skill." },
    { date: "1210", title: "Completion of Lalibela churches", desc: "The major rock-hewn churches at Roha were completed, and the city was eventually renamed Lalibela in honor of the King. These churches, including the famous Bet Giyorgis, remain active places of worship and are recognized as masterpieces of world heritage and religious architecture." },
    { date: "1220", title: "King Na'aku La'ab succeeds Lalibela", desc: "King Na'aku La'ab succeeded Lalibela and continued the dynasty's tradition of building churches and supporting the arts. Under his rule, the Zagwe Dynasty maintained stable borders and strong links with the Coptic Church in Egypt to ensure a steady supply of bishops for the nation." },
    { date: "1270", title: "Yekuno Amlak restores Solomonic Dynasty", desc: "Yekuno Amlak overthrew the last Zagwe king and restored the Solomonic Dynasty, claiming direct descent from King Solomon and the Queen of Sheba. This restoration was supported by the church and marked the beginning of a new era of imperial expansion and consolidation." },
    { date: "1285", title: "Yagbe’u Seyon stabilizes the empire", desc: "Yagbe’u Seyon took the throne and worked to stabilize the empire after the Solomonic restoration. He faced increasing pressure from rising Muslim sultanates in the eastern lowlands, beginning a long period of religious and territorial competition in the Horn of Africa for trade routes." },
    { date: "1314", title: "Emperor Amda Seyon I begins reign", desc: "Emperor Amda Seyon I began his reign, which would see Ethiopia become the dominant regional power. He was a brilliant military strategist who expanded the empire's borders through a series of successful campaigns against both pagan and Muslim neighbors in the southern regions." },
    { date: "1320", title: "Victory over Sultanate of Ifat", desc: "Amda Seyon I defeated the Sultanate of Ifat, ensuring Ethiopian control over the vital inland trade routes to the coast. His victories were celebrated in epic Ge'ez poems, which are among the most important historical and literary works of the medieval Ethiopian imperial period." },
    { date: "1332", title: "Conquest of Hadiya and Fatagar", desc: "The Emperor conquered the regions of Hadiya and Fatagar, bringing diverse ethnic groups under the centralized control of the Solomonic state. This expansion increased the empire’s resources and allowed for the spread of Orthodox Christianity into newly integrated territories through the establishment of monasteries." },
    { date: "1344", title: "New monasteries in southern provinces", desc: "New religious centers were founded in the southern provinces to serve as administrative hubs for the expanding empire. These monasteries played a key role in integrating new subjects into the Ethiopian state and preserving the cultural influence of the Christian highland core regions." },
    { date: "1414", title: "Emperor Yeshaq I ascends", desc: "Emperor Yeshaq I took the throne and continued the expansionist policies of his father. He successfully campaigned against the Sultanate of Adal and established new administrative districts to better manage the empire’s growing territory and collect taxes more efficiently from the peripheral regions." },
    { date: "1434", title: "Zara Yaqob begins reign", desc: "Zara Yaqob, one of Ethiopia’s greatest medieval emperors, began his reign. He was a deeply religious and intellectually gifted ruler who sought to unify his empire through strict administrative reforms and the promotion of a standardized form of Ethiopian Orthodox Christianity and law." },
    { date: "1445", title: "Battle of Gomit", desc: "The Battle of Gomit took place, where Zara Yaqob decisively defeated the forces of the Sultanate of Adal. This victory secured the empire's eastern borders for many years and allowed the Emperor to focus on his ambitious internal social and religious reform programs." },
    { date: "1450", title: "Zara Yaqob’s religious reforms", desc: "Zara Yaqob implemented major religious reforms, including the mandatory observation of the Sabbath and the promotion of the cult of the Virgin Mary. He also wrote several theological treatises, establishing himself as both the political and spiritual head of the Ethiopian nation." },
    { date: "1468", title: "Baeda Maryam succeeds Zara Yaqob", desc: "Baeda Maryam succeeded his father and attempted to maintain the centralized authority established by Zara Yaqob. He spent much of his reign traveling across his vast territories to suppress local rebellions and ensure that regional governors remained loyal to the imperial crown in Gondar." },
    { date: "1478", title: "Emperor Eskender ascends as a child", desc: "Emperor Eskender ascended the throne as a child, leading to a period of political instability as various factions of the nobility competed for influence. This era saw the rise of powerful court advisors who often held more real power than the young and inexperienced monarch." },
    { date: "1494", title: "Emperor Na'od takes power", desc: "Emperor Na'od took power and worked to defend the empire against renewed attacks from the Sultanate of Adal. He was known for his piety and his support for Ge'ez literature, continuing the tradition of the Emperor as a patron of the church and the arts." },
    { date: "1508", title: "Lebna Dengel becomes Emperor", desc: "Lebna Dengel became Emperor at a young age, initially overseen by his grandmother, Empress Eleni. His reign began during a time of relative prosperity, but it would eventually face the greatest existential threat in Ethiopian history due to foreign-backed internal and external conflicts." },
    { date: "1520", title: "Portuguese diplomatic mission arrives", desc: "A Portuguese diplomatic mission arrived at the Ethiopian court, marking the first major official contact between Ethiopia and a European power. The mission sought to establish a military alliance against the growing influence of the Ottoman Empire in the Red Sea and Indian Ocean." },
    { date: "1527", title: "Imam Ahmad Gragn launches Jihad", desc: "Imam Ahmad ibn Ibrahim al-Ghazi, also known as Ahmad Gragn, launched a Jihad against the Ethiopian Empire. Armed with Ottoman firearms and supported by a diverse coalition, his forces began a devastating conquest of the Christian highlands that would last for over a decade." },
    { date: "1529", title: "Battle of Shimbra Kure", desc: "The Battle of Shimbra Kure took place, where Ahmad Gragn’s forces decisively defeated the army of Emperor Lebna Dengel. This victory allowed the Adal forces to penetrate deep into the heart of the empire, resulting in the destruction of many ancient churches and monasteries." },
    { date: "1531", title: "Capture of Amba Sel", desc: "Ahmad Gragn’s army captured the strategic royal mountain of Amba Sel, seizing the imperial treasury. For several years, much of the Ethiopian Empire was under the control of the Sultanate of Adal, while the Emperor and his followers lived as fugitives in the mountains." },
    { date: "21 July 1541", title: "Portuguese musketeers arrive", desc: "A small force of Portuguese musketeers led by Cristóvão da Gama arrived in Massawa to assist the Ethiopian resistance. Their advanced firearms and military expertise provided a critical advantage to the Ethiopian forces as they sought to reclaim their territory from the Adal conquerors." },
    { date: "21 February 1543", title: "Battle of Wayna Daga", desc: "The Battle of Wayna Daga occurred, where a combined Ethiopian and Portuguese force finally defeated the army of Ahmad Gragn. The Imam was killed during the battle, leading to the rapid collapse of his forces and the restoration of the Solomonic monarchy’s authority." },
    { date: "1550", title: "Oromo migrations begin", desc: "Massive migrations of the Oromo people into the central and northern highlands began. Driven by internal social pressures and the vacuum left by the recent wars, this movement would eventually reshape the ethnic and social landscape of the entire Ethiopian region for centuries to come." },
    { date: "23 March 1559", title: "Death of Emperor Galawdewos", desc: "Emperor Galawdewos was killed in battle while fighting against the forces of the Sultanate of Harar. His reign had been dedicated to rebuilding the country after the devastation of the wars with Gragn, but his death led to renewed instability and territorial losses." },
    { date: "1563", title: "Sarsa Dengel becomes Emperor", desc: "Sarsa Dengel became Emperor and spent much of his long reign on military campaigns to defend the empire's borders. He was a capable leader who successfully integrated several Oromo groups into his military, using them to help stabilize the state and repel foreign invaders." },
    { date: "1570", title: "Ottomans seize Massawa", desc: "The Ottoman Turks seized the port of Massawa and established a permanent presence on the Red Sea coast. This move cut off Ethiopia’s direct access to international trade and European allies, creating a persistent threat to the nation’s sovereignty and economic development for many years." },
    { date: "1590", title: "Jesuit missionaries gain influence", desc: "Jesuit missionaries began to gain significant influence at the Ethiopian royal court, attempting to convert the leadership to Roman Catholicism. Their presence created deep religious divisions within the country, as the Orthodox Church and traditional nobility fiercely resisted foreign theological and cultural interference." },
    { date: "1604", title: "Deposition of Emperor Za Dengel", desc: "Emperor Za Dengel was deposed and killed after he attempted to implement pro-Catholic reforms in the empire. His short and turbulent reign illustrated the intense attachment of the Ethiopian people to their Orthodox faith and their suspicion of European religious and political motives." },
    { date: "1607", title: "Susenyos I ascends the throne", desc: "Susenyos I ascended the throne and eventually became the only Ethiopian Emperor to officially convert to Roman Catholicism. His decision sparked a series of brutal civil wars as the Orthodox population fought to defend their ancient religious traditions from what they saw as a foreign heresy." },
    { date: "1622", title: "Susenyos proclaims Catholicism as state religion", desc: "Emperor Susenyos officially proclaimed Roman Catholicism as the state religion, leading to widespread rebellion and bloodshed. The conflict nearly destroyed the social fabric of the empire, as families were divided and many of the country’s most powerful lords took up arms against the crown." },
    { date: "14 June 1632", title: "Susenyos abdicates", desc: "After a particularly bloody battle, Susenyos abdicated in favor of his son, Fasilides. Fasilides immediately restored the Ethiopian Orthodox faith as the state religion and expelled the Jesuit missionaries, bringing an end to the period of religious civil war and foreign Catholic influence." },
    { date: "1636", title: "Fasilides founds Gondar", desc: "Emperor Fasilides founded the city of Gondar as the permanent capital of the empire. This ended the tradition of mobile royal camps and began an era of architectural and cultural flowering known as the Gondarine period, characterized by the construction of massive stone castles and palaces." },
    { date: "1650", title: "Completion of Fasil Ghebbi", desc: "The construction of the Fasil Ghebbi castle complex in Gondar was largely completed. These unique structures blended Ethiopian, Indian, and Portuguese architectural elements, reflecting the empire's cosmopolitan connections and the renewed power and stability of the Solomonic monarchy after the religious wars of the past." },
    { date: "1667", title: "Yohannes I succeeds Fasilides", desc: "Yohannes I succeeded Fasilides and worked to further consolidate the Gondarine state. He enacted laws to prevent religious conflict by segregating different faith groups, attempting to maintain the hard-won peace and stability that had been established by his father after the expulsion of the Jesuits." },
    { date: "1682", title: "Iyasu I (the Great) begins reign", desc: "Iyasu I, known as Iyasu the Great, began a long and prosperous reign. He was a brilliant military leader and a reformer who updated the legal and administrative systems of the empire, bringing Gondar to the height of its political, economic, and cultural influence in Africa." },
    { date: "1700", title: "Iyasu I’s military campaigns", desc: "Emperor Iyasu I conducted several successful military campaigns to reassert imperial authority over distant provinces. His reign is remembered as a golden age of justice and peace, during which Gondar became a major center for religious learning, artistic achievement, and international trade in the region." },
    { date: "13 October 1706", title: "Assassination of Iyasu the Great", desc: "Iyasu the Great was assassinated by his son, Tekle Haymanot I, leading to a period of political chaos. This act of parricide ended the stable era of the Gondarine monarchy and began a series of palace coups and increasing instability within the imperial government." },
    { date: "1708", title: "Emperor Tewoflos takes the throne", desc: "Emperor Tewoflos took the throne and attempted to restore order after the violence following Iyasu’s death. However, the power of regional lords continued to grow, as the central authority of the Emperor in Gondar began to slowly weaken in the face of provincial defiance and rivalries." },
    { date: "1716", title: "Bakaffa becomes Emperor", desc: "Bakaffa became Emperor and used a ruthless network of spies to suppress his rivals and maintain control. Despite his harsh methods, his reign provided a period of relative stability and saw the construction of several new palaces and churches that added to the grandeur of Gondar." },
    { date: "1721", title: "Empress Mentewab exerts influence", desc: "Empress Mentewab began to exert significant influence at court, eventually acting as regent for her son and grandson. She was a major patron of the arts and built the beautiful palace complex at Qusquam, which became a center for religious study and cultural life in Gondar." },
    { date: "1730", title: "Iyasu II succeeds Bakaffa", desc: "Iyasu II succeeded his father Bakaffa, but real power was often held by his mother, Mentewab. His reign saw the beginning of significant ethnic tensions within the military and the court, as different groups competed for influence over the increasingly weakened central imperial authority." },
    { date: "1755", title: "Iyoas I ascends the throne", desc: "Iyoas I ascended the throne, and the influence of his Oromo relatives became dominant in the capital. This sparked a major backlash from the traditional Amhara nobility, leading to a complete breakdown of central control and the beginning of a period of total political fragmentation." },
    { date: "14 May 1769", title: "Beginning of Zemene Mesafint", desc: "Ras Mikael Sehul of Tigray entered Gondar and deposed the Emperor, marking the beginning of the Zemene Mesafint or \"Era of the Princes.\" During this time, the Emperors became mere figureheads with no real power, while regional lords fought for dominance over the country." },
    { date: "1770", title: "James Bruce arrives in Gondar", desc: "The Scottish explorer James Bruce arrived in Gondar, where he lived for several years documenting Ethiopian customs and searching for the source of the Blue Nile. His later writings provided Europe with its first detailed, though often exaggerated, account of Ethiopia’s unique history and culture." },
    { date: "1780", title: "Constant provincial wars", desc: "Civil wars between regional lords became constant as different factions fought for the title of Ras Bitwoded to control the figurehead Emperor. The country remained deeply divided for decades, with the central government in Gondar unable to exert any authority beyond the city’s immediate surroundings." },
    { date: "1800", title: "Height of the Era of the Princes", desc: "The Era of the Princes reached its height, with Ethiopia effectively functioning as a collection of independent states. Despite the political chaos, the Orthodox Church remained the only institution that maintained a sense of national unity and a common cultural identity across the fragmented highland regions." },
    { date: "1813", title: "Sahle Selassie becomes Negus of Shewa", desc: "Sahle Selassie became the Negus of Shewa, a southern province that remained relatively stable and prosperous during the Era of the Princes. He established independent diplomatic and trade contacts with Britain and France, laying the groundwork for Shewa’s future role in unifying the modern Ethiopian state." },
    { date: "1830", title: "European explorers visit regional courts", desc: "Several European explorers and missionaries began to visit the regional courts of Ethiopia, bringing news of modern technology and weaponry. Regional leaders became increasingly interested in acquiring foreign firearms to gain an advantage over their rivals in the ongoing struggle for dominance in the highlands." },
    { date: "1840", title: "Wube Haile Mariam emerges in Tigray", desc: "Wube Haile Mariam of Tigray emerged as one of the most powerful lords in northern Ethiopia. He sought to unify the northern provinces and even attempted to secure a crown from the church, but he was eventually challenged by a rising military leader named Kassa Hailu." },
    { date: "27 November 1852", title: "Battle of Gur Amba", desc: "Kassa Hailu defeated the forces of the Governor of Gojjam at the Battle of Gur Amba. This was the first in a series of major victories that would eventually allow him to end the Era of the Princes and unify the fragmented regions under a single crown." },
    { date: "29 June 1853", title: "Battle of Ayshal", desc: "Kassa Hailu defeated the combined forces of the regional lords at the Battle of Ayshal. This decisive victory effectively ended the dominance of the Yejju Oromo lords in Gondar and cleared the path for Kassa to claim the imperial throne and begin his reforms." },
    { date: "11 February 1855", title: "Coronation of Tewodros II", desc: "Kassa Hailu was crowned Emperor Tewodros II at the church of Derasge Maryam. He chose the name Tewodros based on a prophecy that a king with that name would restore Ethiopia to its former greatness and capture Jerusalem, ending the period of national division." },
    { date: "1860", title: "Tewodros II establishes capital at Maqdala", desc: "Tewodros II established his capital at the mountain fortress of Maqdala and began ambitious modernization reforms. He sought to centralize tax collection and create a professional national army, but he faced intense resistance from local lords and the church hierarchy who opposed his radical changes." },
    { date: "1864", title: "Imprisonment of British officials", desc: "Tewodros II imprisoned several British officials and missionaries after his diplomatic letters to Queen Victoria went unanswered. This crisis eventually led to a massive British military expedition that would prove fatal for the Emperor’s ambitions and mark a turning point in Ethiopia’s relations with European powers." },
    { date: "1867", title: "Napier Expedition launched", desc: "The British government launched the Napier Expedition, a massive military force sent to rescue the hostages at Maqdala. The expedition involved thirteen thousand soldiers and utilized advanced technology like the telegraph and portable railways, demonstrating the vast industrial and military power of the British Empire at the time." },
    { date: "13 April 1868", title: "Death of Tewodros II", desc: "As British forces stormed the fortress of Maqdala, Tewodros II committed suicide rather than surrender to the invaders. The British rescued the captives and looted the fortress of its many precious Ethiopian manuscripts and artifacts before withdrawing from the country and leaving it in political turmoil." },
    { date: "11 July 1871", title: "Kassa Mercha defeats rival", desc: "After a period of internal struggle following the death of Tewodros II, Kassa Mercha of Tigray defeated his main rival, Tekle Giyorgis II. This victory allowed him to claim the imperial throne and begin his own effort to unify and defend the Ethiopian state from foreign threats." },
    { date: "21 January 1872", title: "Coronation of Yohannes IV", desc: "Kassa Mercha was crowned Emperor Yohannes IV at the holy city of Aksum. Unlike his predecessor, Yohannes sought to rule through a more decentralized federal system, allowing regional lords to maintain their power as long as they recognized his ultimate sovereignty and paid annual tribute." },
    { date: "16 November 1875", title: "Battle of Gundet", desc: "Ethiopian forces under Yohannes IV decisively defeated an invading Egyptian army at the Battle of Gundet. The Egyptians, who were seeking to control the Blue Nile and the Red Sea coast, were humiliated by the well-organized and highly motivated Ethiopian defense of their highland territory." },
    { date: "9 March 1876", title: "Battle of Gura", desc: "The Battle of Gura took place, where Yohannes IV once again defeated a much larger Egyptian force. These victories secured Ethiopia’s northern borders and demonstrated the effectiveness of the modern firearms the Emperor had carefully acquired from Europe to protect the nation from external colonial expansion." },
    { date: "1882", title: "Treaty of Boru Meda", desc: "The Treaty of Boru Meda was signed, in which Yohannes IV and Menelik of Shewa agreed to respect each other's spheres of influence. Menelik recognized Yohannes as Emperor, while Yohannes officially recognized Menelik as his designated successor, ensuring a stable transition of power for the unified state." },
    { date: "26 January 1887", title: "Battle of Dogali", desc: "Ras Alula Engida, the top general of Yohannes IV, defeated an invading Italian force at the Battle of Dogali. This victory temporarily delayed Italian colonial expansion into the Ethiopian highlands but led to an increased Italian military presence along the Red Sea coast in the future." },
    { date: "10 March 1889", title: "Death of Yohannes IV", desc: "Emperor Yohannes IV was killed during the Battle of Metemma while fighting against the Mahdist forces of Sudan. Although the Ethiopian army won the battle, the loss of their Emperor led to immediate political uncertainty and the rapid rise of Menelik II to the throne." },
    { date: "2 May 1889", title: "Treaty of Wuchale", desc: "Emperor Menelik II signed the Treaty of Wuchale with Italy, which initially seemed to establish a period of peace and cooperation. However, a discrepancy between the Amharic and Italian versions of the treaty regarding Ethiopia’s sovereignty would eventually lead to a major war between the nations." },
    { date: "3 November 1889", title: "Coronation of Menelik II", desc: "Menelik II was officially crowned Emperor of Ethiopia at the city of Entoto. Alongside his influential wife, Empress Taytu Betul, he began an intensive program of modernization and territorial expansion that would ultimately define the modern borders of the Ethiopian state we know today." },
    { date: "1 January 1890", title: "Italy proclaims Colony of Eritrea", desc: "Italy officially proclaimed the establishment of its colony of Eritrea. This move formalized the Italian presence on the Red Sea coast, creating a permanent geopolitical challenge for Menelik II as he worked to maintain Ethiopia’s territorial integrity against encroaching European colonial powers." },
    { date: "9 March 1894", title: "Railway concession granted", desc: "Emperor Menelik II granted a formal concession for the construction of a railway connecting Djibouti to Addis Ababa. This massive infrastructure project was designed to bypass coastal blockades and provide landlocked Ethiopia with a reliable, modern link to international markets and global trade networks." },
    { date: "17 September 1895", title: "War with Italy begins", desc: "War broke out between Ethiopia and Italy after Menelik II formally denounced the Treaty of Wuchale. The Emperor issued a national mobilization order, calling on all Ethiopians to unite and defend their ancestral lands against the advancing Italian colonial forces in the north." },
    { date: "7 December 1895", title: "Battle of Amba Alagi", desc: "Ethiopian forces under the command of Ras Makonnen achieved a significant victory at the Battle of Amba Alagi. This early success forced the Italian military to realize they were not fighting a disorganized group, but a disciplined and well-equipped national army determined to win." },
    { date: "1 March 1896", title: "Battle of Adwa", desc: "The Battle of Adwa took place, where Menelik II’s unified army crushed the Italian forces. This historic victory ensured Ethiopia’s independence during the \"Scramble for Africa\" and turned the nation into a global symbol of Black resistance and pride against white supremacy." },
    { date: "26 October 1896", title: "Treaty of Addis Ababa", desc: "The Treaty of Addis Ababa was signed, in which Italy officially recognized the absolute independence of Ethiopia. This diplomatic triumph secured Menelik II’s legacy and forced European powers to treat Ethiopia as a sovereign equal on the international political and diplomatic stage." },
    { date: "14 May 1897", title: "Border treaty with Britain", desc: "Ethiopia and Britain signed a treaty defining the border between Ethiopia and British Somaliland. Menelik II used his post-Adwa leverage to negotiate favorable terms, ensuring that the empire's territorial claims were internationally recognized and respected by the neighboring colonial administrative powers." },
    { date: "10 November 1900", title: "Modernization of Addis Ababa", desc: "The city of Addis Ababa began to modernize rapidly with the introduction of the first telephone and telegraph lines. These technological advancements allowed Menelik II to communicate more effectively with provincial governors, strengthening the central government’s control over the diverse regions of the empire." },
    { date: "27 December 1903", title: "First American diplomatic mission", desc: "The first official American diplomatic mission arrived in Ethiopia to establish formal trade relations. This visit resulted in a commercial treaty that opened up new markets for Ethiopian coffee and hides, diversifying the nation’s economic partnerships beyond the traditional European colonial neighboring powers." },
    { date: "15 February 1905", title: "Bank of Abyssinia established", desc: "The Bank of Abyssinia was established by royal decree, marking the birth of modern banking in the country. This institution provided the financial stability needed for large-scale development projects and helped transition the national economy toward a more modern, globally integrated financial system." },
    { date: "13 December 1906", title: "Tripartite Treaty signed", desc: "Britain, France, and Italy signed the Tripartite Treaty without Ethiopia’s consent. The agreement aimed to divide the country into spheres of influence, but Menelik II firmly rejected its validity, asserting that only Ethiopians had the right to determine the future of their land." },
    { date: "26 October 1907", title: "First cabinet of ministers", desc: "Menelik II established Ethiopia’s first cabinet of ministers to assist in national administration. This reform was intended to create a more stable and professional government structure that could continue his modernization efforts even after he was no longer able to lead the nation." },
    { date: "18 May 1908", title: "Lij Iyasu designated heir", desc: "Menelik II officially designated his grandson, Lij Iyasu, as the heir to the imperial throne. This decision was made as the Emperor’s health continued to fail, sparking a period of intense political maneuvering among the various noble factions within the royal court." },
    { date: "12 December 1913", title: "Death of Menelik II", desc: "Emperor Menelik II died after a long illness, though his passing was kept secret for several weeks. He is remembered as a visionary leader who modernized the state, expanded its borders, and successfully defended its independence against the forces of European colonialism." },
    { date: "1 February 1914", title: "Lij Iyasu begins rule", desc: "Lij Iyasu began his reign as the uncrowned ruler of Ethiopia. His attempts to integrate the Muslim populations of the periphery into the central political structure alienated the traditional Christian elite, leading to growing tensions between the young ruler and the established noble classes." },
    { date: "27 September 1916", title: "Deposition of Lij Iyasu", desc: "A council of nobles and church leaders officially deposed Lij Iyasu, accusing him of abandoning the Orthodox faith. This political move led to a brief civil war, which ended with the defeat of Iyasu’s forces and the installation of a new imperial leadership." },
    { date: "11 February 1917", title: "Zewditu crowned Empress", desc: "Zewditu, the daughter of Menelik II, was crowned Empress, with Ras Tafari Makonnen named as the heir and regent. This dual leadership was a compromise meant to satisfy both the conservative traditionalists and the younger generation of reform-minded Ethiopians seeking modern change." },
    { date: "7 June 1917", title: "Djibouti railway reaches Addis Ababa", desc: "The railway from Djibouti finally reached Addis Ababa, transforming the capital into a major commercial hub. This connection to the sea dramatically lowered the cost of imports and exports, fueling a period of economic growth and increased interaction with the wider world." },
    { date: "28 September 1923", title: "Ethiopia joins League of Nations", desc: "Ethiopia was officially admitted to the League of Nations, becoming the first independent African state to join. This achievement was a major diplomatic victory for Ras Tafari, who sought to use international law as a shield against the persistent threats of European colonialism." },
    { date: "31 March 1924", title: "Decree for gradual abolition of slavery", desc: "Ras Tafari issued a decree for the gradual abolition of slavery across the empire. While the practice took years to fully disappear, this decree was a vital step toward modernizing Ethiopia’s social structure and aligning its legal system with international human rights standards." },
    { date: "7 October 1928", title: "Ras Tafari crowned Negus", desc: "Ras Tafari Makonnen was crowned Negus (King), further consolidating his power over the central government. This title gave him direct control over the military and administrative systems, effectively making him the most powerful figure in the country despite the presence of the Empress." },
    { date: "2 April 1930", title: "Death of Empress Zewditu", desc: "Empress Zewditu died after a period of poor health and political stress. Her passing ended the period of dual rule and cleared the way for Ras Tafari to assume full imperial authority as the undisputed leader of the Ethiopian people and the state." },
    { date: "2 November 1930", title: "Coronation of Haile Selassie I", desc: "Ras Tafari was crowned Emperor Haile Selassie I in a spectacular ceremony in Addis Ababa. He took the titles \"King of Kings\" and \"Conquering Lion of Judah,\" signaling his intent to lead Ethiopia into a new era of centralized power and rapid modernization." },
    { date: "16 July 1931", title: "First written constitution", desc: "Haile Selassie I introduced Ethiopia’s first written constitution, creating a bicameral parliament. Although it kept ultimate power in the Emperor’s hands, the document provided a legal framework for a more modern, centralized administration and a systematic approach to governing the diverse nation." },
    { date: "5 December 1934", title: "Walwal Incident", desc: "The Walwal Incident occurred, a border clash between Ethiopian and Italian forces in the Ogaden. Fascist Italy used this skirmish as a pretext for war, testing the League of Nations' commitment to protecting its members from unprovoked aggression by more powerful nations." },
    { date: "3 October 1935", title: "Italian invasion", desc: "Fascist Italy invaded Ethiopia, using advanced tanks, aircraft, and illegal chemical weapons against the Ethiopian army. Despite being outmatched in technology, the Ethiopian forces fought bravely, defending their sovereignty in a conflict that captured the attention and sympathy of the entire world." },
    { date: "5 May 1936", title: "Italians enter Addis Ababa", desc: "Italian forces entered Addis Ababa, and Haile Selassie I went into exile to plead Ethiopia’s case before the League of Nations. While the Italians occupied the major cities, a fierce guerrilla resistance movement known as the Arbegnoch continued to fight in the countryside." },
    { date: "19 February 1937", title: "Yekatit 12 Massacre", desc: "Following a failed attempt on the life of Marshal Graziani, Italian soldiers carried out the Yekatit 12 massacre. Thousands of innocent Ethiopians were killed in Addis Ababa, an atrocity that hardened the resolve of the resistance and turned international opinion further against Italy." },
    { date: "5 May 1941", title: "Haile Selassie returns", desc: "Haile Selassie I returned to Addis Ababa following the defeat of Italian forces by Ethiopian patriots and Allied troops. This restoration of independence was a major milestone, marking the end of the five-year occupation and the beginning of the nation’s post-war recovery." },
    { date: "26 August 1942", title: "Final abolition of slavery", desc: "The Emperor issued a final and absolute decree abolishing the institution of slavery. This law carried strict penalties for violators, successfully ending the practice and demonstrating Ethiopia’s commitment to modern social justice and the dignity of all its citizens regardless of their background." },
    { date: "10 September 1943", title: "Weyane Rebellion", desc: "The Weyane Rebellion broke out in Tigray against the centralizing policies of the post-war government. The uprising was eventually suppressed with British air support, highlighting the internal challenges the Emperor faced in maintaining national unity after the disruption of the Italian occupation." },
    { date: "24 October 1945", title: "Ethiopia joins United Nations", desc: "Ethiopia became a founding member of the United Nations, signaling its return to the global diplomatic stage. Having seen the failure of the League of Nations, Haile Selassie was a vocal supporter of a stronger international body to protect smaller and weaker states." },
    { date: "23 July 1947", title: "Ethiopian dollar introduced", desc: "The Ethiopian government introduced the Ethiopian dollar as the official national currency. This move helped stabilize the economy and asserted the nation's financial independence, replacing the Maria Theresa thaler and other foreign currencies that had circulated in the country for decades." },
    { date: "2 December 1950", title: "UN votes to federate Eritrea", desc: "The United Nations General Assembly voted to federate Eritrea with Ethiopia as an autonomous unit. This decision was a compromise intended to address Ethiopia’s need for Red Sea access while recognizing Eritrea’s distinct political and social identity developed during the colonial period." },
    { date: "11 September 1952", title: "Federation begins", desc: "The Federation of Ethiopia and Eritrea officially began, with the Emperor signing the Federal Act. While initially promising, tensions soon developed as the imperial government began to systematically erode Eritrea’s autonomy, leading to growing political dissatisfaction and calls for independence in the region." },
    { date: "14 May 1954", title: "Mutual defense treaty with USA", desc: "Ethiopia and the United States signed a mutual defense treaty, leading to the expansion of the Kagnew Station in Asmara. This partnership made Ethiopia a key Cold War ally for the West, providing the Emperor with significant military and economic aid to modernize the country." },
    { date: "4 November 1955", title: "Revised constitution", desc: "A revised constitution was promulgated to mark the Emperor’s silver jubilee. It introduced universal suffrage for the lower house of parliament but ultimately reaffirmed the Emperor’s absolute power, reflecting the ongoing struggle between traditional autocracy and the growing demands for modern democracy." },
    { date: "25 May 1963", title: "OAU founded in Addis Ababa", desc: "The Organization of African Unity was founded in Addis Ababa, with Haile Selassie I serving as its first chairman. This event cemented the city’s status as the diplomatic capital of the continent and celebrated Ethiopia’s role as an inspiration for African independence movements." },
    { date: "13 December 1960", title: "Imperial Guard coup attempt", desc: "Members of the Imperial Guard launched a coup attempt while the Emperor was away in Brazil. Although the coup was crushed, it signaled deep-seated frustration among the educated elite and military officers regarding the slow pace of political and social reform in the country." },
    { date: "1 September 1961", title: "Eritrean War of Independence begins", desc: "The Eritrean War of Independence began as Hamid Idris Awate fired the first shots against Ethiopian forces. This conflict would drain Ethiopia’s resources for the next three decades, becoming the longest-running civil war in African history and fundamentally shaping the nation’s future politics." },
    { date: "24 May 1967", title: "Border war with Somalia", desc: "A brief but intense border war occurred between Ethiopia and Somalia over the disputed Ogaden region. The conflict highlighted the persistent ethnic and territorial tensions in the Horn of Africa, which would continue to plague regional relations for the remainder of the century." },
    { date: "29 December 1969", title: "Student protests radicalize", desc: "Security forces killed several students during protests in Addis Ababa, radicalizing the youth movement. The slogan \"Land to the Tiller\" became a rallying cry for students demanding the end of the feudal land tenure system and more equitable distribution of the nation's resources." },
    { date: "8 May 1972", title: "Devastating famine begins", desc: "A devastating famine began in the northern provinces, which the imperial government initially tried to ignore and hide. The eventual discovery of the crisis by the international media caused a massive blow to the Emperor’s reputation and fueled popular anger against his regime." },
    { date: "18 February 1974", title: "Beginning of the Ethiopian Revolution", desc: "Widespread strikes and mutinies broke out across the country as inflation and the famine crisis reached a breaking point. This period of social unrest marked the beginning of the Ethiopian Revolution, as various groups called for the complete dismantling of the imperial system." },
    { date: "12 September 1974", title: "Haile Selassie deposed", desc: "Emperor Haile Selassie I was officially deposed by the Derg, a committee of low-ranking military officers. This event ended the Solomonic Dynasty's centuries-old rule and replaced the monarchy with a provisional military government that would soon adopt a radical Marxist-Leninist ideology." },
    { date: "4 March 1975", title: "Radical land reform decree", desc: "The Derg issued a sweeping land reform decree, nationalizing all rural land and abolishing the feudal tenancy system. While popular with many peasants, the reform was implemented through violence and created significant economic disruption, leading to long-term food security challenges for the nation." },
    { date: "27 August 1975", title: "Death of Haile Selassie I", desc: "Former Emperor Haile Selassie I died while under house arrest in his palace. The official report claimed natural causes, but many believe he was assassinated by the Derg to remove the last living symbol of the old order and prevent any royalist counter-revolution." },
    { date: "3 February 1977", title: "Mengistu seizes absolute power", desc: "Mengistu Haile Mariam seized absolute power within the Derg after a violent shootout at the palace. He launched the \"Red Terror\" campaign, a period of state-sponsored mass killings designed to eliminate his political rivals and consolidate his control over the revolutionary government." },
    { date: "13 July 1977", title: "Somalia invades Ogaden", desc: "Somalia launched a full-scale invasion of the Ogaden, attempting to annex the region while Ethiopia was in chaos. The ensuing war became a major Cold War flashpoint, as the Soviet Union and Cuba intervened on the side of Ethiopia to repel the Somali forces." },
    { date: "5 March 1978", title: "Ethiopia defeats Somali army", desc: "With the help of Cuban troops and Soviet military equipment, Ethiopia decisively defeated the Somali army. While the victory secured the border, the war left the country heavily dependent on the Eastern Bloc and further militarized the Ethiopian state under Mengistu’s autocratic rule." },
    { date: "1 September 1984", title: "Workers' Party established", desc: "The Workers' Party of Ethiopia was officially established as the only legal political party in the country. This move formalized Ethiopia’s transition into a one-party communist state, with Mengistu serving as both the head of the party and the head of the state." },
    { date: "13 July 1985", title: "Live Aid concert", desc: "The \"Live Aid\" concert was held to raise funds for the catastrophic famine in Ethiopia. While the event brought much-needed humanitarian aid, it also highlighted the failure of the Derg’s economic policies and the impact of the ongoing civil wars in the north." },
    { date: "22 February 1987", title: "New constitution adopted", desc: "A new constitution was adopted, establishing the People's Democratic Republic of Ethiopia. Mengistu was elected president, but the change was largely symbolic as the military continued to hold all real power and the civil wars in Eritrea and Tigray intensified across the country." },
    { date: "17 March 1988", title: "Defeat at Battle of Afabet", desc: "The Ethiopian army suffered a crushing defeat at the Battle of Afabet against the Eritrean People's Liberation Front. This loss was a turning point in the war, signaling that the Derg was losing control of the north and that its military collapse was becoming inevitable." },
    { date: "16 May 1989", title: "Failed coup against Mengistu", desc: "A group of high-ranking military officers attempted a coup against Mengistu while he was out of the country. The coup failed, and Mengistu responded with a brutal purge of the officer corps, further weakening the army’s ability to defend the government against rebel forces." },
    { date: "21 May 1991", title: "Mengistu flees", desc: "As rebel forces from the EPRDF and EPLF closed in on Addis Ababa, Mengistu Haile Mariam fled the country to Zimbabwe. His departure marked the end of seventeen years of brutal military rule and cleared the way for a new political era in Ethiopia." },
    { date: "28 May 1991", title: "EPRDF enters Addis Ababa", desc: "The EPRDF, led by Meles Zenawi, entered Addis Ababa and established a transitional government. They promised to replace the centralized military state with a new system of ethnic federalism, allowing for greater regional autonomy and the democratic representation of all ethnic groups." },
    { date: "24 May 1993", title: "Eritrea declares independence", desc: "Eritrea officially declared its independence following a UN-monitored referendum. Ethiopia recognized the new state, becoming a landlocked nation, but the two countries initially maintained close economic and political ties under their respective former rebel leaders, Meles Zenawi and Isaias Afwerki." },
    { date: "8 December 1994", title: "New constitution adopted", desc: "A new constitution was adopted, establishing the Federal Democratic Republic of Ethiopia. The document introduced a system of ethnic federalism, dividing the country into regional states based on language, a move intended to resolve long-standing ethnic grievances but also creating new political tensions." },
    { date: "21 August 1995", title: "FDRE inaugurated", desc: "The FDRE was officially inaugurated, and Meles Zenawi was sworn in as Prime Minister. The new government focused on a \"developmental state\" model, emphasizing state-led economic growth and rural development to lift millions of Ethiopians out of extreme poverty and hunger." },
    { date: "6 May 1998", title: "Border dispute escalates into war", desc: "A border dispute at the town of Badme ignited a full-scale war between Ethiopia and Eritrea. The conflict was devastating for both nations, resulting in tens of thousands of deaths and a total breakdown in diplomatic relations that would last for the next two decades." },
    { date: "12 December 2000", title: "Algiers Agreement signed", desc: "The Algiers Agreement was signed, officially ending the border war with Eritrea. While the fighting stopped, the refusal of Ethiopia to accept the subsequent boundary commission's ruling on Badme led to a state of \"no-war, no-peace\" that stunted regional development for years." },
    { date: "15 May 2005", title: "Disputed elections", desc: "Ethiopia held its most competitive elections to date, but the results were disputed by the opposition. Massive protests in Addis Ababa were met with a violent government crackdown, leading to the arrest of thousands and a significant narrowing of the country’s political space." },
    { date: "24 December 2006", title: "Intervention in Somalia", desc: "Ethiopia launched a military intervention in Somalia to oust the Union of Islamic Courts and protect the transitional government. The intervention succeeded in the short term but led to a long-term military presence that became a source of regional tension and domestic criticism." },
    { date: "12 September 2007", title: "Ethiopian Millennium", desc: "Ethiopia celebrated its unique Millennium according to the Julian calendar. The government used the occasion to promote a narrative of \"Ethiopian Renaissance,\" highlighting the country’s rapid economic growth and its emergence as a major player in African and global diplomatic affairs." },
    { date: "2 April 2011", title: "GERD construction begins", desc: "Prime Minister Meles Zenawi officially launched the construction of the Grand Ethiopian Renaissance Dam on the Blue Nile. The project became a central pillar of national development and a major source of tension with Egypt over water rights and regional influence in the Nile Basin." },
    { date: "20 August 2012", title: "Death of Meles Zenawi", desc: "Prime Minister Meles Zenawi died after a long illness. He had ruled Ethiopia for twenty-one years, overseeing significant economic progress but also leaving a legacy of political repression and ethnic division that would challenge his successors in the years to come for the nation." },
    { date: "21 September 2012", title: "Hailemariam Desalegn sworn in", desc: "Hailemariam Desalegn was sworn in as Prime Minister, marking the first peaceful transition of power in modern Ethiopian history. He attempted to maintain Meles’s policies but faced growing internal dissent within the ruling coalition and rising popular protests across the country’s largest regional states." },
    { date: "25 May 2015", title: "100% EPRDF election victory", desc: "The ruling EPRDF claimed to win 100% of the seats in the national parliament during the general elections. This result was widely criticized by international observers as a sign of the total closure of democratic space and the lack of a viable political opposition." },
    { date: "18 October 2016", title: "State of emergency declared", desc: "The government declared a state of emergency following months of violent anti-government protests in the Oromia and Amhara regions. The unrest was driven by grievances over land rights, political marginalization, and the dominance of the Tigrayan elite within the ruling coalition’s leadership." },
    { date: "15 February 2018", title: "Hailemariam Desalegn resigns", desc: "Prime Minister Hailemariam Desalegn resigned, stating he wanted to clear the path for reforms. His departure followed years of protests and signaled a deep crisis within the EPRDF, leading to the selection of a new leader to save the party and the nation." },
    { date: "2 April 2018", title: "Abiy Ahmed sworn in", desc: "Abiy Ahmed was sworn in as Prime Minister, promising a new era of democracy and national unity. He quickly moved to release political prisoners, end the state of emergency, and reach out to the exiled opposition, sparking a wave of optimism known as \"Abiy-mania.\"" },
    { date: "9 July 2018", title: "Historic peace with Eritrea", desc: "Abiy Ahmed and Isaias Afwerki signed a historic peace declaration in Asmara, ending twenty years of hostility. The reopening of the border and the restoration of flights and diplomatic ties were celebrated as a major breakthrough for peace in the strategic Horn of Africa." },
    { date: "11 October 2019", title: "Nobel Peace Prize", desc: "Abiy Ahmed was awarded the Nobel Peace Prize for his efforts to achieve peace with Eritrea and his work as a regional mediator. However, the prize came as internal ethnic tensions in Ethiopia were beginning to rise, leading to increasing displacement and communal violence." },
    { date: "1 December 2019", title: "Prosperity Party formed", desc: "The Prosperity Party was formed as a merger of the ethnic-based parties of the EPRDF, excluding the TPLF. This move aimed to move Ethiopia away from ethnic federalism toward a more unified national politics, but it deepened the rift between the federal government and Tigray." },
    { date: "4 November 2020", title: "War in Tigray begins", desc: "War broke out in Tigray after the TPLF attacked a federal military base. The conflict quickly escalated into a brutal civil war involving the Ethiopian army, regional militias, and Eritrean forces, leading to a massive humanitarian crisis and widespread reports of human rights abuses." },
    { date: "21 June 2021", title: "General elections held", desc: "Ethiopia held general elections despite the ongoing war in the north and a boycott by several opposition parties. Abiy Ahmed’s Prosperity Party won a landslide victory, providing him with a formal mandate to continue his policies and lead the country through the crisis." },
    { date: "19 July 2021", title: "Second filling of GERD", desc: "The second filling of the Grand Ethiopian Renaissance Dam was completed during the rainy season. This achievement was celebrated nationally as a major step toward energy independence, despite continued diplomatic friction with Egypt and Sudan over the management of the Nile River’s waters." },
    { date: "2 November 2022", title: "Permanent cessation of hostilities", desc: "The Ethiopian government and the TPLF signed a permanent cessation of hostilities agreement in South Africa. The deal, brokered by the African Union, brought an end to two years of devastating fighting and established a roadmap for the restoration of services and humanitarian aid." },
    { date: "1 January 2024", title: "MoU with Somaliland", desc: "Ethiopia signed a controversial memorandum of understanding with Somaliland to gain access to a naval base on the Red Sea. The deal sparked a major diplomatic row with the Somali government, which viewed the agreement as a violation of its national sovereignty and territorial integrity." },
    { date: "29 July 2024", title: "Market-based exchange rate", desc: "Ethiopia moved to a market-based exchange rate system, leading to a significant devaluation of the Birr. This bold economic reform was backed by the IMF and World Bank to attract investment and stabilize the economy, though it caused immediate spikes in inflation." }
  ];

  return (
    <section className="relative py-80 bg-dark-900 text-white overflow-hidden">
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="text-center text-yellow-300 text-sm font-medium tracking-[3px] mb-10">
          SCROLL SIDEWAYS → 10,000+ YEARS OF ETHIOPIAN HISTORY
        </div>

        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-yellow-primary z-0" />

          <div
            ref={scrollRef}
            className="flex items-center gap-28 overflow-x-auto pb-20 snap-x snap-mandatory scroll-smooth scrollbar-hide relative z-10"
          >
            {historyEvents.map((event, index) => {
              const isAbove = index % 2 === 0;
              return (
                <div key={index} className="flex-shrink-0 flex flex-col items-center w-[400px] min-w-[400px]">
                  {isAbove && (
                    <>
                      <div className="text-center mb-12">
                        <h3 className="text-white text-lg font-semibold leading-tight mb-3">{event.title}</h3>
                        <p className="text-stone-300 text-xs leading-relaxed max-w-[340px]">{event.desc}</p>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-px h-14 bg-yellow-primary/70" />
                        <div className="text-yellow-primary font-semibold text-base tracking-tight py-2 px-4 bg-dark-900 border border-yellow-primary/30 rounded-full">
                          {event.date}
                        </div>
                        <div className="w-px h-14 bg-yellow-primary/70" />
                      </div>
                    </>
                  )}

                  <div className="relative z-20 w-6 h-6 bg-yellow-primary rounded-full border-[6px] border-dark-900 shadow-md flex-shrink-0" />

                  {!isAbove && (
                    <>
                      <div className="flex flex-col items-center">
                        <div className="w-px h-14 bg-yellow-primary/70" />
                        <div className="text-yellow-primary font-semibold text-base tracking-tight py-2 px-4 bg-dark-900 border border-yellow-primary/30 rounded-full">
                          {event.date}
                        </div>
                        <div className="w-px h-14 bg-yellow-primary/70" />
                      </div>
                      <div className="text-center mt-12">
                        <h3 className="text-white text-lg font-semibold leading-tight mb-3">{event.title}</h3>
                        <p className="text-stone-300 text-xs leading-relaxed max-w-[340px]">{event.desc}</p>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex justify-center items-center gap-3 text-yellow-300 text-sm font-medium tracking-widest mt-10">
          <div className="flex-1 h-px bg-yellow-300/40 max-w-[120px]" />
          SCROLL SIDEWAYS TO EXPLORE ETHIOPIA'S EPIC PAST
          <div className="flex-1 h-px bg-yellow-300/40 max-w-[120px]" />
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