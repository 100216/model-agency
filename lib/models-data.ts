export type Model = {
  id: string
  naam: string
  email: string
  password: string // Added password field for model login
  studentnummer: string
  overMij: string
  lengte: number
  gender: "man" | "vrouw" | "anders"
  fotos: string[]
  approved: boolean
  createdAt: string
}

// Demo models data - in production this would come from a database
export const initialModels: Model[] = [
  {
    id: "1",
    naam: "Anna de Vries",
    email: "anna.devries@glr.nl",
    password: "model123", // Added default password
    studentnummer: "2024001",
    overMij: "Ik ben een 2e jaars student Mediavormgeving en vind het leuk om te poseren voor fotografie projecten.",
    lengte: 172,
    gender: "vrouw",
    fotos: [
      "/portrait-young-woman-with-brown-hair-professional.jpg",
      "/side-profile-young-woman-artistic.jpg",
      "/fashion-portrait-woman-casual.jpg",
    ],
    approved: true,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    naam: "Bram Janssen",
    email: "bram.janssen@glr.nl",
    password: "model123",
    studentnummer: "2024002",
    overMij: "3e jaars student, beschikbaar voor portret en mode fotografie.",
    lengte: 185,
    gender: "man",
    fotos: ["/portrait-young-man-professional-headshot.jpg", "/casual-portrait-man-student.jpg"],
    approved: true,
    createdAt: "2024-01-10",
  },
  {
    id: "3",
    naam: "Celine Bakker",
    email: "celine.bakker@glr.nl",
    password: "model123",
    studentnummer: "2024003",
    overMij: "Creatieve student met ervaring in kunstprojecten en performances.",
    lengte: 165,
    gender: "vrouw",
    fotos: ["/artistic-portrait-young-woman-creative.jpg"],
    approved: true,
    createdAt: "2024-01-08",
  },
  {
    id: "4",
    naam: "Daan van der Berg",
    email: "daan.vdberg@glr.nl",
    password: "model123",
    studentnummer: "2024004",
    overMij: "Sport en lifestyle fotografie is mijn passie. Flexibel inzetbaar.",
    lengte: 178,
    gender: "man",
    fotos: [
      "/athletic-young-man-portrait.jpg",
      "/lifestyle-portrait-man-outdoor.jpg",
      "/casual-portrait-young-man.jpg",
    ],
    approved: true,
    createdAt: "2024-01-05",
  },
  {
    id: "5",
    naam: "Emma Visser",
    email: "emma.visser@glr.nl",
    password: "model123",
    studentnummer: "2024005",
    overMij: "1e jaars student met interesse in mode en beauty fotografie.",
    lengte: 168,
    gender: "vrouw",
    fotos: ["/beauty-portrait-young-woman-elegant.jpg", "/fashion-portrait-woman-stylish.jpg"],
    approved: true,
    createdAt: "2024-01-03",
  },
  {
    id: "6",
    naam: "Finn de Groot",
    email: "finn.degroot@glr.nl",
    password: "model123",
    studentnummer: "2024006",
    overMij: "Grafisch design student, graag voor conceptuele projecten.",
    lengte: 182,
    gender: "man",
    fotos: ["/creative-portrait-man-conceptual.jpg"],
    approved: true,
    createdAt: "2024-01-02",
  },
  {
    id: "7",
    naam: "Sophie Mulder",
    email: "sophie.mulder@glr.nl",
    password: "model123",
    studentnummer: "2024007",
    overMij: "Dans achtergrond, ideaal voor bewegingsfotografie.",
    lengte: 170,
    gender: "vrouw",
    fotos: [
      "/dancer-portrait-graceful-woman.jpg",
      "/movement-portrait-woman-artistic.jpg",
      "/elegant-portrait-dancer.jpg",
    ],
    approved: true,
    createdAt: "2024-01-01",
  },
  {
    id: "8",
    naam: "Lucas Peters",
    email: "lucas.peters@glr.nl",
    password: "model123",
    studentnummer: "2024008",
    overMij: "Theater student met ervaring in expressieve fotografie.",
    lengte: 175,
    gender: "man",
    fotos: ["/placeholder.svg?height=400&width=300", "/placeholder.svg?height=400&width=300"],
    approved: true,
    createdAt: "2023-12-28",
  },
]

// Pending models waiting for approval
export const initialPendingModels: Model[] = [
  {
    id: "pending-1",
    naam: "Nina Hermans",
    email: "nina.hermans@glr.nl",
    password: "nina2024",
    studentnummer: "2024009",
    overMij: "Nieuw aangemeld, interesse in portretfotografie.",
    lengte: 163,
    gender: "vrouw",
    fotos: ["/placeholder.svg?height=400&width=300"],
    approved: false,
    createdAt: "2024-01-20",
  },
  {
    id: "pending-2",
    naam: "Thomas Klein",
    email: "thomas.klein@glr.nl",
    password: "thomas2024",
    studentnummer: "2024010",
    overMij: "Wil graag ervaring opdoen als model voor studioprojecten.",
    lengte: 180,
    gender: "man",
    fotos: ["/placeholder.svg?height=400&width=300", "/placeholder.svg?height=400&width=300"],
    approved: false,
    createdAt: "2024-01-19",
  },
]
