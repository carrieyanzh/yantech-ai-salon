export type Salon = {
  id: string;
  name: string;
  area: string;
  address: string;
  postalCode: string;
  phone: string;
  email: string;
  openingHours: string;
  closingTime: string;
  distance: string;
  mapPosition: {
    left: string;
    top: string;
  };
};

export const salons: Salon[] = [
  {
    id: "orchard",
    name: "YanTech Orchard",
    area: "Orchard",
    address: "12 Orchard Lane #02-14",
    postalCode: "238000",
    phone: "81234567",
    email: "hello@yantech.example",
    openingHours: "Daily 10:00 AM – 8:00 PM",
    closingTime: "8:00 PM",
    distance: "2.1 km",
    mapPosition: { left: "62%", top: "34%" },
  },
  {
    id: "tampines",
    name: "YanTech Tampines",
    area: "Tampines",
    address: "10 Tampines Hub #03-22",
    postalCode: "529000",
    phone: "81234567",
    email: "hello@yantech.example",
    openingHours: "Daily 10:00 AM – 8:00 PM",
    closingTime: "8:00 PM",
    distance: "4.8 km",
    mapPosition: { left: "34%", top: "60%" },
  },
  {
    id: "jurong",
    name: "YanTech Jurong",
    area: "Jurong",
    address: "63 Jurong Gateway #01-08",
    postalCode: "608000",
    phone: "81234567",
    email: "hello@yantech.example",
    openingHours: "Daily 10:00 AM – 8:00 PM",
    closingTime: "8:00 PM",
    distance: "4.8 km",
    mapPosition: { left: "76%", top: "72%" },
  },
];