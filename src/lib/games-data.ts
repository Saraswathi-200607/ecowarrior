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
}

export const games: Game[] = [
    {
        id: "waste-sorting",
        titleKey: "game_waste_sorting_title",
        descriptionKey: "game_waste_sorting_desc",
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
        id: "animal-habitats",
        titleKey: "game_animal_habitats_title",
        descriptionKey: "game_animal_habitats_desc",
        data: {
            categories: ["Rainforest", "Desert", "Arctic"],
            items: [
                { name: "Monkey", category: "Rainforest" },
                { name: "Camel", category: "Desert" },
                { name: "Polar Bear", category: "Arctic" },
                { name: "Toucan", category: "Rainforest" },
                { name: "Scorpion", category: "Desert" },
                { name: "Seal", category: "Arctic" },
                { name: "Orchid", category: "Rainforest" },
                { name: "Cactus", category: "Desert" },
            ]
        }
    },
    {
        id: "water-usage",
        titleKey: "game_water_usage_title",
        descriptionKey: "game_water_usage_desc",
        data: {
            categories: ["Water Saving", "Water Wasting"],
            items: [
                { name: "Fixing Leaks", category: "Water Saving" },
                { name: "Short Shower", category: "Water Saving" },
                { name: "Running Tap While Brushing", category: "Water Wasting" },
                { name: "Watering Lawn at Noon", category: "Water Wasting" },
                { name: "Using a Bucket for Car Wash", category: "Water Saving" },
                { name: "Full Laundry Load", category: "Water Saving" },
                { name: "Long Bath", category: "Water Wasting" },
            ]
        }
    },
    {
        id: "recycling-actions",
        titleKey: "game_recycling_actions_title",
        descriptionKey: "game_recycling_actions_desc",
        data: {
            categories: ["Reduce", "Reuse", "Recycle"],
            items: [
                { name: "Using a cloth bag", category: "Reuse" },
                { name: "Turning off lights", category: "Reduce" },
                { name: "Crushing cans", category: "Recycle" },
                { name: "Refilling a water bottle", category: "Reuse" },
                { name: "Taking shorter showers", category: "Reduce" },
                { name: "Sorting paper from plastic", category: "Recycle" },
                { name: "Donating old clothes", category: "Reuse" },
                { name: "Buying products with less packaging", category: "Reduce" },
            ]
        }
    },
    {
        id: "community-actions",
        titleKey: "game_community_actions_title",
        descriptionKey: "game_community_actions_desc",
        data: {
            categories: ["Helpful Actions", "Harmful Actions"],
            items: [
                { name: "Planting Trees", category: "Helpful Actions" },
                { name: "Littering in a Park", category: "Harmful Actions" },
                { name: "Organizing a Cleanup", category: "Helpful Actions" },
                { name: "Wasting Water", category: "Harmful Actions" },
                { name: "Using a Bicycle", category: "Helpful Actions" },
                { name: "Leaving Lights On", category: "Harmful Actions" },
                { name: "Volunteering for an NGO", category: "Helpful Actions" },
                { name: "Single-Use Plastics", category: "Harmful Actions" },
            ]
        }
    }
]
