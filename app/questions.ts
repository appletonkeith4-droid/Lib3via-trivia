export type Level = 0 | 1 | 2;
export type Q = [Level, string, string, string, string, string, string];

// Sources used for the MLMA and music questions (check these before adding more):
// 2020: musicinafrica.net/node/142112
// 2022: musicinafrica.net/magazine/mtn-liberia-music-awards-2022-all-winners
// 2023: musicinafrica.net/magazine/mtn-liberia-music-awards-2023-all-winners
// 2023: thenewdawnliberia.com/?p=76759
// 2024: geezliberia.com/2024/12/mlma-2024-full-list-of-all-the-winners
// Kpanto and Kobazzie: their Wikipedia pages

export const LEVELS = ["Easy", "Medium", "Hard"] as const;

export const BANK: Record<string, Q[]> = {
  Music: [
    
    // FIXED: Separates Kobazzie's award from his song Bounce.
    [1, "Who won Afropop Artist of the Year at the 2019 Tunes Liberia Music Awards?", "Kobazzie", "JZyno", "CIC", "TeddyRide", "Kobazzie also released Bounce, whose remix featured Davido."],

    [1, "In which MLMA category did Eric Geso win in 2022?", "Traditional Artist of the Year", "Gospel Artist of the Year", "Reggae/Dancehall Artist of the Year", "DJ of the Year", "He also shared Song of the Year and Collaboration of the Year honors that night."],

    // FIXED: Corrected the artist's name.
    [1, "Beenieking BS2 won which category at the 2023 MLMAs?", "Reggae/Dancehall Artist of the Year", "Gospel Artist of the Year", "Hip Hop Artist of the Year", "Producer of the Year", "Reggae/Dancehall is one of more than 20 MLMA categories."],

    [2, "Which song won J Borbor the Traditional Gbema Song of the Year at the 2023 MLMAs?", "Talk It", "Go Low", "Charger", "Find A Friend", "“Go Low” is Kobazzie’s, “Charger” is Kpanto’s and “Find A Friend” is TeddyRide’s."],

    [2, "Which Nigerian star featured on the remix of Kobazzie’s “Bounce”?", "Davido", "Burna Boy", "Wizkid", "Rema", "Kobazzie also won New Artist of the Year at the 2016 Liberia Music Awards."],

    [2, "Who featured on Kpanto’s “Dey Say,” the 2021 MLMA Collaboration of the Year winner?", "PCK", "Eric Geso", "TeddyRide", "Nuchie Meek", "Kpanto also won Artist of the Year in 2021."],
  
    [0, "What does MLMA stand for?", "MTN Liberia Music Awards", "Monrovia Live Music Awards", "Made in Liberia Music Awards", "Music Lovers’ Merit Awards", "The awards are sponsored by Lonestar Cell MTN."],

    [0, "Who won Artist of the Year at the 2024 MLMAs?", "CIC", "JZyno", "Kobazzie", "TeddyRide", "CIC also won Song of the Year for “Congratulations.”"],

    [0, "Who won Artist of the Year at the 2022 MLMAs?", "TeddyRide", "Kpanto", "Nuchie Meek", "Eric Geso", "TeddyRide also took Song, Album and Collaboration of the Year."],

    [1, "Who won Artist of the Year at the 2023 MLMAs?", "Nuchie Meek", "JZyNo", "MC Caro", "J Slught", "He also won Hipco/Trapco Artist and Song of the Year."],

    [1, "Who won Artist of the Year at the 2020 MLMAs?", "Eric Geso", "Kpanto", "CO.Z", "Trille", "The 2020 ceremony was held in Monrovia."],

    [1, "Who won Artist of the Year at the 2021 MLMAs?", "Kpanto", "Eric Geso", "TeddyRide", "Nuchie Meek", "Kpanto’s album Sound from the Xtreetz won Album of the Year."],

    [2, "Which singer won both Female Artist of the Year and New Artist of the Year at the 2023 MLMAs?", "Anitram", "MC Caro", "Faithvonic", "Lortonio", "MC Caro won Album of the Year that night."],

    [2, "Whose album Home and Beyond won Album of the Year at the 2020 MLMAs?", "J Slught", "MC Caro", "Eric Geso", "Trille", "MC Caro won Female Artist of the Year at that ceremony."],

    [2, "Which artist won Video of the Year at the 2023 MLMAs for “Go Low”?", "Kobazzie", "JZyNo", "Kpanto", "CIC", "Sayou Tequah won Video Director of the Year that night."],
  ],

  Government: [
    [0, "What is the capital of Liberia?", "Monrovia", "Buchanan", "Gbarnga", "Harper", "Monrovia is in Montserrado County."],

    [0, "Which two chambers make up Liberia’s Legislature?", "Senate and House of Representatives", "Senate and Council of Elders", "Assembly and Cabinet", "House of Lords and Commons", "Both chambers meet at the Capitol Building in Monrovia."],

    [0, "Who won Liberia’s 2023 presidential election?", "Joseph Boakai", "George Weah", "Alexander Cummings", "Prince Johnson", "He defeated George Weah in a runoff."],

    [1, "How long is one presidential term in Liberia?", "6 years", "4 years", "5 years", "7 years", "A president can serve a maximum of two terms."],

    [1, "How many senators sit in Liberia’s Senate?", "30", "15", "73", "100", "Each of the 15 counties elects two senators."],

    [1, "What is Liberia’s national motto?", "The love of liberty brought us here", "Unity, Peace, Progress", "Freedom and Justice", "Forward Together", "The motto appears on the national seal."],

    [2, "How many members does Liberia’s House of Representatives have?", "73", "30", "64", "100", "Seats are allocated by population."],

    [2, "In which year did Liberia’s current constitution take effect?", "1986", "1847", "1944", "2005", "It replaced the constitution of 1847."],

    [2, "How many justices sit on Liberia’s Supreme Court?", "5", "3", "7", "9", "One Chief Justice and four Associate Justices."],
  ],

  "Food & Culture": [
    [0, "Which grain is Liberia’s staple food?", "Rice", "Wheat", "Millet", "Maize", "Rice is eaten with soups and stews at most meals."],

    [0, "Which Liberian dish is made from the fruit of the palm tree?", "Palm butter", "Pepper soup", "Dumboy", "Jollof rice", "Palm butter is usually served over rice with meat or fish."],

    [0, "Cassava leaf, a popular Liberian dish, is made from the leaves of which plant?", "Cassava", "Cocoa", "Oil palm", "Coffee", "It is slow-cooked and served over rice."],

    [1, "Which Liberian people created their own syllabic writing system in the 1830s?", "The Vai", "The Kpelle", "The Gio", "The Kru", "The Vai script is one of the few indigenous African writing systems."],

    [1, "Which is the largest ethnic group in Liberia?", "Kpelle", "Bassa", "Kru", "Gio", "Liberia has around 16 ethnic groups."],

    [1, "What is the name of Liberia’s English-based everyday language, spoken alongside official English?", "Kolokwa", "Krio", "Patois", "Pidgin Twi", "Krio is the similar language spoken in neighboring Sierra Leone."],

    [2, "In which decade did Firestone start its huge rubber plantation in Liberia?", "1920s", "1900s", "1950s", "1970s", "The Harbel plantation began in 1926."],

    [2, "Which traditional society initiates girls in many Liberian communities?", "Sande", "Poro", "Gbema", "Zoe", "Sande is also found in neighboring Sierra Leone."],

    [2, "Which traditional society initiates boys in many Liberian communities?", "Poro", "Sande", "Bundu", "Kru", "Poro and Sande have long shaped community life and leadership."],
  ],

  History: [
    [0, "In what year did Liberia declare independence?", "1847", "1822", "1865", "1900", "Independence Day is July 26."],

    [0, "Who was Liberia’s first president?", "Joseph Jenkins Roberts", "William Tubman", "Samuel Doe", "William Tolbert", "Roberts took office in 1848."],

    [0, "Monrovia is named after which US president?", "James Monroe", "Abraham Lincoln", "George Washington", "Thomas Jefferson", "Monroe supported the colonization effort."],

    [1, "Which organization sent the first settlers to the Liberia area in 1822?", "American Colonization Society", "US Navy", "British Anti-Slavery Society", "Peace Corps", "The society was founded in 1816."],

    [1, "Who served as president from 1944 to 1971?", "William V.S. Tubman", "William Tolbert", "Edwin Barclay", "Charles Taylor", "Tubman died in office in 1971."],

    [1, "Who became Africa’s first elected female head of state?", "Ellen Johnson Sirleaf", "Leymah Gbowee", "Ruth Perry", "Wangari Maathai", "She was elected in 2005 and served until 2018."],

    [2, "In which year did Liberia’s second civil war end with a peace agreement?", "2003", "1990", "1997", "2011", "A long UN peacekeeping mission followed."],

    [2, "Which leader seized power in the 1980 coup?", "Samuel Doe", "William Tolbert", "Charles Taylor", "William Tubman", "The coup ended William Tolbert’s presidency."],

    [2, "In which year did Liberia’s first civil war begin?", "1989", "1980", "1985", "1994", "It began in December 1989."],
  ],

  "General Knowledge": [
    [0, "Which ocean lies along Liberia’s coast?", "Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean", "Liberia’s coastline is roughly 580 km long."],

    [0, "How many counties does Liberia have?", "15", "12", "17", "20", "Montserrado is the most populous."],

    [0, "What is Liberia’s official currency?", "Liberian dollar", "CFA franc", "Leone", "Cedi", "US dollars are also widely used."],

    [1, "Which airport is Monrovia’s main international airport?", "Roberts International Airport", "Spriggs Payne Airport", "Kotoka International", "Lungi International", "Spriggs Payne mainly handles domestic flights."],

    [1, "What is Liberia’s international calling code?", "+231", "+232", "+224", "+225", "+232 is Sierra Leone, +224 Guinea, +225 Côte d’Ivoire."],

    [1, "Which time zone does Liberia use?", "GMT", "GMT+1", "GMT+2", "GMT−2", "Liberia does not use daylight saving time."],

    [2, "Which mineral has long been one of Liberia’s top exports?", "Iron ore", "Bauxite", "Uranium", "Coal", "Rubber, gold and timber are also major exports."],

    [2, "Which river forms part of Liberia’s border with Sierra Leone?", "Mano River", "Cavalla River", "St. Paul River", "Cestos River", "The Cavalla River forms part of the border with Côte d’Ivoire."],

    [2, "Gbarnga is the capital of which county?", "Bong", "Nimba", "Lofa", "Grand Gedeh", "Gbarnga is a major commercial hub in central Liberia."],
  ],
};