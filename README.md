# Eco Journey - A Gamified AI Platform for Environmental Education

This is a Next.js application built with Firebase Studio. It's a gamified learning platform designed to teach students about environmental topics through interactive tasks, quizzes, games, and AI-powered features.

## Tech Stack

*   **Framework:** Next.js
*   **UI Library:** React with TypeScript
*   **Components:** ShadCN UI
*   **Styling:** Tailwind CSS
*   **Generative AI:** Genkit (Google Gemini)

## Running the Project Locally

To run this project on your local machine using Visual Studio Code, follow these steps.

### 1. Prerequisites

First, make sure you have **Node.js** installed on your computer. This project requires it to run. You can download it from the official [Node.js website](https://nodejs.org/). Installing Node.js will also install **npm** (Node Package Manager).

### 2. Project Setup

1.  **Open in VS Code**: Open the entire project folder in Visual Studio Code.

2.  **Install Dependencies**: Open the integrated terminal in VS Code (`Terminal` > `New Terminal`) and run the following command. This will download and install all the necessary packages defined in `package.json`.
    ```bash
    npm install
    ```

3.  **Set Up Environment Variables**: The app's AI features require an API key for Google's Gemini models.
    *   In the root of your project, create a new file named `.env.local`.
    *   Add the following line to this file, replacing `YOUR_API_KEY` with your actual Google AI API key. You can get a key from [Google AI Studio](https://aistudio.google.com/app/apikey).
        ```
        GEMINI_API_KEY=YOUR_API_KEY
        ```

### 3. Run the Application

This project has two parts that need to run simultaneously: the Next.js web application and the Genkit AI flows. You will need **two separate terminals** in VS Code.

*   **In your first terminal**, run the web application:
    ```bash
    npm run dev
    ```
    This command starts the Next.js development server. Once it's ready, it will show a message indicating the app is available at **http://localhost:9002**.

*   **In your second terminal**, run the Genkit AI flows:
    ```bash
    npm run genkit:watch
    ```
    This command starts the Genkit development service, which allows the web app to communicate with your AI logic and reloads it when you make changes.

### 4. View in Your Browser

Once both processes are running, open your web browser and navigate to:

**http://localhost:9002**

You should see the login page for the "Eco Journey" application. You can now explore all the features locally.
