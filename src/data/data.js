import { Speaker, Music, Mic2, Radio } from "lucide-react";

export const CATEGORIES = [
  { id: 1, name: "Party Speakers", icon: Speaker },
  { id: 2, name: "PA Systems", icon: Mic2 },
  { id: 3, name: "Home Theater", icon: Radio },
  { id: 4, name: "Subwoofers", icon: Music },
];

export const PRODUCTS = [
  {
    id: 1,
    name: "JBL PartyBox 310",
    price: 45,
    image: "https://images.unsplash.com/photo-1621516627083-d021c2ee655a?q=80&w=800&auto=format&fit=crop",
    tag: "Popular",
  },
  {
    id: 2,
    name: "Bose S1 Pro+",
    price: 60,
    image: "https://images.unsplash.com/photo-1545454675-3527b9b9ea1e?q=80&w=800&auto=format&fit=crop",
    tag: "Pro Choice",
  },
  {
    id: 3,
    name: "Sony SRS-XP700",
    price: 40,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=800&auto=format&fit=crop",
    tag: "New",
  },
  {
    id: 4,
    name: "Marshall Woburn III",
    price: 55,
    image: "https://images.unsplash.com/photo-1622396173004-9a2c3f59e701?q=80&w=800&auto=format&fit=crop",
    tag: "Vintage",
  },
];

export const FEATURES = [
  { title: "Premium Sound", desc: "Top-tier brands calibrated for best performance." },
  { title: "Instant Delivery", desc: "Get your gear delivered within 2 hours." },
  { title: "Setup Support", desc: "Free on-site setup and sound check included." },
];
