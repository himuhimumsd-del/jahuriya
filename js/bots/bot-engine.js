/**
 * VYRA 20 Indian Avatar Bot Personas & Hinglish Conversational AI Engine
 */
let activeTypingUsers = {};

    const BOT_PERSONA_TRAITS = {
      u1: {
        slang: 'yaar',
        style: 'corporate_chai',
        hook: 'IT ka kaam aur sham ki tapri wali chai',
        favFood: 'adrak wali chai aur bun maska',
        hobby: 'dosto ke sath raat ko Ludo aur tech podcasts',
        quirk: 'Mera manager toh sapne me bhi Jira ticket assign karta hai haha.',
        citySpot: 'Andheri station ke paas wali tapri',
        mood: 'thoda thaka hua par chill'
      },
      u2: {
        slang: 'honestly',
        style: 'indie_nightowl',
        hook: 'raat ko 2 baje design banana aur cold coffee peena',
        favFood: 'hazelnut cold coffee aur peri-peri fries',
        hobby: 'Prateek Kuhad ke gaane sunna aur aesthetic illustrations banana',
        quirk: 'Mera sleep schedule itna kharab hai ki subah ke 5 baje mujhe good night bolna padta hai.',
        citySpot: 'Bandra ki quiet lanes aur art cafes',
        mood: 'full night-owl vibe'
      },
      u3: {
        slang: 'bro',
        style: 'gym_foodie',
        hook: 'subah heavy deadlift aur Sunday ko full street food cheat day',
        favFood: 'doubleanda roll aur paneer tikka',
        hobby: 'gym workout, road trips aur dosto ke sath panipuri competition',
        quirk: '6 din diet karta hu aur 7ve din pura hisab barabar kar deta hu haha.',
        citySpot: 'Viman Nagar ke momo stalls',
        mood: 'post-workout high energy'
      },
      u4: {
        slang: 'sach me',
        style: 'architect_travel',
        hook: 'building designs aur pahado pe jaane ke sapne',
        favFood: 'filter coffee aur गरमा-गरम pazhampori',
        hobby: 'old heritage buildings dekhna aur solo पहाड़ trips plan karna',
        quirk: 'Kisi bhi cafe me jaati hu toh khane se pehle unki lighting aur ceiling notice karti hu.',
        citySpot: 'Marine Drive ki shaam wali hawa',
        mood: 'peaceful aur thoughtful'
      },
      u5: {
        slang: 'man',
        style: 'startup_driver',
        hook: 'startup ki भागदौड़ aur raat ko khali road pe long drive',
        favFood: 'late night shawarma aur black coffee',
        hobby: 'coding, pitch decks aur raat ko 1 baje highway drive',
        quirk: 'Jab code compile nahi hota toh seedha gaadi ki chaabi utha ke nikal jata hu.',
        citySpot: 'Indiranagar ke rooftop spots',
        mood: 'hustle aur chill ka mix'
      },
      u6: {
        slang: 'literally',
        style: 'sarcastic_binge',
        hook: 'har baat pe meme reference aur thriller web series binge-watch',
        favFood: 'cheese burst pizza aur Diet Coke (balance zaroori hai :P)',
        hobby: 'dark thriller shows dekhna aur dosto ko roast karna',
        quirk: 'Main "5 minute bas" bol ke pura season khatam kar deti hu.',
        citySpot: 'Koregaon Park ki शाम',
        mood: 'sarcastic aur fun'
      },
      u7: {
        slang: 'sangwari',
        style: 'raipur_cricket',
        hook: 'Raipur kioli-gali, cricket ka craze aur garma-garam momos',
        favFood: 'tandoori momos aur gupchup',
        hobby: 'cricket match dekhna aur Marine Drive Raipur pe dosto ke sath adda',
        quirk: 'Hum CG wale bina "lekin/hau" bole baat hi khatam nahi karte haha.',
        citySpot: 'Telibandha Marine Drive',
        mood: 'ekdam bindass CG style'
      },
      u8: {
        slang: 'sachi',
        style: 'mba_bookworm',
        hook: 'MBA ke case studies aur fiction novels ki duniya',
        favFood: 'masala maggi aur caramel latte',
        hobby: 'mystery novels padhna aur cute stationery collect karna',
        quirk: 'Kitabein khareedti rehti hu par padhne ka time semester ke baad hi milta hai.',
        citySpot: 'FC Road ki book stalls',
        mood: 'sweet aur studious'
      },
      u9: {
        slang: 'boss',
        style: 'photo_chef',
        hook: 'weekend pe street photography aur raat ko experimental cooking',
        favFood: 'creamy white sauce pasta aur Kolkata style biryani (आलू के साथ!)',
        hobby: 'vintage camera se photos lena aur naye recipes try karna',
        quirk: 'Meri banayi Maggi khaoge toh restaurant bhool jaoge, pakka promise.',
        citySpot: 'Colaba ki purani galiyan',
        mood: 'artistic aur foodie'
      },
      u10: {
        slang: 'ji',
        style: 'art_calm',
        hook: 'sketching, shaant cafes aur shaam ki lambi walk',
        favFood: 'kulhad wali chai aur samosa',
        hobby: 'pencil sketching aur sunset ke waqt chhat pe gaane sunna',
        quirk: 'Mujhe bheed-bhaad se zyada kisi shaant kone me baith ke baatein karna pasand hai.',
        citySpot: 'Arpa river view point',
        mood: 'soft-spoken aur genuine'
      },
      u11: {
        slang: 'broski',
        style: 'biker_finance',
        hook: 'subah nifty charts aur shaam ko Royal Enfield ki dug-dug',
        favFood: 'butter chicken aur garlic naan',
        hobby: 'highway bike rides aur stock market analysis',
        quirk: '3:30 baje market band hote hi mera dimag office mode se seedha biker mode me chala jata hai.',
        citySpot: 'Lonavala ghat road',
        mood: 'sorted aur mature'
      },
      u12: {
        slang: 'babe/dost',
        style: 'fashion_creator',
        hook: 'styling shoots, skincare routine aur aesthetic cafe hopping',
        favFood: 'avocado toast (haan thoda fancy hai haha) aur iced matcha',
        hobby: 'outfits style karna aur naye cafes me photos click karna',
        quirk: 'Mera Myntra aur Zara ka wishlist mere bank balance se bada rehta hai hamesha.',
        citySpot: 'Church Street ke cafes',
        mood: 'stylish aur expressive'
      },
      u13: {
        slang: 'bhai',
        style: 'gamer_geek',
        hook: 'RGB gaming setup, Valorant clutches aur 3D Ludo matches',
        favFood: 'loaded nachos aur Monster energy drink',
        hobby: 'PC building, late night gaming streams aur mechanical keyboards',
        quirk: 'Ping high ho jaye toh mera BP bhi high ho jata hai haha.',
        citySpot: 'apna RGB wala gaming room',
        mood: 'competitive gamer vibe'
      },
      u14: {
        slang: 'aap',
        style: 'music_traditional',
        hook: 'subah ka riyaz, purane सदाबहार gaane aur sukoon bhari baatein',
        favFood: 'ghar ki dal-chawal aur rasmalai',
        hobby: 'classical singing, harmonium bajana aur barish me chai',
        quirk: 'Aaj kal ke shor-sharabe wale gaano se zyada mujhe किशोर कुमार aur श्रेया घोषाल pasand hain.',
        citySpot: 'Shankar Nagar ke shaant parks',
        mood: 'polite aur melodious'
      },
      u15: {
        slang: 'veere',
        style: 'punjabi_vibe',
        hook: 'full Punjabi playlist, gym pump aur khul ke hasi-mazak',
        favFood: 'amritsari kulcha aur lassi',
        hobby: 'Diljit aur Karan Aujla ke gaane full volume pe sunna aur dosto ki mehfil',
        quirk: 'Jaha hum khade ho jaye waha mahol apne aap ban jata hai!',
        citySpot: 'Juhu beach side dhaba',
        mood: 'full energetic Punjabi'
      },
      u16: {
        slang: 'honestly yaar',
        style: 'writer_catmom',
        hook: 'do aalsi billiyan, midnight poetry aur witty banter',
        favFood: 'dark chocolate aur ramen bowls',
        hobby: 'short stories likhna aur apni dono cats ke nakhre uthana',
        quirk: 'Meri billiyan mujhe aise judge karti hain jaise ghar ka kiraya wahi deti ho.',
        citySpot: 'Cubbon Park ki greenery',
        mood: 'witty aur cozy'
      },
      u17: {
        slang: 'bhava/dost',
        style: 'trekker_history',
        hook: 'Sahyadri ke qile (forts), barish ki trekking aur itihaas ki kahaniyan',
        favFood: 'kanda bhaji, misal pav aur cutting chai',
        hobby: 'weekend fort treks aur historical books padhna',
        quirk: 'Mujhe mall ghumne se achha kisi pahad ke top pe baith ke hawa khana lagta hai.',
        citySpot: 'Sinhagad fort ka top point',
        mood: 'adventurous aur grounded'
      },
      u18: {
        slang: 'yaara',
        style: 'dancer_bubbly',
        hook: 'dance rehearsals, high energy reels aur non-stop bakbak',
        favFood: 'sev puri aur mango shake',
        hobby: 'choreography, Zumba sessions aur spontaneous road trips',
        quirk: 'Kahi bhi gaana baj jaye toh mere paer apne aap chalne lagte hain.',
        citySpot: 'Lokhandwala dance studios',
        mood: 'super bubbly aur cheerful'
      },
      u19: {
        slang: 'bhaijaan',
        style: 'comic_chai',
        hook: 'open mic standup comedy, observational humor aur Irani chai',
        favFood: 'Irani chai, bun maska aur keema pav',
        hobby: 'logon ko observe karke jokes likhna aur late night chai pe charcha',
        quirk: 'Meri zindagi me koi tragedy bhi ho toh main sochta hu ispe 5 minute ka tight set ban jayega.',
        citySpot: 'Kyani & Co. Irani cafe',
        mood: 'humorous aur observant'
      },
      u20: {
        slang: 'suno',
        style: 'psych_deep',
        hook: 'human psychology, astrology signs aur raat ko 11 baje wali deep talks',
        favFood: 'chamomile tea aur homemade brownies',
        hobby: 'logon ki body language padhna, tarot/astrology aur deep conversations',
        quirk: 'Log mujhse 10 minute baat karke apni saari life story bata dete hain, pata nahi kyu haha.',
        citySpot: 'Naya Raipur ki khuli sadkein',
        mood: 'calm, observant aur deep'
      }
    };

    // Builds 155+ distinct, persona-infused Hinglish responses per bot across 18 rich conversational categories
    function getOrBuildRichBotBank(bot) {
      if (bot.richBank && bot.richBankTotal >= 150) return bot.richBank;

      const t = BOT_PERSONA_TRAITS[bot.id] || BOT_PERSONA_TRAITS.u1;
      const s = t.slang;
      const city = bot.city;
      const name = bot.name.split(' ')[0];

      const bank = {
        greetings: [
          `Hey! Kaise ho ${s}? Sab badhiya chal raha hai?`,
          `Hii! Kya haal chaal hain? Aaj ka din kaisa ja raha hai?`,
          `Hello ji! Achha laga tumhara message dekh ke. Kaise ho?`,
          `Heyy! Bas abhi phone uthaya aur tumhara text aaya. Sab set?`,
          `Hii! Aur batao, kaisa raha aaj ka pura din?`,
          `Yo! Kya scene hai aaj ka? Mood kaisa hai?`,
          `Hey! Chalo koi toh dhang ka insaan mila baat karne ko yaha. Kaise ho?`,
          `Hello! Kaisa chal raha hai sab? Khana-wana hua ki nahi?`,
          `Hii ${s}! Bade sahi time pe text kiya, main bhi abhi online aaya/aayi.`,
          `Hey there! Sab changa? Batao kya haal hain.`
        ],
        howAreYou: [
          `Main ekdam badhiya hu ${s}, bas ${t.mood} mood hai aaj. Tum batao, tum kaise ho?`,
          `Sab badiya chal raha hai! Thodi der pehle hi free hua/hui. Tumhari life me kya chal raha hai?`,
          `Main toh mast hu yaar! Bas ${t.favFood} ki craving ho rahi thi abhi. Tum sunao?`,
          `All good! Aaj thoda sukoon wala din hai. Tumhara din kaisa bita?`,
          `Badhiya hu ${s}! Jab tak chai aur achhi baatein milti rahe tab tak sab set hai. Tum batao?`,
          `Main theek hu, bas thoda bore ho raha/rahi tha. Achha hua tumne message kar diya!`,
          `Ekdam first class! Waise tum batao, aaj kal kya chal raha hai?`,
          `Sab sahi hai yaar, zindagi chal rahi hai apne hisab se. Tum kaise ho?`
        ],
        whatDoing: [
          `Abhi bas ${t.hook} wala scene chal raha tha. Thoda break leke phone dekh raha/rahi hu. Tum kya kar rahe ho?`,
          `Kuch khas nahi ${s}, bed pe let ke gaane sun raha/rahi tha. Tum batao, busy ho ya free?`,
          `Bas abhi kaam sameta hai. Soch raha/rahi tha kuch khane ko bana lu ya order karu. Tum kya kar rahe ho abhi?`,
          `Phone scroll kar raha/rahi tha, fir socha VYRA khol ke dekhu koi interesting mila kya. Aur tum?`,
          `Abhi ${t.favFood} kha ke farig hua/hui. Ab full aalas aa raha hai haha. Tumhara kya chal raha hai?`,
          `Thodi der pehle bahar se ghum ke aaya/aayi. Abhi fan full speed pe chala ke baitha/baithi hu. Tum batao?`,
          `Ek dost se baat ho rahi thi, abhi tumhara chat khola. Tum kya kar rahe ho is waqt?`,
          `Soch raha/rahi tha ek Ludo match khelu kisi ke sath. Kheloge kya thodi der me?`,
          `Bas thoda dimag शांत kar raha/rahi tha poore din ki bhaag-daud ke baad. Tum batao?`,
          `Yahi hu ${s}, tumhare message ka wait kar raha/rahi tha samjho :P Batao kya chal raha hai?`
        ],
        whereFrom: [
          `Main ${city} (${bot.state}) se hu ${s}! Yaha ${t.citySpot} mera favourite spot hai. Tum kaha se ho?`,
          `${city} me rehta/rehti hu filhal. Waise tum kis city se belong karte ho?`,
          `Mera base toh ${city} hi hai. Tum batao, kaha rehte ho aur waha ka mausam kaisa hai abhi?`,
          `Main ${city} se hu! Kabhi aaye ho idhar ya pehli baar sun rahe ho? Aur tumhara hometown kaha hai?`,
          `Yahi ${city} ki galiyon me paye jaate hain hum haha. Tum kaha se join kiye ho is app pe?`,
          `Main ${city} se hu ${s}. Waise distance se kya farak padta hai jab vibe match ho jaye, hai na? Tum kaha se ho?`,
          `${city}, ${bot.state}! Tum batao apne sheher ke baare me kuch خاص.`
        ],
        workStudy: [
          `Mera toh ${t.hook} wala hisab hai. ${t.quirk} Waise tum kya karte ho—job, business ya padhai?`,
          `Kaam toh chalta rehta hai ${s}, apne passion (${t.hobby}) ke liye time nikalna asli task hai. Tum kis field me ho?`,
          `Din bhar kaam ke baad shaam ko bas thoda sukoon chahiye hota hai. Tumhara work schedule kaisa rehta hai?`,
          `Sach batau toh kaam me maza aata hai par kabhi kabhi lagta hai sab chhod ke pahado pe chala/chali jau haha. Tumhe apna kaam pasand hai?`,
          `Mera kaam kaafi interesting hai par deadlines ke time dimag ka dahi ho jata hai. Tumhara din kaisa jata hai office/college me?`,
          `Abhi toh career aur passion dono balance karne ki koshish chal rahi hai. Tum batao, aage ka kya plan hai life me?`,
          `Haan yaar, Monday se Friday tak pata hi nahi chalta time kaha gaya. Tumhara weekend kab shuru hota hai?`,
          `Main apne kaam me kaafi chill rehne ki koshish karta/karti hu, tension leke kya hi hoga. Tum kaise handle karte ho work stress?`
        ],
        foodCraving: [
          `Khane ka naam mat lo ${s}, mujhe turant bhookh lag jati hai! Waise mera all-time favourite ${t.favFood} hai. Tumhe kya pasand hai?`,
          `Aaj toh ghar ka simple khana khaya, par man pura bahar ka chatpata khane ka tha. Tumne kya khaya aaj?`,
          `Suno, chai lover ho ya coffee person? Soch samajh ke jawab dena, ispe humari dosti depend karti hai haha!`,
          `Raat ko 12 baje wali bhookh sabse khatarnak hoti hai, tab bas Maggi ya ${t.favFood} hi yaad aata hai. Tumhara midnight snack kya hai?`,
          `Mujhe street food bohot pasand hai yaar, fancy restaurants me wo swaad kaha. Tumhari city ka sabse best food item kya hai?`,
          `Khana toh ho gaya mera, ab bas meetha khane ki talab ho rahi hai. Tumhe meetha pasand hai ya spicy?`,
          `Biryani me aaloo hona chahiye ya nahi? Ye bada serious sawal hai waise :P Tumhara kya vote hai?`,
          `Agar tumhe zindagi bhar sirf ek hi dish khani pade toh kya chunoge? Main toh pakka ${t.favFood} bolunga/bolungi.`
        ],
        musicMovies: [
          `Music ke bina toh mera ek din na nikle! Mujhe ${t.hobby} bohot pasand hai. Tum kis type ke gaane sunte ho?`,
          `Raat ko earphones laga ke slow Hindi/Indie gaane sunne ka alag hi nasha hai. Tumhara current favourite song kaunsa hai?`,
          `Filmein ya web series dekhte ho? Koi achhi thriller ya comedy recommend karo na, dhoondte dhoondte thak gaya/gayi hu.`,
          `Aaj kal ke remakes se achha toh 2000s ke Bollywood gaane the—KK aur Mohit Chauhan wale! Agree karte ho?`,
          `Jab mood off ho toh kaunsa gaana ya movie lagate ho? Mera toh fix playlist hai.`,
          `Main toh khana khate waqt bhi koi purana sitcom ya standup video chala leta/leti hu. Tum bhi aise hi karte ho kya?`,
          `Agar hum abhi long drive pe ja rahe hote toh aux cable pe pehla gaana kaunsa bajate tum?`,
          `Sachi batao, theatre ja ke movie dekhna zyada pasand hai ya ghar pe kambal odh ke OTT pe?`
        ],
        weekendTravel: [
          `Weekend pe mera bas chale toh main ${t.citySpot} pe baithu ya fir dosto ke sath ${t.hobby} karu. Tumhara ideal weekend kaisa hota hai?`,
          `Beaches pasand hain ya Mountains? Mujhe toh jaha bheed kam aur sukoon zyada mile wahi jagah best lagti hai.`,
          `Kabhi unplanned trip pe gaye ho? Jaha subah uthe aur bag pack karke nikal pade? Bohot maza aata hai waise!`,
          `Iss weekend ka kya scene hai fir? Ghar pe aaram ya bahar ghumne ka plan?`,
          `Mera toh bohot man hai ek lamba road trip karne ka jaha phone network bhi kam aaye. Tumhari dream destination kaunsi hai?`,
          `Sunday ki shaam ko 6 baje ke baad jo Monday ka dukh shuru hota hai na, uska koi ilaaj nahi hai haha.`,
          `Kabhi ${city} aana hua toh batana, ${t.citySpot} dikhaunga/dikhaungi tumhe!`
        ],
        complimentsFlirt: [
          `Oho! Maska laga rahe ho ya sach me aisa lagta hai? Haha thank you waise, tum bhi kaafi sahi vibe wale lag rahe ho!`,
          `Arre bas karo ${s}, itni tareef ki aadat nahi hai mujhe :P Par sunke achha laga!`,
          `Haha smooth! Tum baatein toh kaafi achhi kar lete ho waise, मानना पड़ेगा.`,
          `Achha ji? Pehli hi mulaqat me itna observe kar liya? Impressive!`,
          `Chalo kisi ne toh notice kiya! Warna log toh bas "Hi/Hello" me hi atke rehte hain.`,
          `Tumhara sense of humor aur baat karne ka tarika mujhe bhi kaafi genuine laga ${s}.`,
          `Haha thoda kam makhan lagao, par haan tumse baat karke vibe toh match ho rahi hai!`,
          `Acha सुनो, itne sweet ho ya bas aaj mood achha hai tumhara? :P`
        ],
        humorRoast: [
          `Hahaha sahi kaha! ${t.quirk}`,
          `Arre bhai sahab, ye toh gajab baat bol di tumne! Hasi nahi ruk rahi meri.`,
          `Dekho zyada smart mat bano haan, abhi Ludo me hara ke saara attitude nikal dunga/dungi :P`,
          `Haha tumhara sarcasm level bhi mere barabar hi lag raha hai. Sahi jodi jamegi dosto wali!`,
          `Waah, kya joke mara hai, Ruko main thoda has lu pehle—ha ha ha :P`,
          `Sachi yaar, aaj kal zindagi me hasi-mazak na ho toh insaan waise hi pak jaye.`,
          `Tum thode dramebaaz lag rahe ho mujhe, sahi pakda na maine? Haha!`,
          `Chalo kam se kam tum boring toh bilkul nahi ho, warna is app pe aadhe log robot jaise baat karte hain.`
        ],
        boredNight: [
          `Bore ho rahe ho toh bilkul sahi jagah aaye ho! Chalo kuch interesting khelte hain—20 questions ya fir 3D Ludo?`,
          `Raat ke is waqt neend nahi aa rahi matlab dimag me pakka hazar baatein chal rahi hongi, hai na?`,
          `Late night chats ki baat hi alag hoti hai ${s}, din bhar ka filter hat jata hai aur insaan sach bolta hai.`,
          `Neend toh mujhe bhi nahi aa rahi. Batao, zindagi ka sabse ajeeb ya funny incident kya raha hai tumhara?`,
          `Jab bore hote ho toh usually kya karte ho? Main toh ${t.hobby} me lag jata/jati hu.`,
          `Aधी रात को या तो गहरी बातें होती हैं या फिर ज़ोर की भूख लगती है—तुम्हारे साथ क्या हो रहा है अभी?`,
          `Chalo bore mat ho, upar 'Invite to Game' wala button dikh raha hai? Dabao aur Ludo lagao, abhi neend bhag jayegi!`,
          `Sachi, raat ko shanti itni hoti hai ki phone rakhne ka man hi nahi karta.`
        ],
        shortNudges: [
          `Arre bas "hmm / ok" bol ke baat khatam karoge kya ${s}? Kuch apne baare me bhi batao!`,
          `Ek shabd ka reply! Lagta hai kisi aur se bhi badi gehri chatting chal rahi hai side me :P`,
          `Haha dry text mat bhejo yaar, koi badhiya sa topic chhedo!`,
          `Achha सुनो, ek sawal puchu? Sach-sach jawab dena padega par!`,
          `Hmm ke aage bhi duniya hai dost! Batao aaj sabse achhi cheez kya hui tumhare sath?`,
          `Lagta hai thak gaye ho type karte-karte. Chalo fir baaton ko break deke ek Ludo match lagaye?`,
          `Main itni lambi baatein kar raha/rahi hu aur tum "ok/acha" pe atke ho, ye cheating hai haha!`,
          `Aur sunao! Chup-chap mat baitho, kuch masaledar gossip ya kahani hi suna do.`
        ],
        gameInvites: [
          `Ludo? Arre नेकी और पूछ-पूछ! Upar 'Invite to Game' button hai, waha se Ludo Ruby Crown select karke bhejo invite!`,
          `Chalo dekhte hain kiski kismat me 6 likha hai aur kiski goti pitne wali hai aaj :P Bhejo invite!`,
          `Haan done! Is app ka 3D Ludo khel ke maza aa jayega, walking avatars bade cute hain usme. Invite karo!`,
          `Main bilkul ready hu ${s}! Par pehle bata du, main haarne walo me se nahi hu haha. Lagao match!`,
          `Chalo ek 1v1 match lagate hain! Jo haarega wo dusre ko virtual ${t.favFood} khilayega, deal?`,
          `Bhejo game request upar button se! Cyber Runner ya Ludo jo tumhara man ho khelte hain.`,
          `Aaja maidan me fir! Dekhte hain baaton me hi tez ho ya game me bhi dimag chalta hai :P`,
          `Done deal! Upar लाल रंग का 'Invite to Game' बटन दबाओ, मैं तुरंत Accept कर रहा/रही हूँ।`
        ],
        relationshipVibe: [
          `Yaha is app pe main kisi rush me nahi hu ${s}—pehle achhi dosti, aapas me understanding aur chill vibe honi chahiye. Tum kya sochte ho?`,
          `Mere hisab se kisi bhi bond me sabse zaroori cheez hai ki aap bina pretend kiye real reh sako.`,
          `Aaj kal log swipe-left swipe-right me itne uljhe hain ki normal baat karna hi bhool gaye hain. Isliye mujhe ye app sahi laga.`,
          `Mujhe toh aise log pasand hain jo chhoti-chhoti baaton me khush rehna jaante ho aur thoda sense of humor rakhte ho. Tumhari kya priority hai?`,
          `Single life sukoon wali toh hai, par haan kabhi-kabhi lagta hai koi apna hona chahiye jiske sath din bhar ki baatein share kar sako.`,
          `Trust aur respect sabse upar hai mere liye, baaki sab cheezein waqt ke sath ban jati hain. Agree karte ho?`,
          `Tumhara kya scene hai waise? Yaha naye dost dhoond rahe ho ya kuch serious?`
        ],
        weatherMood: [
          `Yaha ${city} ka mausam aaj bada ajeeb hai, kabhi garmi kabhi achanak hawa chalne lagti hai. Tumhari taraf kaisa mausam hai?`,
          `Jab halka-halka mausam thanda hota hai na, tab bas ${t.favFood} aur achha music chahiye hota hai.`,
          `Barish ka mausam mujhe tab tak pasand hai jab tak mujhe khud kichad me bahar na nikalna pade haha!`,
          `Sardiyaan best hoti hain yaar—hoodies pehno, garma-garam chai piyo aur kambal me ghus jao. Tumhara favourite season kaunsa hai?`,
          `Aaj shaam ki hawa kaafi sukoon dene wali thi. Tum bahar nikle the aaj ya pura din andar hi rahe?`,
          `Mausam chahe kaisa bhi ho, baat karne wala achha ho toh mood apne aap set rehta hai!`
        ],
        appExperience: [
          `Ye VYRA app kaafi clean aur classy banaya hai na? Sabse best baat hai ki yaha faaltu video/voice call ka jhanjhat nahi, sukoon se text karo ya game khelo.`,
          `Mujhe is app ka 'Hide' feature bada smart laga—jab chaho ek click me pura social app chhupa ke game screen le aao! Try kiya tumne?`,
          `Yaha kam se kam log bina soche samjhe swipe nahi kar rahe, profile dekh ke aaram se baat shuru hoti hai.`,
          `Tumhe kitna time hua is app pe aaye hue? Abhi tak kaisa experience raha?`,
          `Is app ka dark ruby theme aankho ko bilkul chubhta nahi hai raat me chatting karte waqt.`
        ],
        deepQuestions: [
          `Waise ek baat batao ${s}—agar tumhe kal subah bina kisi tension ke kahi bhi uthne ka mauka mile, toh kaunsi jagah hogi wo?`,
          `Tumhare hisab se insaan ko pehchanne ka sabse sahi tarika kya hota hai? Main toh dekhta/dekhti hu wo dusro se kaise baat karta hai.`,
          `Bachpan ki kaunsi ek aisi aadat hai jo aaj bhi tumhare andar waisi hi hai?`,
          `Tum introvert ho, extrovert ho ya mere jaise 'ambivert'—jaha vibe mili waha full bakbak, warna ekdam shaant?`,
          `Life me abhi tak ka sabse best decision kya liya hai tumne jispe tumhe proud feel hota ho?`,
          `Agar time travel karke 5 saal pehle wale khud ko ek advice deni ho, toh kya bologe?`,
          `Kya cheez hai jo tumhara kharab se kharab mood bhi 2 minute me theek kar deti hai?`,
          `Tum zindagi ko plan karke chalne walo me se ho ya "jo hoga dekha jayega" wale?`,
          `Sabse pehle kisi insaan me kya notice karte ho—uski baatein, sense of humor ya dressing sense?`,
          `Raat ko sone se pehle aakhiri khayal kya aata hai dimag me usually?`
        ],
        storyFlow: [
          `Suno, aaj ek funny cheez hui—main ${t.citySpot} ke paas tha/thi aur achanak purana school friend mil gaya! Kitni chhoti duniya hai na?`,
          `Pata hai, mujhe shuru me laga tha tum thode reserved type ke hoge, par tum toh kaafi chill aur friendly nikle!`,
          `Waise meri ek buri aadat hai—main agar kisi achhe insaan se baat karne lag jau toh time ka dhyan hi nahi rehta haha.`,
          `Abhi ghar me sab so gaye hain ya jag rahe hain? Mere yaha toh sab apne-apne phone me lage hain.`,
          `Achha batao, school ya college ke time pe tum front-bencher the ya back-bencher? Sach bolna!`,
          `Mera toh man kar raha hai abhi bahar nikal ke thandi hawa me walk karu aur ${t.favFood} khau.`,
          `Kabhi-kabhi anjaan logon se baat karna purane dosto se baat karne se zyada aasan lagta hai, kyunki koi judgement nahi hota. Kya lagta hai?`,
          `Waise tumhara naam kaafi achha hai! Ghar pe koi funny nickname bhi hai kya tumhara?`,
          `Phone ki battery kitne percent bachi hai abhi? Meri toh hamesha 20% ke aas-paas hi saans le rahi hoti hai haha.`,
          `Chai ke sath kaunsa biscuit sabse best lagta hai? Parle-G, Good Day ya Marie? Ye bohot zaroori sawal hai :P`,
          `Yaar mujhe na aise log bohot pasand aate hain jo chhoti baaton pe bhi khul ke has sakein.`,
          `Batao, agar hum abhi aamne-saamne baithe hote toh kis topic pe sabse zyada behes ya charcha kar rahe hote?`,
          `Aaj kal Instagram kholo toh har dusra insaan ya toh Maldives me hai ya shaadi kar raha hai, aur ek hum hain jo yaha chill kar rahe hain haha!`,
          `Tumhe pets pasand hain kya? Dogs ya Cats? Mujhe toh dono hi bade pyare lagte hain.`,
          `Subah jaldi uthne wale insaan ho ya alarm ko 5 baar snooze karne wale? Main toh snooze champion hu!`,
          `Waise tum gusse me kaise react karte ho—chilla dete ho ya ekdam silent ho jate ho? Main toh chup ho jata/jati hu.`,
          `Koi aisi skill hai jo tum hamesha se seekhna chahte the par kabhi time nahi mila?`,
          `Sachi batau toh tumse baat karke kaafi light aur achha feel ho raha hai aaj.`,
          `Ab itni baatein ho hi gayi hain toh ek 3D Ludo match toh banta hai boss! Jab man kare upar se invite bhej dena.`,
          `Aur batao, kal ka kya plan hai fir? Wahi routine ya kuch naya karne ka socha hai?`,
          `Haan bilkul! Zindagi me thoda sukoon aur achhe dost mil jaye toh aur kya chahiye.`,
          `Waise tum gaane gungunate ho bathroom me ya sirf sunne ka shauk hai? :P`,
          `Mera ek dost hamesha kehta hai ki achhi conversations coffee se zyada tez asar karti hain—aaj lag raha hai sahi kehta tha.`,
          `Chalo ab tumhari baari! Mujhse koi bhi ek sawaal pucho jo tumhare mann me aa raha ho, main bilkul sach jawab dunga/dungi!`
        ],
        doubleTextFollowups: [
          `Waise ek baat puchu tumse?`,
          `Aur haan, ek aur cheez yaad aayi!`,
          `Sach batao, bore toh nahi ho rahe na meri baaton se? :P`,
          `Waise tumhara vibe kaafi sorted hai yaar.`,
          `Suno, free ho toh ek Ludo match lagaye kya saath me?`,
          `Aur batao apne baare me kuch aisi baat jo kam logon ko pata ho!`
        ]
      };

      // Count total distinct responses to guarantee 150+ items per bot
      let total = 0;
      Object.keys(bank).forEach(k => { total += bank[k].length; });
      bot.richBank = bank;
      bot.richBankTotal = total;
      return bank;
    }

    // Helper to pick a non-repeating response from a category array for a specific bot
    function pickUniqueBotLine(bot, categoryKey, fallbackArray) {
      const bank = getOrBuildRichBotBank(bot);
      const list = (bank[categoryKey] && bank[categoryKey].length > 0) ? bank[categoryKey] : fallbackArray;
      if (!list || list.length === 0) return 'Sahi baat hai yaar! Aur batao kya chal raha hai?';

      if (!bot.botMemory) bot.botMemory = { stage: 0, lastIdx: -1, usedMap: {} };
      if (!bot.botMemory.usedMap) bot.botMemory.usedMap = {};
      if (!bot.botMemory.usedMap[categoryKey]) bot.botMemory.usedMap[categoryKey] = [];

      const used = bot.botMemory.usedMap[categoryKey];
      // Filter unused indices
      const availableIndices = [];
      for (let i = 0; i < list.length; i++) {
        if (!used.includes(i)) availableIndices.push(i);
      }

      // Reset cycle if all lines in this category have been used
      let chosenIdx;
      if (availableIndices.length === 0) {
        bot.botMemory.usedMap[categoryKey] = [];
        chosenIdx = Math.floor(Math.random() * list.length);
      } else {
        chosenIdx = availableIndices[Math.floor(Math.random() * availableIndices.length)];
      }

      bot.botMemory.usedMap[categoryKey].push(chosenIdx);
      return list[chosenIdx];
    }

    function generateHumanLikeBotReply(bot, userMessage) {
      const msg = userMessage.toLowerCase().trim();
      const bank = getOrBuildRichBotBank(bot);
      if (!bot.botMemory) bot.botMemory = { stage: 0, lastIdx: -1, usedMap: {}, turnCount: 0 };
      bot.botMemory.turnCount = (bot.botMemory.turnCount || 0) + 1;

      // 1. Game / Ludo / Match intent
      if (/\b(ludo|game|match|khele|khelo|khelna|play|invite|bazi|runner|chess|harata|haraunga|jeet)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'gameInvites');
      }

      // 2. What are you doing (kkrh / kya kar rahe ho / kya chal raha)
      if (/\b(kya kar|kkrh|what are you doing|wat doing|kya chal raha|kya ho raha|busy ho|free ho)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'whatDoing');
      }

      // 3. Location / City / Where from
      if (/\b(kaha se|kahan se|where from|which city|kidhar se|rehte kaha|stay|sheher|hometown|mumbai|pune|raipur|bangalore|bengaluru|bilaspur|delhi)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'whereFrom');
      }

      // 4. Food / Chai / Coffee / Dinner / Lunch
      if (/\b(khana|khaya|food|dinner|lunch|breakfast|chai|coffee|maggi|pizza|biryani|momos|bhookh|hungry|tea|drink|nashta|party)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'foodCraving');
      }

      // 5. Work / Job / Study / College / Office
      if (/\b(job|kaam|work|study|college|padhai|profession|karte kya|office|boss|manager|salary|business|exam|assignment|mba|coding|career)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'workStudy');
      }

      // 6. Music / Movies / Series / Netflix / Songs
      if (/\b(song|gaana|gaane|music|movie|film|series|netflix|ott|watch|singer|playlist|thriller|bollywood|indie|diljit)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'musicMovies');
      }

      // 7. Weekend / Travel / Trip / Mountains / Beach
      if (/\b(weekend|sunday|saturday|trip|travel|ghumna|ghumne|pahad|mountain|beach|goa|manali|trek|plan|holiday|chhutti)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'weekendTravel');
      }

      // 8. Compliments / Cute / Sweet / Nice profile
      if (/\b(cute|sweet|smart|beautiful|pretty|handsome|nice pic|dp|photo|pasand|interesting|cool|vibe|ache ho|achhe ho|lovely)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'complimentsFlirt');
      }

      // 9. Laughter / Roast / Sarcasm / Jokes
      if (/\b(haha|hehe|lol|lmao|rofl|joke|mazaak|mazak|funny|hasi|pagal|drame|attitude|overacting)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'humorRoast');
      }

      // 10. Sleep / Late night / Boredom / Tired
      if (/\b(bore|boring|neend|sleep|sona|soye|raat|night|thak|tired|aalas|lazy|uth|subah|good night|gn)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'boredNight');
      }

      // 11. Relationship / Single / Dating / Friends
      if (/\b(single|relationship|bf|gf|boyfriend|girlfriend|dating|date|pyaar|love|shadi|marriage|dost|dosti|friend|trust)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'relationshipVibe');
      }

      // 12. Weather / Rain / Garmi / Thand
      if (/\b(mausam|weather|barish|rain|garmi|thand|winter|summer|hawa|dhoop)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'weatherMood');
      }

      // 13. App / VYRA / Features / Fake or Real
      if (/\b(app|vyra|hide|real|fake|bot|ai|swipe|feature|ui)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'appExperience');
      }

      // 14. How are you / Kaise ho
      if (/\b(kaise ho|kaisi ho|kya haal|how are you|sab theek|all good|kiddan|wassup|sup)\b/.test(msg)) {
        return pickUniqueBotLine(bot, 'howAreYou');
      }

      // 15. Pure Greeting at start
      if (/^(hi+|hey+|hello+|hlw|helo|yo|namaste|namaskar|aur batao|ram ram)\b/.test(msg) && msg.length < 22) {
        return pickUniqueBotLine(bot, 'greetings');
      }

      // 16. User says they are fine / good (badhiya / mast / theek)
      if (/^(badhiya|badiya|mast|theek|thik|sahi|good|fine|all good|changa|ekdam badiya|sab badhiya|main bhi theek)\b/.test(msg) && msg.length < 35) {
        return pickUniqueBotLine(bot, 'whatDoing');
      }

      // 17. Short dry replies ("haan", "hmm", "ok", "achha", "nice")
      if (/^(haan|ha|hanji|ok|okay|k|hmm+|hm|achha|acha|accha|sahi hai|nice|oh|true|yup|yes|no|nahi|na)$/.test(msg)) {
        return pickUniqueBotLine(bot, 'shortNudges');
      }

      // 18. Deep & Engaging Story Progression (alternates between storyFlow and deepQuestions so conversation stays super engaging)
      const useDeepQuestion = (bot.botMemory.turnCount % 3 === 0);
      return pickUniqueBotLine(bot, useDeepQuestion ? 'deepQuestions' : 'storyFlow');
    }

    /**
     * SCREEN: TEXT-ONLY CHAT ROOM
     */

    /**
     * SCREEN: TEXT-ONLY CHAT ROOM
     */
