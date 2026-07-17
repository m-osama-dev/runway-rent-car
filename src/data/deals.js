import dealEconomy from "../assets/images/deals/economy.jpg";
import dealSuv from "../assets/images/deals/suv.jpg";
import dealLuxury from "../assets/images/deals/luxury.jpg";

export const deals = [
  {
    id: "weekend-deal",
    name: "Weekend Getaway",
    car: "Suzuki Cultus",
    category: "Economy",
    image: dealEconomy,
    price: 15000,
    period: "3 Days",
    features: [
      "300 km included",
      "Free in-city delivery",
      "Fuel efficient",
    ],
  },
  {
    id: "airport-deal",
    name: "Airport Round Trip",
    car: "Toyota Fortuner",
    category: "SUV",
    image: dealSuv,
    highlight: true,
    price: 12000,
    period: "Pickup & Drop-off",
    features: [
      "Flight tracking",
      "Meet & greet",
      "60 min waiting",
    ],
  },
  {
    id: "monthly-deal",
    name: "Monthly Business",
    car: "Toyota Corolla Altis",
    category: "Sedan",
    image: '',
    price: 130000,
    period: "30 Days",
    features: [
      "Maintenance included",
      "Dedicated manager",
      "Unlimited support",
    ],
  },
  {
    id: "luxury-deal",
    name: "Luxury Weekend",
    car: "Mercedes E-Class",
    category: "Luxury",
    image: dealLuxury,
    price: 90000,
    period: "2 Days",
    features: [
      "Professional chauffeur",
      "Priority airport service",
      "Premium experience",
    ],
  },
];