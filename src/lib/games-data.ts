
import type { TranslationKeys } from "./locales/en.json";

type Item = {
  name: string;
  category: string;
};

export type GameData = {
  categories: string[];
  items: Item[];
};

export type CrosswordData = {
  theme: string;
  grid: (string | null)[][];
  clues: {
    across: { num: number, clue: string, answer: string }[];
    down: { num: number, clue: string, answer: string }[];
  };
};

export type Game = {
    id: string;
    titleKey: TranslationKeys;
    descriptionKey: TranslationKeys;
    data: GameData | CrosswordData | null;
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
        id: "recycle-bot-workshop",
        titleKey: "game_recycle_bot_workshop_title",
        descriptionKey: "game_recycle_bot_workshop_desc",
        ageGroup: '13-18',
        data: null, // This is a puzzle game, not a sorting game
    },
    {
        id: "river-rescue",
        titleKey: "game_river_rescue_title",
        descriptionKey: "game_river_rescue_desc",
        ageGroup: '13-18',
        data: { categories: [], items: [] }, // Action game, not sorting. Data is non-null to be playable.
    },
    {
        id: "sustainability-city",
        titleKey: "game_sustainability_city_title",
        descriptionKey: "game_sustainability_city_desc",
        ageGroup: '18-24',
        data: null, // This is a city-builder game, not a sorting game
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
    },
    {
        id: "eco-match",
        titleKey: "game_eco_match_title",
        descriptionKey: "game_eco_match_desc",
        ageGroup: '5-12',
        data: null
    },
    {
        id: "eco-crossword",
        titleKey: "game_eco_crossword_title",
        descriptionKey: "game_eco_crossword_desc",
        ageGroup: '13-18',
        data: {
            theme: 'Habitats and Ecosystems',
            grid: [
                [null, {num: 1, letter: 'F'}, {num: 0, letter: 'O'}, {num: 0, letter: 'R'}, {num: 0, letter: 'E'}, {num: 0, letter: 'S'}, {num: 0, letter: 'T'}, null, null],
                [null, {num: 0, letter: 'L'}, null, null, {num: 2, letter: 'E'}, null, {num: 3, letter: 'U'}, null, null],
                [{num: 4, letter: 'W'}, {num: 0, letter: 'E'}, {num: 0, letter: 'T'}, {num: 0, letter: 'L'}, {num: 0, letter: 'A'}, {num: 0, letter: 'N'}, {num: 0, letter: 'D'}, null, null],
                [{num: 0, letter: 'A'}, null, null, null, {num: 0, letter: 'C'}, null, {num: 0, letter: 'N'}, null, {num: 5, letter: 'R'}],
                [{num: 0, letter: 'T'}, null, {num: 6, letter: 'D'}, {num: 0, letter: 'E'}, {num: 0, letter: 'S'}, {num: 0, letter: 'E'}, {num: 0, letter: 'R'}, {num: 0, letter: 'T'}, {num: 0, letter: 'E'}],
                [{num: 0, letter: 'E'}, null, null, null, {num: 0, letter: 'O'}, null, {num: 0, letter: 'A'}, null, {num: 0, letter: 'E'}],
                [{num: 0, letter: 'R'}, null, null, {num: 7, letter: 'C'}, {num: 0, letter: 'O'}, {num: 0, letter: 'R'}, {num: 0, letter: 'A'}, {num: 0, letter: 'L'}, {num: 0, letter: 'F'}],
            ],
            clues: {
                across: [
                    { num: 1, clue: 'Large area covered chiefly with trees and undergrowth', answer: 'FOREST' },
                    { num: 4, clue: 'Land consisting of marshes or swamps', answer: 'WETLAND' },
                    { num: 6, clue: 'A dry, barren area of land', answer: 'DESERT' },
                    { num: 7, clue: 'Underwater ecosystem characterized by reef-building animals', answer: 'CORAL' },
                ],
                down: [
                    { num: 1, clue: 'A large body of water that is part of an ocean', answer: 'OCEAN' },
                    { num: 2, clue: 'A community of interacting organisms and their physical environment', answer: 'ECOSYSTEM' },
                    { num: 3, clue: 'A large, open area of country with grass and few trees', answer: 'GRASSLAND' },
                    { num: 5, clue: 'A structure made by an animal, especially a bird, for laying eggs', answer: 'NEST' },
                ],
            }
        }
    }
]
