
import type { TranslationKeys } from "./locales/en.json";

type Item = {
  name: string;
  category: string;
};

type GameData = {
  categories: string[];
  items: Item[];
};

type Game = {
    id: string;
    titleKey: TranslationKeys;
    descriptionKey: TranslationKeys;
    data: GameData;
    ageGroup: '5-12' | '13-18' | '18-24';
}

export const games: Game[] = [
    {
        id: "waste-sorting",
        titleKey: "game_waste_sorting_title",
        descriptionKey: "game_waste_sorting_desc",
        ageGroup: '5-12',
        data: {
            categories: ["Recyclable", "Organic", "Landfill"],
            items: [
                { name: "Plastic Bottle", category: "Recyclable" },
                { name: "Apple Core", category: "Organic" },
                { name: "Glass Jar", category: "Recyclable" },
                { name: "Potato Peels", category: "Organic" },
                { name: "Plastic Wrap", category: "Landfill" },
                { name: "Newspaper", category: "Recyclable" },
                { name: "Styrofoam Cup", category: "Landfill" },
                { name: "Leftover Food", category: "Organic" },
            ]
        }
    },
    {
        id: "energy-sources",
        titleKey: "game_energy_sources_title",
        descriptionKey: "game_energy_sources_desc",
        ageGroup: '5-12',
        data: {
            categories: ["Renewable", "Non-Renewable"],
            items: [
                { name: "Sunlight", category: "Renewable" },
                { name: "Coal", category: "Non-Renewable" },
                { name: "Wind", category: "Renewable" },
                { name: "Natural Gas", category: "Non-Renewable" },
                { name: "Water (Hydro)", category: "Renewable" },
                { name: "Crude Oil", category: "Non-Renewable" },
                { name: "Geothermal Heat", category: "Renewable" },
            ]
        }
    },
    {
        id: "policy-simulator",
        titleKey: "game_policy_simulator_title",
        descriptionKey: "game_policy_simulator_desc",
        ageGroup: '18-24',
        data: {
            categories: ["High Impact", "Medium Impact", "Low Impact"],
            items: [
                { name: "Carbon Tax", category: "High Impact" },
                { name: "Nationwide Plastic Ban", category: "High Impact" },
                { name: "Subsidize Electric Vehicles", category: "Medium Impact" },
                { name: "Invest in Public Transit", category: "Medium Impact" },
                { name: "Launch Awareness Campaign", category: "Low Impact" },
                { name: "Promote Community Gardens", category: "Low Impact" },
            ]
        }
    },
    {
        id: "ecosystem-balance",
        titleKey: "game_ecosystem_balance_title",
        descriptionKey: "game_ecosystem_balance_desc",
        ageGroup: '13-18',
        data: {
            categories: ["Boosts Ecosystem", "Harms Ecosystem"],
            items: [
                { name: "Introduce Native Plants", category: "Boosts Ecosystem" },
                { name: "Reforestation Project", category: "Boosts Ecosystem" },
                { name: "Industrial Runoff", category: "Harms Ecosystem" },
                { name: "Introduce Invasive Species", category: "Harms Ecosystem" },
                { name: "Create Wildlife Corridor", category: "Boosts Ecosystem" },
                { name: "Over-fishing", category: "Harms Ecosystem" },
            ]
        }
    }
]
