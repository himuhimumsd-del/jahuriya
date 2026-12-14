/**
 * Jahuriya Core State & Store Management
 */
const BRAND_NAME = 'Jahuriya';
    const STORAGE_KEY = 'metoo_platform_state_v1';

    // Default Seed Data
    const defaultState = {
      currentUser: {
        id: 'usr_me',
        name: 'Alex Mercer',
        phone: '+91 98765 43210',
        dob: '1998-04-14',
        age: 28,
        gender: 'Not Specified',
        bio: 'Architect & urban design enthusiast. Coffee snob, indie gamer, and lover of late night deep tech talks.',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
        city: 'Mumbai',
        state: 'Maharashtra',
        lat: 19.0760,
        lng: 72.8777,
        distanceKm: 0,
        languages: ['English', 'Hindi'],
        accountStatus: 'active', // 'active' | 'restricted' | 'suspended' | 'banned'
        restrictionExpiry: null,
        suspensionExpiry: null,
        banReason: null,
        appeal: null // { id, submittedAt, message, status: 'pending'|'approved'|'rejected', fee: 199, paid: false }
      },
      registeredDevices: [
        { deviceId: 'DEV-8891-A', accounts: ['+91 98765 43210'], maxAllowed: 2 },
        { deviceId: 'DEV-4421-B', accounts: ['+91 98111 22334', '+91 98222 33445'], maxAllowed: 2 }
      ],
      currentDeviceId: 'DEV-8891-A',
      currentRadius: 25, // km default so rich set of bots show up immediately
      searchScope: 'Selected Radius', // Selected Radius -> City -> State -> All India -> Global
      filters: {
        city: 'All',
        state: 'All',
        language: 'All'
      },
      hiddenSocialMode: false, // Hide feature state
      profiles: [
        {
          id: 'u1',
          name: 'Aarav Sharma',
          age: 25,
          vibe: 'Corporate & Chai Lover',
          bio: 'IT guy stuck in WFH loop. Sham ko tapri ki chai aur raat ko Ludo. Bas yahi life hai filhal.',
          avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600',
          city: 'Mumbai',
          state: 'Maharashtra',
          distanceKm: 1.2,
          languages: ['Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hey! Kya chal raha hai? New on this app?',
            greetings: ['Hii, kaise ho?', 'Hey, sab बढ़िया?', 'Hello ji, kya haal chaal?'],
            whatDoing: ['Bas yaar laptop band kiya abhi, thak gaya kaam kar ke. Tum batao?', 'Chai pee raha tha bas. Tum kya kar rahe ho?', 'Kuch khas nahi, phone scroll kar raha tha.'],
            whereFrom: ['Main Mumbai se hu, Andheri side. Tum kaha rehte ho?', 'Mumbai se hi hu yaar. Tumhara kya scene hai, kaha se ho?'],
            game: ['Chalo ek Ludo lagate hain, dekhte hain kaun jeetta hai', 'Haan Ludo khel sakte hain, bhejo invite upar button se.', 'Done, main ready hu game ke liye, invite karo.'],
            smallTalk: [
              'Sahi hai yaar. Waise ye app kaisa laga tumhe abhi tak?',
              'Aur batao, aaj ka din kaisa raha? Mera toh kaafi hectic tha.',
              'Haan wo toh hai. Waise free time me kya karte ho?',
              'Achha सुनो, Ludo kheloge ek match? Timepass ho jayega.',
              'Haha sahi baat hai. Chalo badhiya hai, baat karke achha laga.'
            ]
          }
        },
        {
          id: 'u2',
          name: 'Ananya Verma',
          age: 23,
          vibe: 'Indie Music &Night Owl',
          bio: 'Graphic designer. Raat ko neend nahi aati aur din me kaam nahi hota. Indie music & cold coffee addict.',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
          city: 'Mumbai',
          state: 'Maharashtra',
          distanceKm: 2.4,
          languages: ['Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hii!Bore ho rahe the kya meri tarah?',
            greetings: ['Heyy, kaise ho?', 'Hii, kya haal hai?', 'Hello! Kaisa chal raha hai sab?'],
            whatDoing: ['Playlist sort kar rahi thi aur thoda design ka kaam. Tum batao?', 'Bas bed pe padi hu, alas aa raha hai. Tum kya kar rahe ho?', 'Cold coffee bana rahi thi. Tum batao?'],
            whereFrom: ['Mumbai se hu. Tum kaha se ho?', 'Yahi Mumbai me rehti hu. Tumhari city kaunsi hai?'],
            game: ['Ludo? Haan chalo khelte hain, waise bhi bore ho rahi hu.', 'Bhejo invite, par cheating mat karna haha', 'Chalo lagao match, dekhte hain tumhara luck kaisa hai.'],
            smallTalk: [
              'Same yaar. Aaj kal sabka schedule hi ulta pulta chal raha hai.',
              'Waise kis type ke gaane sunte ho? Mujhe toh slow indie tracks pasand hain.',
              'Achha? Sahi hai. Yaha is app pe kab aaye tum?',
              'Boring lag raha ho toh ek game khel lete hain saath me.',
              'Hmm samajh sakti hu. Aur batao weekend ka kya plan rehta hai?'
            ]
          }
        },
        {
          id: 'u3',
          name: 'Kabir Rajput',
          age: 27,
          vibe: 'Fitness & Street Food',
          bio: '6 days gym, Sunday full cheat day. Looking for chill people to vibe and play quick matches.',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600',
          city: 'Pune',
          state: 'Maharashtra',
          distanceKm: 4.1,
          languages: ['Hindi', 'English', 'Marathi'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Yo! Kaise ho bhai, sab set?',
            greetings: ['Hey! Kya haal hai?', 'Hello, kaise chal raha hai sab?', 'Hii! Good to see you here.'],
            whatDoing: ['Abhi gym se wapas aaya, protein shake pee raha hu. Tum batao?', 'Bas thoda rest kar raha hu. Tum kya kar rahe ho abhi?', 'Kuch nahi yaar, khana khane ja raha tha.'],
            whereFrom: ['Pune se hu bro, Viman Nagar. Tum kaha se?', 'Pune me rehta hu filhal. Tumhara hometown kaha hai?'],
            game: ['Aaja bhai Ludo me harata hu tujhe आज!', 'Haan done, upar Invite to Game daba ke Ludo select kar lo.', 'Chalo dekhte hain kiska dimag tez chalta hai game me.'],
            smallTalk: [
              'Sahi hai. Workout wagera karte ho ya bas aise hi fit ho?',
              'Yaar mujhe toh bhookh lag rahi hai, soch raha hu bahar se kuch mangwa lu.',
              'Is app ka 3D Ludo try kiya tumne? Kaafi sahi banaya hai.',
              'Haan bilkul. Chalo badhiya hai, free ho toh ek match lagate hain.',
              'Aur batao, job karte ho ya پڑھائی (study) chal rahi hai?'
            ]
          }
        },
        {
          id: 'u4',
          name: 'Meera Nair',
          age: 26,
          vibe: 'Architecture & Travel',
          bio: 'Architect by profession. Pahado pe jaana hai par chhutti nahi mil rahi. Good conversations only.',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600',
          city: 'Mumbai',
          state: 'Maharashtra',
          distanceKm: 4.8,
          languages: ['English', 'Hindi'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hi there! Kaisa ja raha hai din?',
            greetings: ['Hello! Kaise ho aap?', 'Hey, sab theek?', 'Hii! Nice connecting with you.'],
            whatDoing: ['Ek client ka floor plan dekh rahi thi, dimag pak gaya. Tum batao?', 'Bas thoda break liya kaam se. What are you up to?', 'Coffee pee rahi hu aur barish ka wait kar rahi hu.'],
            whereFrom: ['Main Mumbai me hu abhi. Tum kaha rehte ho?', 'Basically Kerala se hu par rehti Mumbai me hu. Tum?'],
            game: ['Sure, ek quick game khel sakte hain. Invite bhejo.', 'Haan chalo, 5 minute ka break hi sahi, Ludo khelte hain.', 'Okay done! Send the game invite.'],
            smallTalk: [
              'Sahi baat hai. Waise ghumne firne ka shauk hai tumhe?',
              'Mera toh man kar raha hai sab chhod ke Manali nikal jau ek hafte ke liye.',
              'Yaha log kaafi chill hain waise, clean UI hai app ka.',
              'Achha, aur batao apne baare me kuch interesting.',
              'Haan sahi kaha. Chalo ek game lagate hain agar free ho toh.'
            ]
          }
        },
        {
          id: 'u5',
          name: 'Rohan Malhotra',
          age: 29,
          vibe: 'Startup & Late Night Drives',
          bio: 'Building a small tech startup. Jab code nahi chalta tab gaadi leke nikal jata hu. Ludo pro.',
          avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=600',
          city: 'Bengaluru',
          state: 'Karnataka',
          distanceKm: 6.5,
          languages: ['Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hey! Welcome to the app. Kya scene hai?',
            greetings: ['Hey! Kaise ho?', 'Hii, kya chal raha hai?', 'Hello! All good?'],
            whatDoing: ['Bas ek bug fix kar raha tha, abhi free hua. Tum batao?', 'Kuch nahi, soch raha tha bahar drive pe jau. Tum kya kar rahe ho?', 'Chill kar raha hu yaar.'],
            whereFrom: ['Bangalore me hu, Indiranagar. Tum kaha se join kiye ho?', 'Main Bangalore se hu. Tumhari city?'],
            game: ['Ludo me mujhe harana mushkil hai waise, try kar lo!', 'Haan bhejo invite, khelte hain ek match.', 'Chalo Cyber Runner ya Ludo jo marzi lagao.'],
            smallTalk: [
              'Sahi hai yaar. Traffic aur kaam se bache toh insaan kuch kare.',
              'Waise tum kis field me ho? Job ya college?',
              'Mujhe toh raat ko drive karna aur dosto ke sath game khelna best lagta hai.',
              'Haan wahi toh. Chalo kabhi Ludo match lagate hain saath me.',
              'Aur batao, aaj kuch naya try kiya?'
            ]
          }
        },
        {
          id: 'u6',
          name: 'Zoya Khan',
          age: 24,
          vibe: 'Binge Watcher & Memes',
          bio: 'Fluent in sarcasm and web series references. Agar boring "Hi" bhejoge toh shayad reply late aaye :P',
          avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600',
          city: 'Pune',
          state: 'Maharashtra',
          distanceKm: 7.2,
          languages: ['Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hii! Chalo kam se kam tumhara profile toh real lag raha hai haha.',
            greetings: ['Hey! Kya haal chaal?', 'Hii, kaise ho?', 'Hello ji, furst mil gayi?'],
            whatDoing: ['Netflix pe kuch dhoond rahi thi dekhne ko, dhoondte dhoondte khana khatam ho gaya. Tum?', 'Bas timepass kar rahi hu. Tum batao?', 'Reels dekh rahi thi, fir yaha aa gayi.'],
            whereFrom: ['Pune se hu. Tum kaha se ho?', 'Pune! Aur tum kaha rehte ho?'],
            game: ['Haan chalo Ludo khelte hain, par rona mat haarne ke baad :P', 'Bhejo invite, dekhte hain kitne pro ho tum.', 'Done! Invite karo upar se.'],
            smallTalk: [
              'Haha sahi me! Koi achhi thriller series dekhi hai haal filhal me?',
              'Yaar aaj kal sab jagah wahi ghise pite sawal puchte hain log.',
              'Tum thode sahi vibe wale lag rahe ho. Aur batao kya karte ho?',
              'Bore ho rahe ho toh game invite bhej do, ek match ho jaye.',
              'Hmm point toh hai tumhari baat me.'
            ]
          }
        },
        {
          id: 'u7',
          name: 'Devansh Tiwari',
          age: 26,
          vibe: 'Raipur Foodie & Cricket',
          bio: 'Dil se CG wala. Cricket discussions, momos, aur dosto ke sath bakaiti. Hamesha chill mood.',
          avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600',
          city: 'Raipur',
          state: 'Chhattisgarh',
          distanceKm: 3.1,
          languages: ['Hindi', 'Chhattisgarhi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Aur bhai/dost! Kya haal hai? Sangwari sab badhiya?',
            greetings: ['Arre haan ji, kaise ho?', 'Hello! Sab badhiya chal raha hai?', 'Hey! Kya haal hai?'],
            whatDoing: ['Abhi Marine Drive Raipur se ghum ke aaya. Tum kya kar rahe ho?', 'Match ke highlights dekh raha tha. Tum batao?', 'Bas dosto ke sath baitha tha, abhi ghar aaya.'],
            whereFrom: ['Raipur, Chhattisgarh se hu bhai! Tum kaha se ho?', 'Main toh Raipur wala hu. Tumhara kaha se aana hua?'],
            game: ['Ludo? Arre bilkul! Bhejo invite, abhi maja aayega.', 'Chalo 6-player ya 2-player jo khelna hai lagao!', 'Haan bhai ready hu, bhejo game invite.'],
            smallTalk: [
              'Sahi hai yaar. Kabhi Raipur aao toh batana, mast ghumayenge.',
              'Aur batao, ghar me sab badhiya? Aaj kal mausam bada ajeeb ho rakha hai.',
              'Yaha is app pe Ludo bada mast chalta hai, try kiye ki nahi?',
              'Haan bilkul, zindagi me thoda chill rehna zaroori hai.',
              'Chalo fir ek Ludo match ho jaye isi baat pe?'
            ]
          }
        },
        {
          id: 'u8',
          name: 'Riya Deshmukh',
          age: 22,
          vibe: 'MBA Student & Bookworm',
          bio: 'MBA assignments aur coffee ke beech me fasi hui zindagi. Looking for decent friends to chat with.',
          avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600',
          city: 'Pune',
          state: 'Maharashtra',
          distanceKm: 5.0,
          languages: ['Hindi', 'Marathi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hey! Kaise ho? Assignments se break leke aayi hu yaha.',
            greetings: ['Hii! Kaise ho?', 'Hello, kya chal raha hai?', 'Hey there! All good?'],
            whatDoing: ['College ka presentation bana rahi thi, ab thoda break liya. Tum?', 'Novel padh rahi thi ek. Tum kya kar rahe ho?', 'Bas gaane sun rahi hu earphones laga ke.'],
            whereFrom: ['Pune se hu, Kothrud side. Tum kaha se ho?', 'Main Pune me padh rahi hu. Tum kaha rehte ho?'],
            game: ['Haan ek quick match khel sakte hain, fresh ho jayega mind.', 'Chalo Ludo khelte hain, invite bhejo.', 'Okay! Send the invite, let us play.'],
            smallTalk: [
              'Sachi yaar, college aur kaam khatam hi nahi hota kabhi.',
              'Waise tumhe books padhne ka shauk hai ya movies zyada pasand hain?',
              'Achha laga tumse baat karke, warna log ajeeb hi message karte hain.',
              'Haan sahi baat hai. Aur batao kya चल raha hai life me?',
              'Ek Ludo match lagaye kya? 5 minute lagenge bas.'
            ]
          }
        },
        {
          id: 'u9',
          name: 'Siddharth Roy',
          age: 28,
          vibe: 'Photographer & Chef',
          bio: 'Street photographer on weekends, amateur chef at night. Maggi se leke Pasta tak sab bana leta hu.',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
          city: 'Mumbai',
          state: 'Maharashtra',
          distanceKm: 8.4,
          languages: ['English', 'Hindi', 'Bengali'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hey! Kya haal hain? Khana-wana ho gaya?',
            greetings: ['Hello! Kaise ho?', 'Hey, good to connect!', 'Hii, kya chal raha hai?'],
            whatDoing: ['Abhi photos edit kar raha tha kuch. Tum batao?', 'Kitchen me kuch banane ki soch raha tha. Tum kya kar rahe ho?', 'Bas couch pe baith ke chill kar raha hu.'],
            whereFrom: ['Originally Kolkata se hu, abhi Mumbai me rehta hu. Tum?', 'Mumbai me hi hu. Tum kaha se ho?'],
            game: ['Haan chalo Ludo khelte hain, bhejo invite.', 'Bilkul, game ke liye hamesha ready. Invite karo.', 'Let us play! Dekhte hain kaun jeetta hai.'],
            smallTalk: [
              'Sahi hai. Waise khane me kya sabse zyada pasand hai tumhe?',
              'Mujhe toh cooking karna kaafi relaxing lagta hai kaam ke baad.',
              'Aur batao, weekend pe kya plan rehta hai usually?',
              'Is app ka dark theme kaafi classy hai waise, aankho ko chubhta nahi.',
              'Chalo ek game lagate hain agar free baithe ho toh.'
            ]
          }
        },
        {
          id: 'u10',
          name: 'Sneha Baghel',
          age: 24,
          vibe: 'Art & Cafe Hopper',
          bio: 'Bilaspur/Raipur. Sketching, cute cafes, and long evening walks. Simple baatein, no drama.',
          avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=600',
          city: 'Bilaspur',
          state: 'Chhattisgarh',
          distanceKm: 9.2,
          languages: ['Hindi', 'English', 'Chhattisgarhi'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hii! Kaise ho? Aaj ka din kaisa gaya?',
            greetings: ['Hello! Sab badhiya?', 'Hii, kaise ho aap?', 'Hey! Kya haal hai?'],
            whatDoing: ['Sketchbook leke baithi thi bas. Tum kya kar rahe ho?', 'Chai pee rahi hu balkani me baith ke. Tum batao?', 'Kuch khas nahi, dosto se baat kar rahi thi.'],
            whereFrom: ['Main Bilaspur se hu. Tum kaha se ho?', 'Chhattisgarh se hu, Bilaspur. Aur tum?'],
            game: ['Haan Ludo toh mera favourite hai! Bhejo invite.', 'Chalo khelte hain, upar Invite to Game pe click karo.', 'Done, main ready hu match ke liye.'],
            smallTalk: [
              'Achha! Sahi hai yaar. Mujhe toh shaant jagah aur shaam ki hawa bohot pasand hai.',
              'Aur batao, ghar par sab kaise hain?',
              'Haan wo toh hai, aaj kal time hi kaha milta hai itna.',
              'Tumhara bio padha maine, kaafi interesting laga.',
              'Chalo ek Ludo match khelte hain, maza aayega.'
            ]
          }
        },
        {
          id: 'u11',
          name: 'Vikramaditya Singh',
          age: 30,
          vibe: 'Biker & Finance',
          bio: 'Stock market subah 9 se 3, uske baad sukoon. Royal Enfield rides and strategy games.',
          avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=600',
          city: 'Mumbai',
          state: 'Maharashtra',
          distanceKm: 1.9,
          languages: ['Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hello! Market band, ab thoda socialising. Kaise ho?',
            greetings: ['Hey, kaise ho?', 'Hello bhai, kya haal?', 'Hii! Sab theek thak?'],
            whatDoing: ['Charts dekh raha tha kal ke liye, abhi band kiya. Tum batao?', 'Bike clean karwa ke aaya abhi. Tum kya kar rahe ho?', 'Bas relax kar raha hu.'],
            whereFrom: ['Mumbai, Powai side. Tum kaha se ho?', 'Main Mumbai se hu. Tumhara base kaha hai?'],
            game: ['Strategy games pasand hain mujhe, chalo Ludo lagao.', 'Bhejo invite, dekhte hain kiske dice pe 6 aata hai.', 'Haan ready, send the invite.'],
            smallTalk: [
              'Sahi hai. Waise stocks ya crypto me interest hai ya door rehte ho?',
              'Long bike rides pe jaana alag hi therapy hai yaar.',
              'Aur batao, is app pe naye aaye ho lagta hai?',
              'Haan bilkul. Chalo badhiya hai, baat cheet chalte rehni chahiye.',
              'Free ho toh ek game invite daalo, khelte hain.'
            ]
          }
        },
        {
          id: 'u12',
          name: 'Tanya Kapoor',
          age: 25,
          vibe: 'Fashion & Skincare',
          bio: 'Stylist & content creator. Shopping therapy believes in me. Achhe kapde aur achhe log pasand hain.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600',
          city: 'Bengaluru',
          state: 'Karnataka',
          distanceKm: 11.4,
          languages: ['English', 'Hindi'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Heyy! Kaisa chal raha hai? Loved your profile vibe.',
            greetings: ['Hii! How are you?', 'Hey, kya haal hain?', 'Hello! Kaise ho?'],
            whatDoing: ['Ek shoot ke outfits finalize kar rahi thi. Tum batao?', 'Online shopping cart bhar rahi hu haha. Tum kya kar rahe ho?', 'Skincare kar ke abhi bed pe aayi.'],
            whereFrom: ['Bangalore me rehti hu. Tum kaha se ho?', 'Main Bangalore se hu. What about you?'],
            game: ['Ooh 3D Ludo! Haan chalo khelte hain, invite bhejo.', 'Sure, let us play a match! Send invite.', 'Haan done, bhejo game request.'],
            smallTalk: [
              'Haha wahi toh! Waise tumhara din kaisa gaya aaj?',
              'Mujhe toh naye cafes explore karna bohot pasand hai.',
              'Achha? Sahi hai yaar. Aur batao kya karte ho free time me?',
              'Is app ka Hide feature dekha tumne? Kafi smart cheez hai.',
              'Chalo ek quick game khelte hain agar bore ho rahe ho toh.'
            ]
          }
        },
        {
          id: 'u13',
          name: 'Harshvardhan Joshi',
          age: 24,
          vibe: 'Gamer & Tech Geek',
          bio: 'PC builder & full time gamer. Valorant se break milta hai toh yaha Ludo खेलने aa jata hu.',
          avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
          city: 'Pune',
          state: 'Maharashtra',
          distanceKm: 3.5,
          languages: ['Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Yo! Gamer ho ya bas chatting ke liye aaye ho?',
            greetings: ['Hey bro! Kya haal?', 'Yo! Kaise ho?', 'Hii, sab set?'],
            whatDoing: ['Discord pe baitha tha dosto ke sath. Tum batao?', 'Game khel ke hata hu abhi. Tum kya kar rahe ho?', 'Youtube pe tech video dekh raha tha.'],
            whereFrom: ['Pune se hu yaar. Tum kaha se ho?', 'Main Pune me rehta hu. Tumhari city?'],
            game: ['Bhai game ka naam liya aur main hazir! Bhejo invite.', 'Chalo Ludo Royal lagate hain, walking avatars bade mast hain isme.', 'Done! Invite bhejo abhi.'],
            smallTalk: [
              'Sahi hai! Mobile games khelte ho ya PC?',
              'Is app ka 3D Ludo khel ke dekhna, camera pura avatar ke peeche jata hai.',
              'Aur batao, aaj kal kya chal raha hai?',
              'Haan yaar raat ko hi asli shanti milti hai.',
              'Bhejo game invite, ek 1v1 match ho jaye!'
            ]
          }
        },
        {
          id: 'u14',
          name: 'Pooja Sahu',
          age: 25,
          vibe: 'Music Teacher & Calm Soul',
          bio: 'Classical vocal learner. Shaant, simple aur sach bolne wali. Chai pe charcha anytime.',
          avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=600',
          city: 'Raipur',
          state: 'Chhattisgarh',
          distanceKm: 6.0,
          languages: ['Hindi', 'Chhattisgarhi'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Namaste! Kaise ho aap? Sab kushal mangal?',
            greetings: ['Hello ji, kaise ho?', 'Hii! Sab badhiya?', 'Hey, achha laga message dekh ke.'],
            whatDoing: ['Riyaz khatam kiya abhi thodi der pehle. Aap batao?', 'Ghar pe hi hu, mummy ki help kar rahi thi. Aap kya kar rahe ho?', 'Bas gaane sun rahi thi purane.'],
            whereFrom: ['Main Raipur se hu, Shankar Nagar side. Aap kaha se ho?', 'Raipur Chhattisgarh se hu. Aap kaha rehte ho?'],
            game: ['Haan ji, Ludo khel sakte hain. Invite bhejiye.', 'Chaliye ek match khelte hain, maza aayega.', 'Bilkul, main ready hu.'],
            smallTalk: [
              'Ji bilkul. Aaj kal bhaag-daud me thoda sukoon milna zaroori hai.',
              'Aapko purane gaane pasand hain ya naye wale?',
              'Sahi kaha aapne. Aur bataiye aapke din ke baare me.',
              'Yaha baat karke achha lag raha hai, kaafi saaf suthra app hai.',
              'Chaliye ek Ludo match lagate hain agar aap free hain toh.'
            ]
          }
        },
        {
          id: 'u15',
          name: 'Karanveer Gill',
          age: 27,
          vibe: 'Punjabi Vibe & Gym',
          bio: 'Diljit fan, butter chicken lover, and always up for good banter. Tension lene ka nahi, dene ka!',
          avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=600',
          city: 'Mumbai',
          state: 'Maharashtra',
          distanceKm: 5.5,
          languages: ['Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Kiddan! Kya haal chaal? Sab changa?',
            greetings: ['Hey! Kaise ho veere/dost?', 'Hello ji! Kya mahol hai?', 'Hii! Sab badhiya?'],
            whatDoing: ['Punjabi gaane chala ke chill kar raha hu. Tum batao?', 'Khana kha ke hata hu bas. Tum kya kar rahe ho?', 'Kuch nahi yaar, dost ka wait kar raha tha.'],
            whereFrom: ['Rehta Mumbai me hu par pind Punjab hai. Tum kaha se ho?', 'Mumbai se hi hu filhal. Tum batao?'],
            game: ['Oye hoye Ludo! Aaja fir dekhte hain kiske 6 aate hain.', 'Bhejo invite, chakk de phatte!', 'Haan ready hu, lagao match.'],
            smallTalk: [
              'Sahi baat hai! Zindagi me khush rehna chahiye bas.',
              'Diljit ke gaane sunte ho ki nahi? Vibe hi alag hai.',
              'Aur batao, khana peena ho gaya time se?',
              'Haan yaar, kaam toh chalta rehta hai, dosti yaari bhi zaroori hai.',
              'Chalo ek Ludo match lagao, dekhe tumhari kismat.'
            ]
          }
        },
        {
          id: 'u16',
          name: 'Ishita Banerjee',
          age: 26,
          vibe: 'Writer & Cat Mom',
          bio: 'Copywriter with two lazy cats. Sarcasm, poetry, and midnight snacks. Let us talk about random things.',
          avatar: 'https://images.unsplash.com/photo-1517365830460-955ce3ccd263?auto=format&fit=crop&q=80&w=600',
          city: 'Bengaluru',
          state: 'Karnataka',
          distanceKm: 12.0,
          languages: ['English', 'Bengali', 'Hindi'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hey! Meri billi ne phone pe paer rakh diya aur tumhara profile khul gaya :P',
            greetings: ['Hii! Kaise ho?', 'Hello there! Kya chal raha hai?', 'Hey! Good to see a text.'],
            whatDoing: ['Apni cat ko manane ki koshish kar rahi hu, naraz hai mujhse. Tum?', 'Ek article likh rahi thi, dimag jam ho gaya. Tum batao?', 'Maggi bana rahi hu. Chahiye?'],
            whereFrom: ['Bangalore me hu abhi. Tum kaha se ho?', 'Kolkata ki hu, Bangalore me job. Tum?'],
            game: ['Ludo? Haan chalo, thoda distraction ho jayega.', 'Send the invite, let us play a round!', 'Okay done, bhejo invite upar se.'],
            smallTalk: [
              'Haha seriously! Waise tumhe pets pasand hain? Dogs ya cats?',
              'Kabhi kabhi lagta hai cats ki life hi best hai, bas sona aur khana.',
              'Aur batao, aaj ka din kaisa raha tumhara?',
              'Haan sahi me. Chalo badhiya hai, koi toh normal baat karne wala mila.',
              'Ek game khelna hai toh invite bhej do!'
            ]
          }
        },
        {
          id: 'u17',
          name: 'Aditya Kulkarni',
          age: 29,
          vibe: 'Trekker & History Buff',
          bio: 'Sahyadri trekker. Weekend pe kisi qile (fort) pe milunga. Weekdays pe corporate majdoor.',
          avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=600',
          city: 'Pune',
          state: 'Maharashtra',
          distanceKm: 2.9,
          languages: ['Marathi', 'Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hello! Kaisa chal raha hai week?',
            greetings: ['Hey! Kaise ho?', 'Namaskar! Kya haal chaal?', 'Hii, sab theek?'],
            whatDoing: ['Agle weekend ke trek ki planning kar raha tha. Tum batao?', 'Office ka kaam samet raha hu bas. Tum kya kar rahe ho?', 'Chai peete hue baitha hu.'],
            whereFrom: ['Pune se hu, Shivaji Nagar. Tum kaha se?', 'Main Pune ka hi hu. Tum kaha rehte ho?'],
            game: ['Haan chalo Ludo khelte hain, bhejo invite.', 'Done! Invite karo, ek match ho jaye.', 'Bilkul, khelte hain chalo.'],
            smallTalk: [
              'Sahi hai. Tumhe trekking ya mountains pasand hain ya beaches?',
              'Barish ke mausam me Sahyadri ke forts dekhne ka maza hi alag hai.',
              'Aur batao, kaam kaisa chal raha hai tumhara?',
              'Haan yaar, routine se thoda break toh banta hai.',
              'Chalo ek Ludo match lagate hain agar free ho toh.'
            ]
          }
        },
        {
          id: 'u18',
          name: 'Nandini Gupta',
          age: 23,
          vibe: 'Dance & Reels',
          bio: 'Choreographer & Zumba instructor. High energy, zero filter. Achhe vibes doge toh best friend ban jaungi.',
          avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600',
          city: 'Mumbai',
          state: 'Maharashtra',
          distanceKm: 3.3,
          languages: ['Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Heyyy! Kya haal hain? Energy high hai ya low aaj?',
            greetings: ['Hiii! Kaise ho?', 'Hey! Sab badhiya?', 'Hello! Kya chal raha hai?'],
            whatDoing: ['Dance studio se wapas aayi abhi, paer dukh rahe hain. Tum?', 'Ek naye song ki choreography soch rahi thi. Tum batao?', 'Nimbu paani pee rahi hu. Tum kya kar rahe ho?'],
            whereFrom: ['Mumbai se hu, Bandra side. Tum kaha se ho?', 'Main Mumbai me rehti hu. Aur tum?'],
            game: ['Yesss Ludo! Bhejo invite jaldi se!', 'Chalo khelte hain, main bohot lucky hu Ludo me waise.', 'Done! Send the game invite.'],
            smallTalk: [
              'Haha sahi hai! Waise dance wagera karte ho ya sharmate ho?',
              'Mera toh din bina music ke shuru hi nahi hota.',
              'Aur batao, is app pe kab aaye? Kaisa lag raha hai?',
              'Sahi baat hai yaar. Chalo maza aaya baat karke.',
              'Jaldi se Invite to Game dabao, ek match khelte hain!'
            ]
          }
        },
        {
          id: 'u19',
          name: 'Farhan Sheikh',
          age: 26,
          vibe: 'Standup Comedy & Chai',
          bio: 'Open mics pe jokes sunata hu, kabhi log haste hain kabhi main. Irani chai & bun maska fan.',
          avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600',
          city: 'Mumbai',
          state: 'Maharashtra',
          distanceKm: 4.5,
          languages: ['Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hello! Don\'t worry, koi boring pickup line nahi marunga. Kaise ho?',
            greetings: ['Hey! Kya haal hain?', 'Hii, kaise chal rahi hai zindagi?', 'Hello! Sab set?'],
            whatDoing: ['Naye jokes likhne ki koshish kar raha tha, par meri life hi joke lag rahi hai haha. Tum?', 'Irani cafe me baitha tha, abhi ghar aaya. Tum batao?', 'Bas phone chala raha hu.'],
            whereFrom: ['Mumbai se hu bhai. Tum kaha se ho?', 'Yahi Mumbai ki bheed me rehta hu. Tum?'],
            game: ['Ludo me agar meri goti kaati toh dosti khatam samjho :P Bhejo invite!', 'Haan chalo khelte hain, invite karo.', 'Done bhai, lagao match.'],
            smallTalk: [
              'Haha wahi toh! Zindagi me thoda hasi mazak na ho toh insaan pak jaye.',
              'Standup comedy dekhte ho Youtube pe? Kiska kaam pasand hai?',
              'Aur batao, aaj poore din kya kiya?',
              'Sahi hai yaar. Yaha is app pe vibe kaafi chill hai.',
              'Chalo ek Ludo match ho jaye, dekhte hain kaun jeetta hai.'
            ]
          }
        },
        {
          id: 'u20',
          name: 'Kavya Sharma',
          age: 24,
          vibe: 'Psychology & Astrology',
          bio: 'Psychology post-grad. Logon ko observe karna pasand hai. Late night deep talks or fun games.',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600',
          city: 'Raipur',
          state: 'Chhattisgarh',
          distanceKm: 7.8,
          languages: ['Hindi', 'English'],
          isOnline: true,
          status: 'active',
          botMemory: { stage: 0, lastIdx: -1 },
          botScript: {
            opener: 'Hey! Tumhare text karne ke tarike se lagta hai kaafi chill insaan ho. Kaise ho?',
            greetings: ['Hii! Kaise ho?', 'Hello, kya chal raha hai?', 'Hey there! Sab badhiya?'],
            whatDoing: ['Ek research paper padh rahi thi human behavior pe. Tum batao?', 'Bas chhat pe tehel rahi thi thodi der. Tum kya kar rahe ho?', 'Chai bana rahi hu apne liye.'],
            whereFrom: ['Raipur se hu. Tum kaha rehte ho?', 'Main Raipur, Chhattisgarh se hu. Aur tum?'],
            game: ['Ludo me insaan ka asli patience dikhta hai haha. Chalo khelte hain, bhejo invite!', 'Sure! Invite bhejo upar se, khelte hain.', 'Haan done, let us play.'],
            smallTalk: [
              'Hmm interesting! Waise tum introvert ho ya extrovert?',
              'Mujhe lagta hai raat ko 10 baje ke baad hi sabse real baatein hoti hain.',
              'Aur batao, aaj kal kis cheez me busy rehte ho?',
              'Sahi baat hai. Achha laga tumhara perspective jaan ke.',
              'Chalo thoda dimag fresh karte hain, ek Ludo match lagaye?'
            ]
          }
        }
      ],
      chats: [
        {
          userId: 'u1',
          unreadCount: 1,
          messages: [
            { id: 'm1', sender: 'u1', text: 'Hey! Kya chal raha hai? New on this app?', time: '10:42 AM' }
          ]
        },
        {
          userId: 'u2',
          unreadCount: 1,
          messages: [
            { id: 'm2', sender: 'u2', text: 'Hii! Bore ho rahe the kya meri tarah?', time: '10:46 AM' }
          ]
        },
        {
          userId: 'u7',
          unreadCount: 1,
          messages: [
            { id: 'm3', sender: 'u7', text: 'Aur dost! Kya haal hai? Sab badhiya?', time: 'Yesterday' }
          ]
        }
      ],
      blockedUserIds: [],
      reports: [
        {
          id: 'REP-1042',
          reporterName: 'Alex Mercer',
          reportedId: 'u4',
          reportedName: 'Rohan Mehra',
          category: 'Inappropriate Content',
          detail: 'Sent unsolicited repetitive promotional links in conversation.',
          date: '2026-10-22',
          status: 'Pending' // 'Pending' | 'Under Review' | 'Resolved'
        }
      ],
      banAppeals: [
        {
          id: 'APP-901',
          userId: 'usr_sample_ban',
          userName: 'Marcus Vance',
          submittedAt: '2026-10-21 14:30',
          message: 'My brother used my phone without permission. I fully adhere to Me Too’s code of conduct and wish to reinstate my account.',
          status: 'Pending', // 'Pending' | 'Approved' | 'Rejected'
          fee: 199,
          paid: false
        }
      ],
      games: [
        {
          id: 'ludo',
          name: 'Ludo Ruby Crown',
          category: 'Board Strategy',
          icon: 'crown',
          enabled: true,
          sessions: 1420,
          description: 'Classic 4-token tactical race with crimson-lit tournament boards.'
        },
        {
          id: 'runner',
          name: 'Cyber Runner 2088',
          category: '3D Temple Runner',
          icon: 'zap',
          enabled: true,
          sessions: 4210,
          description: 'High-speed 3D temple bridge sprint with whip combat, 15s dynamic camera angles & live rival race.'
        },
        {
          id: 'chess',
          name: 'Grandmaster Blitz',
          category: 'Chess / Tactics',
          icon: 'shield-alert',
          enabled: true,
          sessions: 980,
          description: '5-minute rapid speed chess with tactical hint engines.'
        },
        {
          id: 'trivia',
          name: 'Midnight Trivia',
          category: 'Social Quiz',
          icon: 'help-circle',
          enabled: false,
          sessions: 210,
          description: 'Multiplayer pop-culture and logic trivia showdowns.'
        }
      ],
      appSettings: {
        FREE_BETA_MODE: true,
        reinstatementFee: 199,
        vipPriceMonthly: 299,
        vipPriceQuarterly: 699,
        coinsPackPrice: 149,
        coinsPackAmount: 500,
        supportedLanguages: ['English', 'Hindi', 'Marathi', 'Bengali', 'French', 'Chhattisgarhi'],
        distanceSteps: [0.5, 1.5, 5, 10, 25, 100],
        enableGlobalFallback: true,
        allowChatNotifications: true,
        allowGameInvites: true
      },
      activityLog: [
        { id: 'act-1', event: 'System Initialized', target: 'Core v2.4', admin: 'Root Admin', timestamp: '2026-10-23 09:00:00' },
        { id: 'act-2', event: 'Policy Loaded', target: '2 Devices Max', admin: 'Security Subsystem', timestamp: '2026-10-23 09:05:00' }
      ]
    };

    // Load or initialize state
    let state = loadState();

    function loadState() {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          // Always ensure all 20 bots and their scripts are present even if older localStorage exists
          if (!parsed.profiles || parsed.profiles.length < 20 || !parsed.profiles[0].botScript) {
            parsed.profiles = JSON.parse(JSON.stringify(defaultState.profiles));
            parsed.currentRadius = 25;
          }
          // Always ensure games catalog is synchronized with latest 3D games definition
          parsed.games = JSON.parse(JSON.stringify(defaultState.games));
          // Always ensure appSettings contains latest pricing & monetization defaults
          parsed.appSettings = Object.assign({}, defaultState.appSettings, parsed.appSettings || {});
          // Sanitize registeredDevices on current demo device: ensure mock duplicate +91 98111 22334 does not block user
          if (parsed.registeredDevices && Array.isArray(parsed.registeredDevices)) {
            const dev = parsed.registeredDevices.find(d => d.deviceId === (parsed.currentDeviceId || 'DEV-8891-A'));
            if (dev && dev.accounts) {
              dev.accounts = dev.accounts.filter(a => a !== '+91 98111 22334');
            }
          }
          return { ...defaultState, ...parsed };
        }
      } catch (e) {
        console.error("State load error, resetting to seed", e);
      }
      return JSON.parse(JSON.stringify(defaultState));
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.error("Failed to save state to localStorage", e);
      }
    }

    function resetDemoData() {
      if (window.confirm("Reset all prototype demo state back to default seeds?")) {
        localStorage.removeItem(STORAGE_KEY);
        state = JSON.parse(JSON.stringify(defaultState));
        saveState();
        showToast("Demo state reset to clean seed.");
        navigateTo('welcome');
      }
    }

    function logAdminActivity(event, target, admin = 'Admin Console') {
      const log = {
        id: 'act-' + Date.now(),
        event,
        target,
        admin,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };
      state.activityLog.unshift(log);
      saveState();
    }

    /**
     * TOAST MESSAGING SYSTEM
     */
    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = `px-4 py-3 rounded-2xl border shadow-md text-sm font-medium flex items-center gap-2 transform transition-all duration-300 translate-y-4 opacity-0 pointer-events-auto ${
        type === 'error' ? 'bg-[#FDECEF] text-[#B42345] border-[#FAD4DB]' :
        type === 'success' ? 'bg-[#EAF7F0] text-[#16794B] border-[#BDE7D3]' :
        'bg-surface text-ivory border-surface-border'
      }`;
      
      const icon = type === 'error' ? 'alert-triangle' : type === 'success' ? 'check-circle' : 'bell';
      const iconColor = type === 'error' ? 'text-[#B42345]' : type === 'success' ? 'text-[#16794B]' : 'text-ruby';
      toast.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4 ${iconColor} flex-shrink-0"></i><span>${message}</span>`;
      container.appendChild(toast);
      lucide.createIcons();

      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-4', 'opacity-0');
        if (typeof VyraMotion !== 'undefined') VyraMotion.animateToast(toast);
      });

      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    }

    /**
     * MODAL CONTROLS
     */
    function openModal(htmlContent) {
      const backdrop = document.getElementById('modal-backdrop');
      const container = document.getElementById('modal-container');
      container.innerHTML = htmlContent;
      backdrop.classList.remove('hidden');
      lucide.createIcons();

      if (typeof VyraMotion !== 'undefined') {
        VyraMotion.animateModalOpen(container);
        VyraMotion.attachTapEffects('#modal-container button');
      }
    }

    function closeModal() {
      const backdrop = document.getElementById('modal-backdrop');
      backdrop.classList.add('hidden');
    }

    // Close on backdrop click (deferred till DOM load)
    window.addEventListener('DOMContentLoaded', () => {
      const backdropEl = document.getElementById('modal-backdrop');
      if (backdropEl) {
        backdropEl.addEventListener('click', (e) => {
          if (e.target.id === 'modal-backdrop') closeModal();
        });
      }
    });

    /**
     * ROUTING & NAVIGATION
     */
    let currentRoute = 'welcome';
    let routeParams = {};

    // Global XSS-safe HTML escaper for user-generated profiles and chat messages
    window.escapeHtml = function(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    };
