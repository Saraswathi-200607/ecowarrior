export type Event = {
    name: string;
    date: string; // YYYY-MM-DD
    description: string;
};

export const events: Event[] = [
    {
        name: "World Environment Day",
        date: "2024-06-05",
        description: "A global day for environmental protection and awareness, encouraging action to protect our planet."
    },
    {
        name: "World Oceans Day",
        date: "2024-06-08",
        description: "A day to celebrate the role of the oceans in our everyday life and inspire action to protect the ocean and sustainably use marine resources."
    },
    {
        name: "International Day of Clean Air for Blue Skies",
        date: "2024-09-07",
        description: "A day to raise awareness and facilitate actions to improve air quality."
    },
    {
        name: "World Cleanup Day",
        date: "2024-09-21",
        description: "A global social action program aimed at combating the global solid waste problem, including the problem of marine debris."
    },
    {
        name: "World Rivers Day",
        date: "2024-09-22",
        description: "A celebration of the world's waterways. It highlights the many values of rivers and strives to increase public awareness."
    },
    {
        name: "World Food Day",
        date: "2024-10-16",
        description: "A day of action dedicated to tackling global hunger and striving to eradicate hunger across the world."
    },
    {
        name: "World Soil Day",
        date: "2024-12-05",
        description: "A day to focus attention on the importance of healthy soil and to advocate for the sustainable management of soil resources."
    },
];
