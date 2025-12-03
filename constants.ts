
import { Library, FundingTier } from './types';

// Methodology:
// HIGH: Regional Hubs, heavily utilized centers, or libraries with dedicated large event facilities (Te Manawa, Tōia, Central).
// MEDIUM: Standard suburban branches with meeting rooms.
// LOW: Small, rural, or boutique libraries with limited floor space.

export const MOCK_LIBRARIES: Library[] = [
  // CENTRAL
  {
    id: 'c1',
    name: 'Central City Library',
    address: '44-46 Lorne Street, Auckland CBD',
    hours: 'Mon-Fri 9am-8pm, Sat-Sun 10am-5pm',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Main regional hub. Extensive event spaces, whare wānanga, and exhibition areas.',
    imageUrl: 'https://picsum.photos/400/250?random=1'
  },
  {
    id: 'c2',
    name: 'Parnell Library',
    address: '545 Parnell Road, Parnell',
    hours: 'Mon-Fri 9:30am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.LOW,
    capacityDescription: 'Small heritage site inside Jubilee Building.',
    imageUrl: 'https://picsum.photos/400/250?random=2'
  },
  {
    id: 'c3',
    name: 'Grey Lynn Library',
    address: '474 Great North Road, Grey Lynn',
    hours: 'Mon-Fri 9:30am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.LOW,
    capacityDescription: 'Small community hall vibe.',
    imageUrl: 'https://picsum.photos/400/250?random=3'
  },
  {
    id: 'c4',
    name: 'Ponsonby (Leys Institute)',
    address: '20 St Marys Road, St Marys Bay',
    hours: 'Mon-Fri 9:30am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.LOW,
    capacityDescription: 'Historic building, currently limited capacity due to seismic work.',
    imageUrl: 'https://picsum.photos/400/250?random=4'
  },
  {
    id: 'c5',
    name: 'Epsom Library',
    address: '195 Manukau Road, Epsom',
    hours: 'Mon-Fri 9:30am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Busy suburban branch with good foot traffic.',
    imageUrl: 'https://picsum.photos/400/250?random=5'
  },
  {
    id: 'c6',
    name: 'Remuera Library',
    address: '429 Remuera Road, Remuera',
    hours: 'Mon-Fri 9am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Heritage building with a dedicated community hall.',
    imageUrl: 'https://picsum.photos/400/250?random=6'
  },
  {
    id: 'c7',
    name: 'St Heliers Library',
    address: '32 St Heliers Bay Road, St Heliers',
    hours: 'Mon-Fri 9:30am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Good local community engagement.',
    imageUrl: 'https://picsum.photos/400/250?random=7'
  },
  {
    id: 'c8',
    name: 'Mt Roskill Library',
    address: '546 Mt Albert Road, Three Kings',
    hours: 'Mon-Fri 9:30am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Large multicultural catchment area.',
    imageUrl: 'https://picsum.photos/400/250?random=8'
  },
  {
    id: 'c9',
    name: 'Mt Albert Library',
    address: '84 St Lukes Road, Mt Albert',
    hours: 'Mon-Fri 9:30am-6pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Integrated with recreation centre, high youth traffic.',
    imageUrl: 'https://picsum.photos/400/250?random=9'
  },
  {
    id: 'c10',
    name: 'Pt Chevalier Library',
    address: '1221 Great North Road, Pt Chevalier',
    hours: 'Mon-Fri 9:30am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Modern open plan space.',
    imageUrl: 'https://picsum.photos/400/250?random=10'
  },

  // NORTH
  {
    id: 'n1',
    name: 'Takapuna Library',
    address: '9 The Strand, Takapuna',
    hours: 'Mon-Fri 9am-6pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Major North Shore hub with significant meeting rooms.',
    imageUrl: 'https://picsum.photos/400/250?random=11'
  },
  {
    id: 'n2',
    name: 'Albany Village Library',
    address: '30 Kell Drive, Albany',
    hours: 'Mon-Fri 9:30am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Busy location serving university population.',
    imageUrl: 'https://picsum.photos/400/250?random=12'
  },
  {
    id: 'n3',
    name: 'Birkenhead Library',
    address: 'Corner Rawene Road & Hinemoa Street, Birkenhead',
    hours: 'Mon-Fri 9:30am-6pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Scenic views, good medium-sized event spaces.',
    imageUrl: 'https://picsum.photos/400/250?random=13'
  },
  {
    id: 'n4',
    name: 'Devonport Library',
    address: '2 Victoria Road, Devonport',
    hours: 'Mon-Fri 9am-5:30pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Premium architectural facility with high community engagement.',
    imageUrl: 'https://picsum.photos/400/250?random=14'
  },
  {
    id: 'n5',
    name: 'East Coast Bays Library',
    address: '8 Bute Road, Browns Bay',
    hours: 'Mon-Fri 9:30am-6pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Solid suburban branch, good for workshops.',
    imageUrl: 'https://picsum.photos/400/250?random=15'
  },
  {
    id: 'n6',
    name: 'Glenfield Library',
    address: '90 Bentley Avenue, Glenfield',
    hours: 'Mon-Fri 9:30am-6pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Located near mall, high foot traffic.',
    imageUrl: 'https://picsum.photos/400/250?random=16'
  },
  {
    id: 'n7',
    name: 'Northcote Library',
    address: '2 Ernie Mays Street, Northcote',
    hours: 'Mon-Fri 9:30am-5:30pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Undergoing redevelopment in area, but active community.',
    imageUrl: 'https://picsum.photos/400/250?random=17'
  },
  {
    id: 'n8',
    name: 'Ōrewa Library',
    address: '12-14 Moana Avenue, Ōrewa',
    hours: 'Mon-Fri 9:30am-5:30pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Coastal hub for seniors and families.',
    imageUrl: 'https://picsum.photos/400/250?random=18'
  },
  {
    id: 'n9',
    name: 'Whangaparāoa Library',
    address: '9 Main Street, Stanmore Bay',
    hours: 'Mon-Fri 9:30am-5:30pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Key hub for the peninsula.',
    imageUrl: 'https://picsum.photos/400/250?random=19'
  },
  {
    id: 'n10',
    name: 'Warkworth Library',
    address: '2 Baxter Street, Warkworth',
    hours: 'Mon-Fri 9:30am-5:30pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Historic building, strong rural/town connection.',
    imageUrl: 'https://picsum.photos/400/250?random=20'
  },
  {
    id: 'n11',
    name: 'Wellsford Library',
    address: '13 Port Albert Road, Wellsford',
    hours: 'Mon-Fri 9:30am-5pm, Sat 10am-1pm, Sun Closed',
    fundingTier: FundingTier.LOW,
    capacityDescription: 'Small rural service center.',
    imageUrl: 'https://picsum.photos/400/250?random=21'
  },
  {
    id: 'n12',
    name: 'Mahurangi East Library',
    address: '21 Hamatana Road, Snells Beach',
    hours: 'Mon-Fri 9:30am-5pm, Sat 10am-1pm, Sun Closed',
    fundingTier: FundingTier.LOW,
    capacityDescription: 'Small community branch.',
    imageUrl: 'https://picsum.photos/400/250?random=22'
  },

  // WEST
  {
    id: 'w1',
    name: 'Waitākere Central (Henderson)',
    address: '3 Ratanui Street, Henderson',
    hours: 'Mon-Fri 9am-6pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Major western hub. Large floor plan and meeting spaces.',
    imageUrl: 'https://picsum.photos/400/250?random=23'
  },
  {
    id: 'w2',
    name: 'Te Manawa (Westgate)',
    address: '11 Kohuhu Lane, Westgate',
    hours: 'Mon-Fri 9am-5:30pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Modern flagship multipurpose facility.',
    imageUrl: 'https://picsum.photos/400/250?random=24'
  },
  {
    id: 'w3',
    name: 'New Lynn Library',
    address: '3 Memorial Drive, New Lynn',
    hours: 'Mon-Fri 9am-6pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Busy transport hub location, good for commuters.',
    imageUrl: 'https://picsum.photos/400/250?random=25'
  },
  {
    id: 'w4',
    name: 'Avondale Library',
    address: '93 Rosebank Road, Avondale',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Community focused, diverse demographic.',
    imageUrl: 'https://picsum.photos/400/250?random=26'
  },
  {
    id: 'w5',
    name: 'Blockhouse Bay Library',
    address: '578 Blockhouse Bay Road, Blockhouse Bay',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Village center library.',
    imageUrl: 'https://picsum.photos/400/250?random=27'
  },
  {
    id: 'w6',
    name: 'Glen Eden Library',
    address: '12-32 Glendale Road, Glen Eden',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Adjacent to Playhouse Theatre.',
    imageUrl: 'https://picsum.photos/400/250?random=28'
  },
  {
    id: 'w7',
    name: 'Kumeū Library',
    address: '296 Main Road, Kumeū',
    hours: 'Mon-Fri 9:30am-5pm, Sat 10am-1pm, Sun Closed',
    fundingTier: FundingTier.LOW,
    capacityDescription: 'Smaller rural-urban fringe library.',
    imageUrl: 'https://picsum.photos/400/250?random=29'
  },
  {
    id: 'w8',
    name: 'Helensville Library',
    address: '49 Commercial Road, Helensville',
    hours: 'Mon-Fri 9:30am-5pm, Sat 10am-1pm, Sun Closed',
    fundingTier: FundingTier.LOW,
    capacityDescription: 'Historic rural service.',
    imageUrl: 'https://picsum.photos/400/250?random=30'
  },
  {
    id: 'w9',
    name: 'Te Atatū Peninsula Library',
    address: '595 Te Atatū Road, Te Atatū Peninsula',
    hours: 'Mon-Fri 9am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Modern facility, heart of the peninsula.',
    imageUrl: 'https://picsum.photos/400/250?random=31'
  },
  {
    id: 'w10',
    name: 'Titirangi Library',
    address: '500 South Titirangi Road, Titirangi',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Attached to Lopdell House, arts focus.',
    imageUrl: 'https://picsum.photos/400/250?random=32'
  },
  {
    id: 'w11',
    name: 'Rānui Library',
    address: '431 Swanson Road, Rānui',
    hours: 'Mon-Fri 9:30am-5pm, Sat 10am-1pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Strong community programming.',
    imageUrl: 'https://picsum.photos/400/250?random=33'
  },
  {
    id: 'w12',
    name: 'Massey Library',
    address: 'Cnr Don Buck Road & Westgate Drive, Massey',
    hours: 'Mon-Fri 9am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Often integrated with leisure center activities.',
    imageUrl: 'https://picsum.photos/400/250?random=34'
  },

  // EAST
  {
    id: 'e1',
    name: 'Botany Library',
    address: '1 Sunset Terrace, Botany Town Centre',
    hours: 'Mon-Fri 9am-6pm, Sat-Sun 10am-5pm',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Mall location, extremely high visitor numbers.',
    imageUrl: 'https://picsum.photos/400/250?random=35'
  },
  {
    id: 'e2',
    name: 'Pakuranga Library',
    address: '7 Aylesbury Street, Pakuranga',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Established community hub.',
    imageUrl: 'https://picsum.photos/400/250?random=36'
  },
  {
    id: 'e3',
    name: 'Howick Library',
    address: '25 Uxbridge Road, Howick',
    hours: 'Mon-Fri 9:30am-6pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Village atmosphere with active user base.',
    imageUrl: 'https://picsum.photos/400/250?random=37'
  },
  {
    id: 'e4',
    name: 'Highland Park Library',
    address: '16 Highland Park Drive, Highland Park',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Busy suburban location.',
    imageUrl: 'https://picsum.photos/400/250?random=38'
  },
  {
    id: 'e5',
    name: 'Panmure Library',
    address: '7-13 Pilkington Road, Panmure',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Good transport links, moderate size.',
    imageUrl: 'https://picsum.photos/400/250?random=39'
  },
  {
    id: 'e6',
    name: 'Glen Innes Library',
    address: '108 Line Road, Glen Innes',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Te Oro music center nearby enhances creative focus.',
    imageUrl: 'https://picsum.photos/400/250?random=40'
  },

  // SOUTH
  {
    id: 's1',
    name: 'Manukau Library',
    address: '3 Osterley Way, Manukau',
    hours: 'Mon-Fri 9am-5:30pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Major South Auckland hub. Extensive research & event space.',
    imageUrl: 'https://picsum.photos/400/250?random=41'
  },
  {
    id: 's2',
    name: 'Tōia (Ōtāhuhu)',
    address: '28-34 Mason Avenue, Ōtāhuhu',
    hours: 'Mon-Fri 9am-7pm, Sat-Sun 10am-5pm',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Integrated library and swimming pool complex.',
    imageUrl: 'https://picsum.photos/400/250?random=42'
  },
  {
    id: 's3',
    name: 'Te Paataka Koorero o Takaanini',
    address: '30 Walters Road, Takanini',
    hours: 'Mon-Fri 9am-6pm, Sat-Sun 10am-4pm',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'New modern community hub with flexible spaces.',
    imageUrl: 'https://picsum.photos/400/250?random=43'
  },
  {
    id: 's4',
    name: 'Māngere Town Centre Library',
    address: '121 Bader Drive, Māngere',
    hours: 'Mon-Fri 9am-6pm, Sat 9am-4pm, Sun Closed',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Very busy town center location.',
    imageUrl: 'https://picsum.photos/400/250?random=44'
  },
  {
    id: 's5',
    name: 'Māngere Bridge Library',
    address: '5-7 Church Road, Māngere Bridge',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.LOW,
    capacityDescription: 'Village feel, intimate space.',
    imageUrl: 'https://picsum.photos/400/250?random=45'
  },
  {
    id: 's6',
    name: 'Māngere East Library',
    address: '372 Massey Road, Māngere East',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Community focused.',
    imageUrl: 'https://picsum.photos/400/250?random=46'
  },
  {
    id: 's7',
    name: 'Manurewa Library',
    address: '7 Hill Road, Manurewa',
    hours: 'Mon-Fri 9am-6pm, Sat 9am-4pm, Sun Closed',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Large transport hub library.',
    imageUrl: 'https://picsum.photos/400/250?random=47'
  },
  {
    id: 's8',
    name: 'Papakura Library (Sir Edmund Hillary)',
    address: '209 Great South Road, Papakura',
    hours: 'Mon-Fri 9am-6pm, Sat 9am-4pm, Sun Closed',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Significant regional facility.',
    imageUrl: 'https://picsum.photos/400/250?random=48'
  },
  {
    id: 's9',
    name: 'Ōtara Library',
    address: '46 Fair Mall, Ōtara',
    hours: 'Mon-Fri 9am-6pm, Sat 9am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Key location in Ōtara town center.',
    imageUrl: 'https://picsum.photos/400/250?random=49'
  },
  {
    id: 's10',
    name: 'Papatoetoe War Memorial Library',
    address: '30 Wallace Road, Papatoetoe',
    hours: 'Mon-Fri 9am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Heritage significance, moderate size.',
    imageUrl: 'https://picsum.photos/400/250?random=50'
  },
  {
    id: 's11',
    name: 'Pukekohe Library',
    address: '12 Massey Avenue, Pukekohe',
    hours: 'Mon-Fri 9:30am-6pm, Sat 9:30am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Major service center for Franklin area.',
    imageUrl: 'https://picsum.photos/400/250?random=51'
  },
  {
    id: 's12',
    name: 'Waiuku Library',
    address: 'Civic Centre, 10 King Street, Waiuku',
    hours: 'Mon-Fri 9:30am-5pm, Sat 9:30am-12:30pm, Sun Closed',
    fundingTier: FundingTier.LOW,
    capacityDescription: 'Rural service branch.',
    imageUrl: 'https://picsum.photos/400/250?random=52'
  },
  {
    id: 's13',
    name: 'Onehunga Library',
    address: '85 Church Street, Onehunga',
    hours: 'Mon-Fri 9:30am-6pm, Sat 10am-4pm, Sun Closed',
    fundingTier: FundingTier.MEDIUM,
    capacityDescription: 'Historic Carnegie library building.',
    imageUrl: 'https://picsum.photos/400/250?random=53'
  },

  // ISLANDS
  {
    id: 'i1',
    name: 'Waiheke Library',
    address: '131-133 Ocean View Road, Oneroa',
    hours: 'Mon-Fri 9am-6pm, Sat 9:30am-4pm, Sun 10am-4pm',
    fundingTier: FundingTier.HIGH,
    capacityDescription: 'Architectural landmark, high summer traffic.',
    imageUrl: 'https://picsum.photos/400/250?random=54'
  },
  {
    id: 'i2',
    name: 'Great Barrier Library',
    address: '80 Hector Sanderson Road, Claris',
    hours: 'Mon-Fri 1pm-5pm, Sat 9am-12pm, Sun Closed',
    fundingTier: FundingTier.LOW,
    capacityDescription: 'Very small, off-grid community focused.',
    imageUrl: 'https://picsum.photos/400/250?random=55'
  }
];

export const INITIAL_PITCH_PROMPT = "Children's Science Workshop";
