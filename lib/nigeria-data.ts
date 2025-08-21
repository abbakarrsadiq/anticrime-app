export interface State {
  name: string
  code: string
  lgas: LGA[]
  coordinates: { lat: number; lng: number }
}

export interface LGA {
  name: string
  wards: string[]
  coordinates: { lat: number; lng: number }
}

export const NIGERIAN_STATES: State[] = [
  {
    name: "Abia",
    code: "AB",
    coordinates: { lat: 5.4527, lng: 7.5248 },
    lgas: [
      {
        name: "Aba North",
        coordinates: { lat: 5.1066, lng: 7.3667 },
        wards: ["Ariaria", "Eziama", "Ogbor Hill", "Umuola", "School Road"],
      },
      {
        name: "Aba South",
        coordinates: { lat: 5.0966, lng: 7.3667 },
        wards: ["Cemetery", "Ekeoha", "Girija", "Ngwa Road", "Osisioma"],
      },
      {
        name: "Arochukwu",
        coordinates: { lat: 5.3833, lng: 7.9167 },
        wards: ["Arochukwu I", "Arochukwu II", "Arochukwu III", "Isu", "Ohafia"],
      },
      {
        name: "Bende",
        coordinates: { lat: 5.5667, lng: 7.6333 },
        wards: ["Bende", "Item", "Itumbauzo", "Ozuitem", "Ugwueke"],
      },
      {
        name: "Ikwuano",
        coordinates: { lat: 5.4167, lng: 7.5833 },
        wards: ["Ariam", "Ibere", "Ikwuano", "Oloko", "Usaka"],
      },
    ],
  },
  {
    name: "Adamawa",
    code: "AD",
    coordinates: { lat: 9.3265, lng: 12.3984 },
    lgas: [
      {
        name: "Yola North",
        coordinates: { lat: 9.2081, lng: 12.4811 },
        wards: ["Alkalawa", "Doubeli", "Karewa", "Limawa", "Nassarawo"],
      },
      {
        name: "Yola South",
        coordinates: { lat: 9.1981, lng: 12.4711 },
        wards: ["Ajiya", "Adarawo", "Makama A", "Makama B", "Yolde Pate"],
      },
      {
        name: "Fufure",
        coordinates: { lat: 9.2667, lng: 12.6333 },
        wards: ["Beti", "Farang", "Fufure", "Gurin", "Karlahi"],
      },
      {
        name: "Ganye",
        coordinates: { lat: 8.4167, lng: 12.0833 },
        wards: ["Ganye I", "Ganye II", "Gurum", "Jaggu", "Tola"],
      },
      {
        name: "Girei",
        coordinates: { lat: 9.3667, lng: 12.5333 },
        wards: ["Damare", "Gereng", "Girei", "Modire", "Wuro Dole"],
      },
    ],
  },
  {
    name: "Akwa Ibom",
    code: "AK",
    coordinates: { lat: 5.0077, lng: 7.8536 },
    lgas: [
      {
        name: "Uyo",
        coordinates: { lat: 5.0377, lng: 7.9077 },
        wards: ["Afaha", "Etoi", "Ikono", "Offot", "Use Offot"],
      },
      {
        name: "Ikot Ekpene",
        coordinates: { lat: 5.1817, lng: 7.7142 },
        wards: [
          "Ikot Ekpene Urban I",
          "Ikot Ekpene Urban II",
          "Ikot Ekpene Urban III",
          "Ikot Ekpene Urban IV",
          "Ikot Ekpene Urban V",
        ],
      },
      {
        name: "Eket",
        coordinates: { lat: 4.6417, lng: 7.9242 },
        wards: ["Afaha", "Eket Urban I", "Eket Urban II", "Eket Urban III", "Idua"],
      },
      {
        name: "Oron",
        coordinates: { lat: 4.8167, lng: 8.2333 },
        wards: ["Afaha Okpo", "Okobo", "Oron Urban I", "Oron Urban II", "Udung Uko"],
      },
      {
        name: "Abak",
        coordinates: { lat: 4.9817, lng: 7.7892 },
        wards: ["Abak Urban I", "Abak Urban II", "Abak Urban III", "Midim", "Otoro"],
      },
    ],
  },
  {
    name: "Anambra",
    code: "AN",
    coordinates: { lat: 6.2209, lng: 6.9909 },
    lgas: [
      {
        name: "Awka",
        coordinates: { lat: 6.2209, lng: 7.0719 },
        wards: ["Awka Central", "Awka North", "Awka South", "Ezi-Awka", "Nibo"],
      },
      {
        name: "Onitsha North",
        coordinates: { lat: 6.1667, lng: 6.7833 },
        wards: ["Inland Town", "Odoakpu", "Onitsha North I", "Onitsha North II", "Woliwo"],
      },
      {
        name: "Onitsha South",
        coordinates: { lat: 6.1467, lng: 6.7733 },
        wards: ["Fegge", "Okpoko", "Onitsha South I", "Onitsha South II", "Waterside"],
      },
      {
        name: "Nnewi North",
        coordinates: { lat: 6.0167, lng: 6.9167 },
        wards: ["Nnewi North I", "Nnewi North II", "Nnewi North III", "Otolo", "Uruagu"],
      },
      {
        name: "Idemili North",
        coordinates: { lat: 6.1167, lng: 6.8667 },
        wards: ["Abatete", "Eziowelle", "Ideani", "Nkpor", "Obosi"],
      },
    ],
  },
  {
    name: "Bauchi",
    code: "BA",
    coordinates: { lat: 10.3158, lng: 9.8442 },
    lgas: [
      {
        name: "Bauchi",
        coordinates: { lat: 10.3158, lng: 9.8442 },
        wards: ["Bauchi Central", "Dawaki", "Galambi", "Hardo", "Miri"],
      },
      {
        name: "Azare",
        coordinates: { lat: 11.6667, lng: 10.1833 },
        wards: ["Azare", "Dajin", "Disina", "Dust", "Madara"],
      },
      {
        name: "Misau",
        coordinates: { lat: 11.3167, lng: 10.4833 },
        wards: ["Chiroma", "Disa", "Hardawa", "Misau", "Udubo"],
      },
      {
        name: "Jama'are",
        coordinates: { lat: 11.2167, lng: 10.0667 },
        wards: ["Auyokawa", "Chul", "Galdimari", "Jama'are", "Zungur"],
      },
      {
        name: "Katagum",
        coordinates: { lat: 11.6333, lng: 10.3333 },
        wards: ["Azare", "Bulkachuwa", "Jama'are", "Katagum", "Zungur"],
      },
    ],
  },
  {
    name: "Bayelsa",
    code: "BY",
    coordinates: { lat: 4.7719, lng: 6.0699 },
    lgas: [
      {
        name: "Yenagoa",
        coordinates: { lat: 4.9267, lng: 6.2676 },
        wards: ["Amarata", "Biogbolo", "Epie", "Igbogene", "Yenagoa"],
      },
      {
        name: "Sagbama",
        coordinates: { lat: 5.1567, lng: 6.1967 },
        wards: ["Adagbabiri", "Angalabiri", "Sagbama", "Trofani", "Tungbo"],
      },
      {
        name: "Brass",
        coordinates: { lat: 4.3167, lng: 6.2333 },
        wards: ["Brass", "Okpoama", "Sangana", "Twon-Brass", "Nembe Creek"],
      },
      {
        name: "Ekeremor",
        coordinates: { lat: 5.0167, lng: 5.7167 },
        wards: ["Aleibiri", "Ekeremor", "Foropa", "Kaiama", "Peremabiri"],
      },
      {
        name: "Kolokuma/Opokuma",
        coordinates: { lat: 5.1467, lng: 6.3267 },
        wards: ["Kaiama", "Kolokuma", "Opokuma", "Sabagreia", "Sampou"],
      },
    ],
  },
  {
    name: "Benue",
    code: "BE",
    coordinates: { lat: 7.1906, lng: 8.134 },
    lgas: [
      {
        name: "Makurdi",
        coordinates: { lat: 7.7319, lng: 8.5211 },
        wards: ["Ankpa", "Central", "Fiidi", "Modern Market", "North Bank"],
      },
      {
        name: "Gboko",
        coordinates: { lat: 7.3167, lng: 9.0 },
        wards: ["Gboko Central", "Gboko East", "Gboko North", "Gboko South", "Gboko West"],
      },
      {
        name: "Otukpo",
        coordinates: { lat: 7.1906, lng: 8.134 },
        wards: ["Akpa", "Ehaje", "Otukpo", "Ugbokolo", "Yandev"],
      },
      {
        name: "Katsina-Ala",
        coordinates: { lat: 6.2167, lng: 9.2833 },
        wards: ["Katsina-Ala East", "Katsina-Ala West", "Mbayion", "Tongov", "Yooyo"],
      },
      {
        name: "Vandeikya",
        coordinates: { lat: 6.7833, lng: 9.0667 },
        wards: ["Jootar", "Mbadede", "Mbakuha", "Tsambe", "Vandeikya"],
      },
    ],
  },
  {
    name: "Borno",
    code: "BO",
    coordinates: { lat: 11.8846, lng: 13.1571 },
    lgas: [
      {
        name: "Maiduguri",
        coordinates: { lat: 11.8311, lng: 13.1511 },
        wards: ["Bolori I", "Bolori II", "Fezzan", "Gwange I", "Gwange II"],
      },
      {
        name: "Jere",
        coordinates: { lat: 11.8667, lng: 13.2167 },
        wards: ["Addamari", "Dalori I", "Dalori II", "Jere", "Mairi"],
      },
      {
        name: "Biu",
        coordinates: { lat: 10.6167, lng: 12.1833 },
        wards: ["Biu", "Garubula", "Kwaya Kusar", "Mirnga", "Shaffa"],
      },
      {
        name: "Bama",
        coordinates: { lat: 11.5167, lng: 13.6833 },
        wards: ["Bama", "Derege", "Gulumba", "Kasugula", "Soye"],
      },
      {
        name: "Konduga",
        coordinates: { lat: 11.8833, lng: 13.6167 },
        wards: ["Dalori", "Jakana", "Konduga", "Maimusari", "Ngamdu"],
      },
    ],
  },
  {
    name: "Cross River",
    code: "CR",
    coordinates: { lat: 5.9631, lng: 8.325 },
    lgas: [
      {
        name: "Calabar Municipal",
        coordinates: { lat: 4.9517, lng: 8.325 },
        wards: ["Calabar Municipal I", "Calabar Municipal II", "Calabar Municipal III", "Henshaw Town", "Watt Market"],
      },
      {
        name: "Calabar South",
        coordinates: { lat: 4.9317, lng: 8.315 },
        wards: ["Calabar South I", "Calabar South II", "Calabar South III", "Itu", "Kasuk"],
      },
      {
        name: "Ogoja",
        coordinates: { lat: 6.6583, lng: 8.7958 },
        wards: ["Bendi I", "Bendi II", "Ishibori", "Ogoja Urban I", "Ogoja Urban II"],
      },
      {
        name: "Ikom",
        coordinates: { lat: 5.9667, lng: 8.7167 },
        wards: ["Ikom I", "Ikom II", "Ikom III", "Nkum I", "Nkum II"],
      },
      {
        name: "Obudu",
        coordinates: { lat: 6.6667, lng: 9.1667 },
        wards: ["Bebi", "Bette", "Obudu", "Sankwala", "Utanga"],
      },
    ],
  },
  {
    name: "Delta",
    code: "DE",
    coordinates: { lat: 5.6037, lng: 5.7793 },
    lgas: [
      {
        name: "Warri South",
        coordinates: { lat: 5.5167, lng: 5.75 },
        wards: ["Agbarho", "Ogbe-Ijoh", "Warri South I", "Warri South II", "Warri South III"],
      },
      {
        name: "Sapele",
        coordinates: { lat: 5.8942, lng: 5.6761 },
        wards: ["Amukpe", "Elume", "Okirigbagha", "Sapele", "Ugborhen"],
      },
      {
        name: "Ughelli North",
        coordinates: { lat: 5.4833, lng: 6.0 },
        wards: ["Agbarha", "Evwreni", "Ogor", "Otokutu", "Ughelli"],
      },
      {
        name: "Asaba",
        coordinates: { lat: 6.1967, lng: 6.73 },
        wards: ["Ahaba", "Asaba", "Cable Point", "Ogbeogonogo", "Okpanam"],
      },
      {
        name: "Ethiope East",
        coordinates: { lat: 5.6167, lng: 6.1167 },
        wards: ["Abraka", "Agbon", "Eku", "Kokori", "Oria"],
      },
    ],
  },
  {
    name: "Ebonyi",
    code: "EB",
    coordinates: { lat: 6.2649, lng: 8.0137 },
    lgas: [
      {
        name: "Abakaliki",
        coordinates: { lat: 6.325, lng: 8.1137 },
        wards: ["Abakaliki Urban", "Azugwu", "Kpirikpiri", "Ndukwe", "Onueke"],
      },
      {
        name: "Afikpo North",
        coordinates: { lat: 5.8833, lng: 7.9333 },
        wards: ["Afikpo", "Akpoha", "Ibii", "Mgbom", "Unwana"],
      },
      {
        name: "Afikpo South",
        coordinates: { lat: 5.8633, lng: 7.9233 },
        wards: ["Amasiri", "Edda", "Nguzu Edda", "Okposi", "Unwana Edda"],
      },
      {
        name: "Ebonyi",
        coordinates: { lat: 6.1667, lng: 8.0833 },
        wards: ["Amagu", "Ameka", "Noyo", "Onuebonyi", "Oriuzor"],
      },
      {
        name: "Ezza North",
        coordinates: { lat: 6.4167, lng: 8.0167 },
        wards: ["Amagu", "Ekka", "Ezzagu", "Nkalagu", "Oriuzor"],
      },
    ],
  },
  {
    name: "Edo",
    code: "ED",
    coordinates: { lat: 6.335, lng: 5.6037 },
    lgas: [
      {
        name: "Benin City",
        coordinates: { lat: 6.335, lng: 5.6037 },
        wards: ["Benin City I", "Benin City II", "Benin City III", "Egor", "Ikpoba Hill"],
      },
      {
        name: "Oredo",
        coordinates: { lat: 6.3167, lng: 5.6167 },
        wards: ["Evbuobanosa", "Evbuoriaria", "Oredo", "Oregbeni", "Uwasota"],
      },
      {
        name: "Egor",
        coordinates: { lat: 6.3667, lng: 5.6333 },
        wards: ["Egor", "Evbuabogun", "Igieduma", "Okhoro", "Uselu"],
      },
      {
        name: "Ikpoba Okha",
        coordinates: { lat: 6.3833, lng: 5.65 },
        wards: ["Aduwawa", "Evbuabogun", "Idogbo", "Ikpoba Hill", "Oregbeni"],
      },
      {
        name: "Ovia North East",
        coordinates: { lat: 6.4167, lng: 5.8333 },
        wards: ["Okada", "Ovia", "Sabongida Ora", "Ugboko", "Utese"],
      },
    ],
  },
  {
    name: "Ekiti",
    code: "EK",
    coordinates: { lat: 7.719, lng: 5.311 },
    lgas: [
      {
        name: "Ado Ekiti",
        coordinates: { lat: 7.6219, lng: 5.22 },
        wards: ["Ado I", "Ado II", "Ado III", "Irona", "Okesa"],
      },
      {
        name: "Ikere",
        coordinates: { lat: 7.5, lng: 5.2333 },
        wards: ["Ikere I", "Ikere II", "Ikere III", "Ogbontioro", "Oke Osun"],
      },
      { name: "Oye", coordinates: { lat: 7.8, lng: 5.3333 }, wards: ["Ayede", "Isan", "Itapa", "Oye I", "Oye II"] },
      { name: "Ijero", coordinates: { lat: 7.8167, lng: 5.0667 }, wards: ["Ara", "Epe", "Ijero", "Ikoro", "Temidire"] },
      {
        name: "Efon",
        coordinates: { lat: 7.65, lng: 4.9167 },
        wards: ["Efon Alaaye", "Itaji", "Oladun", "Taiwo", "Yemoja"],
      },
    ],
  },
  {
    name: "Enugu",
    code: "EN",
    coordinates: { lat: 6.5244, lng: 7.5086 },
    lgas: [
      {
        name: "Enugu East",
        coordinates: { lat: 6.4667, lng: 7.55 },
        wards: ["Abakpa Nike", "Emene", "Enugu East Rural", "Nike", "Nkanu"],
      },
      {
        name: "Enugu North",
        coordinates: { lat: 6.4833, lng: 7.5167 },
        wards: ["Asata", "China Town", "Enugu North", "Ogbete", "Uwani"],
      },
      {
        name: "Enugu South",
        coordinates: { lat: 6.45, lng: 7.4833 },
        wards: ["Achara Layout", "Enugu South", "Maryland", "New Haven", "Trans Ekulu"],
      },
      {
        name: "Nsukka",
        coordinates: { lat: 6.8567, lng: 7.3958 },
        wards: ["Nsukka East", "Nsukka North", "Nsukka South", "Nsukka Urban", "Nsukka West"],
      },
      { name: "Udi", coordinates: { lat: 6.3167, lng: 7.4167 }, wards: ["Affa", "Ebe", "Ngwo", "Udi", "Ukana"] },
    ],
  },
  {
    name: "Gombe",
    code: "GO",
    coordinates: { lat: 10.2897, lng: 11.1689 },
    lgas: [
      {
        name: "Gombe",
        coordinates: { lat: 10.2897, lng: 11.1689 },
        wards: ["Ajiya", "Bolari East", "Bolari West", "Dawaki", "Pantami"],
      },
      {
        name: "Akko",
        coordinates: { lat: 10.1167, lng: 11.3833 },
        wards: ["Akko", "Garko", "Kalshingi", "Kumo", "Tumu"],
      },
      {
        name: "Billiri",
        coordinates: { lat: 9.8667, lng: 11.2167 },
        wards: ["Bare", "Billiri", "Kalmai", "Tal", "Tanglang"],
      },
      {
        name: "Dukku",
        coordinates: { lat: 10.8167, lng: 10.7833 },
        wards: ["Dukku", "Hashidu", "Jamari", "Malala", "Wajari"],
      },
      {
        name: "Funakaye",
        coordinates: { lat: 10.5333, lng: 10.9167 },
        wards: ["Bajoga", "Funakaye", "Kupto", "Ribadu", "Tongo"],
      },
    ],
  },
  {
    name: "Imo",
    code: "IM",
    coordinates: { lat: 5.4831, lng: 7.0253 },
    lgas: [
      {
        name: "Owerri Municipal",
        coordinates: { lat: 5.4831, lng: 7.0253 },
        wards: ["Owerri Municipal I", "Owerri Municipal II", "Owerri Municipal III", "World Bank", "Ikenegbu"],
      },
      {
        name: "Owerri North",
        coordinates: { lat: 5.5031, lng: 7.0353 },
        wards: ["Agbala", "Akwakuma", "Emekuku", "Ihiagwa", "Obinze"],
      },
      {
        name: "Owerri West",
        coordinates: { lat: 5.4631, lng: 7.0153 },
        wards: ["Eziobodo", "Irete", "Nekede", "Obazu", "Okolochi"],
      },
      {
        name: "Orlu",
        coordinates: { lat: 5.7833, lng: 7.0333 },
        wards: ["Amaifeke", "Ebenese", "Ihioma", "Orlu Urban I", "Orlu Urban II"],
      },
      {
        name: "Okigwe",
        coordinates: { lat: 5.8167, lng: 7.35 },
        wards: ["Agbobu", "Ihube", "Okigwe", "Umulolo", "Umuowa"],
      },
    ],
  },
  {
    name: "Jigawa",
    code: "JI",
    coordinates: { lat: 12.223, lng: 9.5593 },
    lgas: [
      {
        name: "Dutse",
        coordinates: { lat: 11.7564, lng: 9.3386 },
        wards: ["Chamo", "Dutse", "Garu", "Limawa", "Yalleman"],
      },
      {
        name: "Hadejia",
        coordinates: { lat: 12.45, lng: 10.0333 },
        wards: ["Atafi", "Dubantu", "Hadejia", "Kafinhausa", "Majia"],
      },
      {
        name: "Kazaure",
        coordinates: { lat: 12.65, lng: 8.4167 },
        wards: ["Dandi", "Gada", "Kazaure", "Madobi", "Roni"],
      },
      {
        name: "Ringim",
        coordinates: { lat: 12.15, lng: 9.1667 },
        wards: ["Chai-Chai", "Kafin Chiri", "Kyarama", "Ringim", "Tofa"],
      },
      {
        name: "Birnin Kudu",
        coordinates: { lat: 11.45, lng: 9.4833 },
        wards: ["Birnin Kudu", "Kangire", "Kwangila", "Sundimina", "Unguwar Jaki"],
      },
    ],
  },
  {
    name: "Kaduna",
    code: "KD",
    coordinates: { lat: 10.5222, lng: 7.4383 },
    lgas: [
      {
        name: "Kaduna North",
        coordinates: { lat: 10.5322, lng: 7.4483 },
        wards: ["Doka", "Hayin Banki", "Kaduna North", "Malali", "Unguwar Rimi"],
      },
      {
        name: "Kaduna South",
        coordinates: { lat: 10.5122, lng: 7.4283 },
        wards: ["Barnawa", "Kakuri", "Kaduna South", "Makera", "Television"],
      },
      {
        name: "Chikun",
        coordinates: { lat: 10.5833, lng: 7.3667 },
        wards: ["Chikun", "Gwagwada", "Kakau", "Kujama", "Nassarawa"],
      },
      {
        name: "Igabi",
        coordinates: { lat: 10.8167, lng: 7.3833 },
        wards: ["Afaka", "Igabi", "Kerawa", "Rigasa", "Turunku"],
      },
      {
        name: "Zaria",
        coordinates: { lat: 11.0667, lng: 7.7167 },
        wards: ["Dogarawa", "Gyallesu", "Kufena", "Sabongari", "Tudun Wada"],
      },
    ],
  },
  {
    name: "Katsina",
    code: "KT",
    coordinates: { lat: 12.9908, lng: 7.6018 },
    lgas: [
      {
        name: "Katsina",
        coordinates: { lat: 12.9908, lng: 7.6018 },
        wards: ["Filin Hockey", "Katsina", "Kofar Kaura", "Kofar Marusa", "Kofar Sauri"],
      },
      {
        name: "Daura",
        coordinates: { lat: 13.0333, lng: 8.3167 },
        wards: ["Daura", "Garki", "Maiadua", "Sandamu", "Zango"],
      },
      {
        name: "Funtua",
        coordinates: { lat: 11.5167, lng: 7.3167 },
        wards: ["Funtua", "Giginya", "Malumfashi", "Yandaki", "Yankara"],
      },
      {
        name: "Malumfashi",
        coordinates: { lat: 11.8, lng: 7.6167 },
        wards: ["Kafur", "Malumfashi", "Yandoto", "Yankara", "Zango"],
      },
      {
        name: "Dutsin-Ma",
        coordinates: { lat: 12.45, lng: 7.5 },
        wards: ["Charanchi", "Dutsin-Ma", "Karaduwa", "Kurfi", "Safana"],
      },
    ],
  },
  {
    name: "Kebbi",
    code: "KE",
    coordinates: { lat: 12.4539, lng: 4.1994 },
    lgas: [
      {
        name: "Birnin Kebbi",
        coordinates: { lat: 12.4539, lng: 4.1994 },
        wards: ["Ambursa", "Birnin Kebbi", "Gwandu", "Kalgo", "Koko"],
      },
      {
        name: "Argungu",
        coordinates: { lat: 12.7444, lng: 4.525 },
        wards: ["Argungu", "Augie", "Dandi", "Gulma", "Jega"],
      },
      {
        name: "Yauri",
        coordinates: { lat: 11.3167, lng: 4.4833 },
        wards: ["Bin Yauri", "Ngaski", "Shanga", "Wara", "Yauri"],
      },
      {
        name: "Zuru",
        coordinates: { lat: 11.4333, lng: 5.2333 },
        wards: ["Danko", "Fakai", "Ribah", "Sakaba", "Zuru"],
      },
      {
        name: "Bagudo",
        coordinates: { lat: 11.4167, lng: 4.2167 },
        wards: ["Bagudo", "Jega", "Maiyama", "Suru", "Tuga"],
      },
    ],
  },
  {
    name: "Kogi",
    code: "KO",
    coordinates: { lat: 7.4951, lng: 6.7401 },
    lgas: [
      {
        name: "Lokoja",
        coordinates: { lat: 7.8023, lng: 6.7343 },
        wards: ["Adankolo", "Felele", "Ganaja", "Kpata", "Lokoja A"],
      },
      {
        name: "Okene",
        coordinates: { lat: 7.55, lng: 6.2333 },
        wards: ["Eba", "Obangede", "Obehira", "Okene", "Upogoro"],
      },
      {
        name: "Idah",
        coordinates: { lat: 7.1167, lng: 6.7333 },
        wards: ["Ajaka", "Idah", "Igalamela", "Odolu", "Ugwolawo"],
      },
      {
        name: "Ankpa",
        coordinates: { lat: 7.4, lng: 7.6333 },
        wards: ["Ankpa", "Enjema", "Ojoku", "Omala", "Olamaboro"],
      },
      { name: "Dekina", coordinates: { lat: 7.6833, lng: 7.05 }, wards: ["Dekina", "Egume", "Okura", "Olowa", "Sabo"] },
    ],
  },
  {
    name: "Kwara",
    code: "KW",
    coordinates: { lat: 8.9669, lng: 4.5589 },
    lgas: [
      {
        name: "Ilorin East",
        coordinates: { lat: 8.4967, lng: 4.5425 },
        wards: ["Adewole", "Fate", "Ilorin East", "Oke-Oyi", "Sango"],
      },
      {
        name: "Ilorin South",
        coordinates: { lat: 8.4767, lng: 4.5325 },
        wards: ["Akanbi", "Balogun Fulani", "Ilorin South", "Oke Andi", "Ubandawaki"],
      },
      {
        name: "Ilorin West",
        coordinates: { lat: 8.5067, lng: 4.5525 },
        wards: ["Ajikobi", "Baboko", "Badari", "Ilorin West", "Zango"],
      },
      { name: "Offa", coordinates: { lat: 8.15, lng: 4.7167 }, wards: ["Balogun", "Igbodun", "Offa", "Shawo", "Suya"] },
      {
        name: "Omu-Aran",
        coordinates: { lat: 8.1333, lng: 5.1 },
        wards: ["Idofian", "Igbaja", "Isanlu Isin", "Omu-Aran", "Oro"],
      },
    ],
  },
  {
    name: "Lagos",
    code: "LA",
    coordinates: { lat: 6.5244, lng: 3.3792 },
    lgas: [
      {
        name: "Ikeja",
        coordinates: { lat: 6.5966, lng: 3.3515 },
        wards: [
          "Agidingbi",
          "Allen Avenue",
          "Computer Village",
          "GRA",
          "Ikeja Central",
          "Maryland",
          "Ojodu",
          "Omole",
          "Oregun",
          "Victoria Island",
        ],
      },
      {
        name: "Lagos Island",
        coordinates: { lat: 6.4541, lng: 3.3947 },
        wards: ["Adeniji Adele", "Broad Street", "Lagos Island Central", "Marina", "Tafawa Balewa Square"],
      },
      {
        name: "Surulere",
        coordinates: { lat: 6.4969, lng: 3.3481 },
        wards: ["Aguda", "Alaka", "Coker", "Iponri", "Itire", "National Stadium", "Shitta"],
      },
      {
        name: "Alimosho",
        coordinates: { lat: 6.6018, lng: 3.2582 },
        wards: ["Abesan", "Agbado", "Agege", "Egbeda", "Idimu", "Ikotun", "Ipaja"],
      },
    ],
  },
  {
    name: "Nasarawa",
    code: "NA",
    coordinates: { lat: 8.5378, lng: 8.3206 },
    lgas: [
      {
        name: "Lafia",
        coordinates: { lat: 8.4833, lng: 8.5167 },
        wards: ["Akurba", "Lafia Central", "Makama A", "Makama B", "Shabu"],
      },
      {
        name: "Keffi",
        coordinates: { lat: 8.85, lng: 7.8667 },
        wards: ["Antere", "Jigwada", "Keffi Central", "Kofar Hausa", "Sabon Gari"],
      },
      {
        name: "Akwanga",
        coordinates: { lat: 8.9167, lng: 8.4 },
        wards: ["Akwanga Central", "Akwanga North", "Akwanga South", "Wamba", "Nasarawa Eggon"],
      },
      {
        name: "Nasarawa",
        coordinates: { lat: 8.5378, lng: 7.7206 },
        wards: ["Nasarawa", "Gurku", "Karshi", "Kwandare", "Uke"],
      },
      { name: "Doma", coordinates: { lat: 8.4, lng: 8.9 }, wards: ["Alagye", "Doma", "Giza", "Rukubi", "Ussa"] },
    ],
  },
  {
    name: "Niger",
    code: "NI",
    coordinates: { lat: 9.9312, lng: 5.5928 },
    lgas: [
      {
        name: "Minna",
        coordinates: { lat: 9.6137, lng: 6.5569 },
        wards: ["Barkin Sale", "Chanchaga", "Limawa", "Maitumbi", "Minna Central"],
      },
      {
        name: "Suleja",
        coordinates: { lat: 9.18, lng: 7.1794 },
        wards: ["Bagama", "Hashimi", "Kwamba", "Magajiya", "Suleja"],
      },
      {
        name: "Bida",
        coordinates: { lat: 9.0833, lng: 6.0167 },
        wards: ["Bariki", "Bida", "Dokodza", "Landzun", "Masaba"],
      },
      {
        name: "Kontagora",
        coordinates: { lat: 10.4, lng: 5.4667 },
        wards: ["Auna", "Jikantoro", "Kontagora", "Mayanka", "Wushishi"],
      },
      {
        name: "New Bussa",
        coordinates: { lat: 9.8833, lng: 4.5167 },
        wards: ["Agaie", "Bussa", "Magama", "New Bussa", "Yauri"],
      },
    ],
  },
  {
    name: "Ogun",
    code: "OG",
    coordinates: { lat: 7.1608, lng: 3.3495 },
    lgas: [
      {
        name: "Abeokuta North",
        coordinates: { lat: 7.1608, lng: 3.3495 },
        wards: ["Abeokuta North", "Ifo", "Kemta", "Lafenwa", "Obantoko"],
      },
      {
        name: "Abeokuta South",
        coordinates: { lat: 7.1408, lng: 3.3395 },
        wards: ["Abeokuta South", "Ake", "Egba", "Ijaye", "Totoro"],
      },
      {
        name: "Sagamu",
        coordinates: { lat: 6.8333, lng: 3.65 },
        wards: ["Dagbolu", "Likosi", "Makun", "Sagamu", "Sote"],
      },
      {
        name: "Ijebu Ode",
        coordinates: { lat: 6.8167, lng: 3.9167 },
        wards: ["Ijebu Ode", "Iwade", "Mojoda", "Oke Agbo", "Oke Sopen"],
      },
      { name: "Ota", coordinates: { lat: 6.6833, lng: 3.2 }, wards: ["Ado Odo", "Iju", "Ota", "Sango", "Toll Gate"] },
    ],
  },
  {
    name: "Ondo",
    code: "ON",
    coordinates: { lat: 7.2506, lng: 5.2137 },
    lgas: [
      {
        name: "Akure South",
        coordinates: { lat: 7.2506, lng: 5.2137 },
        wards: ["Akure South I", "Akure South II", "Akure South III", "Oba Ile", "Oke Aro"],
      },
      {
        name: "Akure North",
        coordinates: { lat: 7.2706, lng: 5.2237 },
        wards: ["Akure North I", "Akure North II", "Gaga", "Isinkan", "Ita Ogbolu"],
      },
      {
        name: "Ondo East",
        coordinates: { lat: 7.0833, lng: 4.8333 },
        wards: ["Bolorunduro", "Enuowa", "Oke Igbo", "Ondo East", "Sabo"],
      },
      {
        name: "Ondo West",
        coordinates: { lat: 7.0633, lng: 4.8233 },
        wards: ["Fagun", "Oke Aluko", "Ondo West", "Surulere", "Yaba"],
      },
      { name: "Owo", coordinates: { lat: 7.1967, lng: 5.5867 }, wards: ["Emure", "Ipele", "Owo", "Uso", "Yagba"] },
    ],
  },
  {
    name: "Osun",
    code: "OS",
    coordinates: { lat: 7.5629, lng: 4.52 },
    lgas: [
      {
        name: "Osogbo",
        coordinates: { lat: 7.7719, lng: 4.5561 },
        wards: ["Dugbe", "Jaleyemi", "Oke Baale", "Osogbo", "Station"],
      },
      {
        name: "Ile Ife East",
        coordinates: { lat: 7.4833, lng: 4.5667 },
        wards: ["Ile Ife East", "Modakeke", "Moore", "Oke Ogbo", "Parakin"],
      },
      {
        name: "Ile Ife Central",
        coordinates: { lat: 7.4733, lng: 4.5567 },
        wards: ["Ile Ife Central", "Iremo", "Mayfair", "Moore", "Sabo"],
      },
      {
        name: "Ilesha East",
        coordinates: { lat: 7.6167, lng: 4.7333 },
        wards: ["Ilesha East", "Ijebu Jesa", "Iloko Ijesa", "Oke Omiru", "Owena"],
      },
      {
        name: "Ilesha West",
        coordinates: { lat: 7.6067, lng: 4.7233 },
        wards: ["Ilesha West", "Iperindo", "Isokun", "Oke Esa", "Okesha"],
      },
    ],
  },
  {
    name: "Oyo",
    code: "OY",
    coordinates: { lat: 8.0, lng: 4.0 },
    lgas: [
      {
        name: "Ibadan North",
        coordinates: { lat: 7.3775, lng: 3.947 },
        wards: ["Agodi", "Bodija", "Ibadan North", "Mokola", "Sango"],
      },
      {
        name: "Ibadan South East",
        coordinates: { lat: 7.3575, lng: 3.957 },
        wards: ["Ibadan South East", "Mapo", "Oja Oba", "Oranyan", "Ring Road"],
      },
      {
        name: "Ibadan South West",
        coordinates: { lat: 7.3475, lng: 3.937 },
        wards: ["Challenge", "Ibadan South West", "Oke Ado", "Oluyole", "Ring Road"],
      },
      {
        name: "Ogbomoso North",
        coordinates: { lat: 8.1333, lng: 4.2667 },
        wards: ["Aguodo", "Ijeru", "Ogbomoso North", "Saja", "Surulere"],
      },
      {
        name: "Oyo East",
        coordinates: { lat: 7.85, lng: 3.9333 },
        wards: ["Afijio", "Akinyele", "Oyo East", "Surulere", "Atiba"],
      },
    ],
  },
  {
    name: "Plateau",
    code: "PL",
    coordinates: { lat: 9.2182, lng: 9.5179 },
    lgas: [
      {
        name: "Jos North",
        coordinates: { lat: 9.9278, lng: 8.8921 },
        wards: ["Gangare", "Gwong", "Jos North", "Nasarawa Gwong", "Tudun Wada"],
      },
      {
        name: "Jos South",
        coordinates: { lat: 9.8678, lng: 8.8821 },
        wards: ["Bukuru", "Du", "Gyel", "Jos South", "Zawan"],
      },
      {
        name: "Jos East",
        coordinates: { lat: 9.9378, lng: 8.9021 },
        wards: ["Angware", "Dadin Kowa", "Jos East", "Kuru", "Vom"],
      },
      {
        name: "Barkin Ladi",
        coordinates: { lat: 9.5333, lng: 8.8833 },
        wards: ["Barkin Ladi", "Foron", "Gwol", "Heipang", "Riyom"],
      },
      {
        name: "Pankshin",
        coordinates: { lat: 9.3167, lng: 9.4333 },
        wards: ["Chip", "Dokur", "Kabwir", "Pankshin", "Tal"],
      },
    ],
  },
  {
    name: "Rivers",
    code: "RI",
    coordinates: { lat: 4.8156, lng: 7.0498 },
    lgas: [
      {
        name: "Port Harcourt",
        coordinates: { lat: 4.8156, lng: 7.0498 },
        wards: ["Diobu", "GRA Phase 1", "GRA Phase 2", "Mile 1", "Mile 2", "Old GRA", "Trans Amadi"],
      },
      {
        name: "Obio-Akpor",
        coordinates: { lat: 4.8396, lng: 7.0675 },
        wards: ["Choba", "Elelenwo", "Rumuodara", "Rumuokwuta", "Woji"],
      },
    ],
  },
  {
    name: "Sokoto",
    code: "SO",
    coordinates: { lat: 13.0059, lng: 5.2476 },
    lgas: [
      {
        name: "Sokoto North",
        coordinates: { lat: 13.0659, lng: 5.2476 },
        wards: ["Arkilla", "Dange Shuni", "Gagi", "Riji", "Sokoto North"],
      },
      {
        name: "Sokoto South",
        coordinates: { lat: 12.9459, lng: 5.2376 },
        wards: ["Magajin Gari", "Sama", "Sokoto South", "Wamakko", "Yabo"],
      },
      {
        name: "Binji",
        coordinates: { lat: 13.2167, lng: 4.9 },
        wards: ["Binji", "Dandi", "Silame", "Tangaza", "Tureta"],
      },
      {
        name: "Bodinga",
        coordinates: { lat: 12.8167, lng: 5.15 },
        wards: ["Bodinga", "Dange", "Kalambaina", "Shagari", "Tambuwal"],
      },
      {
        name: "Gudu",
        coordinates: { lat: 12.65, lng: 4.4333 },
        wards: ["Gwadabawa", "Gudu", "Illela", "Isa", "Sabon Birni"],
      },
    ],
  },
  {
    name: "Taraba",
    code: "TA",
    coordinates: { lat: 7.8706, lng: 11.3617 },
    lgas: [
      {
        name: "Jalingo",
        coordinates: { lat: 8.8833, lng: 11.3667 },
        wards: ["Jalingo", "Kona", "Lau", "Mayobelwa", "Yorro"],
      },
      { name: "Wukari", coordinates: { lat: 7.8706, lng: 9.7833 }, wards: ["Donga", "Ibi", "Takum", "Ussa", "Wukari"] },
      { name: "Bali", coordinates: { lat: 7.85, lng: 11.2 }, wards: ["Bali", "Gashaka", "Kurmi", "Sardauna", "Zing"] },
      {
        name: "Gembu",
        coordinates: { lat: 6.7333, lng: 11.2167 },
        wards: ["Gembu", "Kakara", "Mayo Ndaga", "Nguroje", "Yerimaru"],
      },
      {
        name: "Serti",
        coordinates: { lat: 9.2, lng: 11.9167 },
        wards: ["Ardo Kola", "Gassol", "Karim Lamido", "Serti", "Yorro"],
      },
    ],
  },
  {
    name: "Yobe",
    code: "YO",
    coordinates: { lat: 11.7466, lng: 11.9648 },
    lgas: [
      {
        name: "Damaturu",
        coordinates: { lat: 11.7466, lng: 11.9648 },
        wards: ["Bindigari", "Damaturu Central", "Gabusari", "Mariri", "Nayinawa"],
      },
      {
        name: "Potiskum",
        coordinates: { lat: 11.7167, lng: 11.0833 },
        wards: ["Dapchi", "Fika", "Nangere", "Potiskum", "Yusufari"],
      },
      {
        name: "Gashua",
        coordinates: { lat: 12.8667, lng: 11.05 },
        wards: ["Bade", "Gashua", "Jakusko", "Karasuwa", "Machina"],
      },
      {
        name: "Nguru",
        coordinates: { lat: 12.8833, lng: 10.45 },
        wards: ["Bursari", "Geidam", "Gulani", "Nguru", "Yunusari"],
      },
      {
        name: "Gujba",
        coordinates: { lat: 11.1167, lng: 11.9167 },
        wards: ["Buni Yadi", "Gujba", "Gulani", "Tarmuwa", "Tarmua"],
      },
    ],
  },
  {
    name: "Zamfara",
    code: "ZA",
    coordinates: { lat: 12.1704, lng: 6.2339 },
    lgas: [
      {
        name: "Gusau",
        coordinates: { lat: 12.1704, lng: 6.6594 },
        wards: ["Gusau", "Tsafe", "Zurmi", "Birnin Magaji", "Bukkuyum"],
      },
      {
        name: "Kaura Namoda",
        coordinates: { lat: 12.5833, lng: 6.5833 },
        wards: ["Birnin Magaji", "Kaura Namoda", "Shinkafi", "Zurmi", "Maradun"],
      },
      {
        name: "Talata Mafara",
        coordinates: { lat: 12.5667, lng: 6.0667 },
        wards: ["Anka", "Bakura", "Bungudu", "Maru", "Talata Mafara"],
      },
      {
        name: "Bungudu",
        coordinates: { lat: 12.2667, lng: 6.5667 },
        wards: ["Bungudu", "Gummi", "Maru", "Bukkuyum", "Gusau"],
      },
      {
        name: "Tsafe",
        coordinates: { lat: 11.95, lng: 6.9167 },
        wards: ["Kankara", "Tsafe", "Dutsi", "Safana", "Batsari"],
      },
    ],
  },
  {
    name: "Abuja",
    code: "FC",
    coordinates: { lat: 9.0765, lng: 7.3986 },
    lgas: [
      {
        name: "Abuja Municipal",
        coordinates: { lat: 9.0579, lng: 7.4951 },
        wards: [
          "Asokoro",
          "Central Business District",
          "Garki",
          "Guzape",
          "Maitama",
          "Three Arms Zone",
          "Wuse",
          "Wuse II",
        ],
      },
      {
        name: "Gwagwalada",
        coordinates: { lat: 8.9429, lng: 7.084 },
        wards: [
          "Dobi",
          "Gwako",
          "Gwagwalada Central",
          "Ibwa",
          "Ikwa",
          "Kutunku",
          "Paiko",
          "Quarters",
          "Tunga Maje",
          "Zuba",
        ],
      },
    ],
  },
  {
    name: "Kano",
    code: "KN",
    coordinates: { lat: 12.0022, lng: 8.592 },
    lgas: [
      {
        name: "Kano Municipal",
        coordinates: { lat: 12.0022, lng: 8.592 },
        wards: ["Fagge", "Gwale", "Kano Central", "Nasarawa", "Tarauni"],
      },
      {
        name: "Nassarawa",
        coordinates: { lat: 11.9781, lng: 8.5108 },
        wards: ["Bompai", "Gwammaja", "Kofar Mazugal", "Nassarawa", "Yan Awaki"],
      },
    ],
  },
]

export const getAllStates = (): string[] => NIGERIAN_STATES.map((state) => state.name)

export const getLGAsByState = (stateName: string): string[] => {
  const state = NIGERIAN_STATES.find((s) => s.name === stateName)
  return state ? state.lgas.map((lga) => lga.name) : []
}

export const getWardsByLGA = (stateName: string, lgaName: string): string[] => {
  const state = NIGERIAN_STATES.find((s) => s.name === stateName)
  if (!state) return []

  const lga = state.lgas.find((l) => l.name === lgaName)
  return lga ? lga.wards : []
}

export const getStateCoordinates = (stateName: string): { lat: number; lng: number } | null => {
  const state = NIGERIAN_STATES.find((s) => s.name === stateName)
  return state ? state.coordinates : null
}

export const nigerianStates = NIGERIAN_STATES
