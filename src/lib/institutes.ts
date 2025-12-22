export interface Institute {
  id: string;
  name: string;
  fullName: string;
  logo: string;
  color: string;
  address: string;
  website: string;
}

export const INSTITUTES: Institute[] = [
  {
    id: "nanotechx",
    name: "NanoTechX",
    fullName: "NanoTechX",
    logo: "/institutes/nanotechx.png",
    color: "#006633",
    address: "1-C Khayaban-e-Shamsheer",
    website: "https://nanotechx.org/",
  },
  {
    id: "mmu",
    name: "Multimedia University, MMU Cyberjaya",
    fullName: "Multimedia University",
    logo: "/institutes/mmu-logo.png",
    color: "#003366",
    address: "Persiaran Multimedia, 63100 Cyberjaya, Selangor, Malaysia",
    website: "https://www.mmu.edu.my/",
  },
  {
    id: "maju",
    name: "Mohammad Ali Jinnah University",
    fullName: "Mohammad Ali Jinnah University",
    logo: "/institutes/maju-logo.png",
    color: "#0066CC",
    address: "Karachi, Pakistan",
    website: "www.jinnah.edu",
  },
];

export const getInstituteById = (id: string): Institute | undefined => 
  INSTITUTES.find((inst) => inst.id === id);

export const getInstituteByName = (name: string): Institute | undefined => 
  INSTITUTES.find((inst) => inst.name === name);