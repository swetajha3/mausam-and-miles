import type { StaticImageData } from "next/image";

import jodhpurBlue from "@/assets/jodhpur-blue.jpg";
import jodhpurFort from "@/assets/jodhpur-fort.jpg";
import keralaHouseboat from "@/assets/kerala-houseboat.jpg";
import keralaTea from "@/assets/kerala-tea.jpg";
import ladakhPangong from "@/assets/ladakh-pangong.jpg";
import ladakhStupas from "@/assets/ladakh-stupas.jpg";

/** All trip content lives here. Edit, add or remove a package and the page, form and email follow. */

export type Photo = { src: StaticImageData; alt: string };

export type ItineraryDay = { title: string; description: string };

export type TravelPackage = {
  /** Used in URLs and form values. Lowercase, no spaces, unique. */
  id: string;
  destination: string;
  /** The stops, in the order they are visited. */
  route: string;
  summary: string;
  nights: number;
  /** Per person on twin sharing, in rupees. */
  startingPriceInr: number;
  /** Best months to travel, 1 = January. */
  bestMonths: number[];
  /** The same months in words, e.g. "June to September". */
  bestMonthsLabel: string;
  cardPhoto: Photo;
  detailPhoto: Photo;
  highlights: string[];
  /** One entry per day, so the trip length is itinerary.length. */
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
};

export const packages: TravelPackage[] = [
  {
    id: "ladakh",
    destination: "Ladakh",
    route: "Leh, Nubra Valley and Pangong Tso",
    summary:
      "The high passes are open, the apricots are ripening and Pangong is its deepest blue. Two slow days in Leh come first, so you can adjust to the altitude.",
    nights: 6,
    startingPriceInr: 46500,
    bestMonths: [6, 7, 8, 9],
    bestMonthsLabel: "June to September",
    cardPhoto: {
      src: ladakhStupas,
      alt: "Prayer flags beside a row of white and gold stupas under a deep blue sky in Ladakh",
    },
    detailPhoto: {
      src: ladakhPangong,
      alt: "Clear turquoise water over pebbles at Pangong Tso, with bare brown mountains behind",
    },
    highlights: [
      "A night beside Pangong Tso",
      "Khardung La and the dunes at Hunder",
      "Thiksey and Alchi monasteries",
    ],
    itinerary: [
      {
        title: "Arrive in Leh",
        description:
          "Airport pickup and a full day of rest. Leh sits at about 3,500 metres, so the only plan is tea, water and an early night.",
      },
      {
        title: "Leh at an easy pace",
        description:
          "Leh Palace and the old town in the morning, then Shanti Stupa for sunset.",
      },
      {
        title: "Over Khardung La to Nubra",
        description:
          "Cross the pass and descend to Diskit Monastery. Walk the cold-desert dunes at Hunder before dinner.",
      },
      {
        title: "Nubra to Pangong Tso",
        description:
          "Follow the Shyok river to the lake. Spend the night at a lakeside camp.",
      },
      {
        title: "Back to Leh over Chang La",
        description:
          "Watch sunrise on the water, then drive back with a stop at Thiksey Monastery.",
      },
      {
        title: "Sham Valley",
        description:
          "See the meeting of the Indus and Zanskar rivers, then the painted temples at Alchi.",
      },
      { title: "Fly home", description: "Breakfast and a transfer to Leh airport." },
    ],
    inclusions: [
      "6 nights in hotels and one lakeside camp",
      "Daily breakfast and dinner",
      "Private car with a local driver",
      "Permits for Nubra and Pangong",
      "Airport transfers in Leh",
    ],
    exclusions: [
      "Flights to and from Leh",
      "Lunches and drinks",
      "Monastery and monument entry fees",
      "Travel insurance",
    ],
  },
  {
    id: "kerala",
    destination: "Kerala",
    route: "Kochi, Munnar, Thekkady and Alappuzha",
    summary:
      "After the rains, the hills are green and the backwaters are calm. Go from old Kochi to tea country, then finish with a night on a houseboat.",
    nights: 5,
    startingPriceInr: 32000,
    bestMonths: [10, 11, 12, 1, 2, 3],
    bestMonthsLabel: "October to March",
    cardPhoto: {
      src: keralaHouseboat,
      alt: "A thatched houseboat on a green Kerala backwater lined with coconut palms",
    },
    detailPhoto: {
      src: keralaTea,
      alt: "Bright green tea slopes below a rocky peak in the Kerala hills",
    },
    highlights: [
      "A private houseboat overnight",
      "Tea estate walks in Munnar",
      "A spice garden visit in Thekkady",
    ],
    itinerary: [
      {
        title: "Arrive in Kochi",
        description:
          "Airport pickup, then an evening walk past the Chinese fishing nets in Fort Kochi.",
      },
      {
        title: "Up to Munnar",
        description:
          "Drive into the hills, stopping at waterfalls and viewpoints on the way.",
      },
      {
        title: "Tea country",
        description:
          "Walk through a working tea estate, visit the tea museum and see Mattupetty lake.",
      },
      {
        title: "Spice hills of Thekkady",
        description:
          "Tour a spice garden and spend the afternoon near Periyar lake.",
      },
      {
        title: "Houseboat from Alappuzha",
        description:
          "Board at noon and drift past paddy fields and villages. Meals are cooked on board.",
      },
      {
        title: "Return to Kochi",
        description: "Breakfast on the water, then a drive to Kochi airport.",
      },
    ],
    inclusions: [
      "4 nights in hotels and 1 on a private houseboat",
      "Daily breakfast, and all meals on the houseboat",
      "Private air-conditioned car with driver",
      "Tea estate walk and spice garden visit",
      "Airport transfers in Kochi",
    ],
    exclusions: [
      "Flights to and from Kochi",
      "Lunches and dinners on land",
      "Boat rides at Periyar lake",
      "Travel insurance",
    ],
  },
  {
    id: "rajasthan",
    destination: "Rajasthan",
    route: "Jaipur, Jodhpur and Udaipur",
    summary:
      "Cool, clear days are made for forts and old bazaars. Three cities by road, with time to sit by the lake at the end.",
    nights: 6,
    startingPriceInr: 38500,
    bestMonths: [10, 11, 12, 1, 2, 3],
    bestMonthsLabel: "October to March",
    cardPhoto: {
      src: jodhpurFort,
      alt: "Mehrangarh Fort on its cliff above the rooftops of Jodhpur",
    },
    detailPhoto: {
      src: jodhpurBlue,
      alt: "The packed blue houses of old Jodhpur seen from above",
    },
    highlights: [
      "Amber Fort before the crowds",
      "Jodhpur's blue lanes on foot",
      "Sunset boat ride on Lake Pichola",
    ],
    itinerary: [
      {
        title: "Arrive in Jaipur",
        description:
          "Airport pickup and an evening in the bazaars around Hawa Mahal.",
      },
      {
        title: "Amber Fort and the old city",
        description:
          "Start early at Amber Fort, then visit the City Palace and Jantar Mantar.",
      },
      {
        title: "Drive to Jodhpur",
        description:
          "Cross the plains to the edge of the Thar. Dinner with a view of the fort.",
      },
      {
        title: "Mehrangarh and the blue lanes",
        description:
          "Explore Mehrangarh Fort, then walk down through the blue houses to the clock tower market.",
      },
      {
        title: "Udaipur by way of Ranakpur",
        description:
          "Break the drive at Ranakpur's carved marble Jain temple before reaching the lakes.",
      },
      {
        title: "Udaipur and Lake Pichola",
        description:
          "Spend the morning at the City Palace and take a boat out at sunset.",
      },
      {
        title: "Fly home",
        description: "Breakfast by the lake and a transfer to Udaipur airport.",
      },
    ],
    inclusions: [
      "6 nights in heritage hotels and havelis",
      "Daily breakfast",
      "Private air-conditioned car with driver",
      "Guided walk in old Jodhpur",
      "Shared sunset boat ride on Lake Pichola",
    ],
    exclusions: [
      "Flights to Jaipur and from Udaipur",
      "Lunches and dinners",
      "Fort and palace entry fees",
      "Travel insurance",
    ],
  },
];

export const OTHER_DESTINATION = {
  id: "other",
  label: "Somewhere else, or not sure yet",
} as const;

export const destinationIds = [
  ...packages.map((trip) => trip.id),
  OTHER_DESTINATION.id,
];

export function destinationLabel(id: string): string {
  const trip = packages.find((item) => item.id === id);
  return trip ? `${trip.destination} (${trip.route})` : OTHER_DESTINATION.label;
}

const inrFormat = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const formatInr = (amount: number) => inrFormat.format(amount);

export const formatDuration = (trip: TravelPackage) =>
  `${trip.itinerary.length} days, ${trip.nights} nights`;
