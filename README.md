# Personal Training App

A personal training management application built with **React Native and Expo**, designed to bring endurance training, strength workouts, and race planning together in one place.
The application integrates with Garmin to retrieve training data and provides tools for tracking strength workouts, reviewing training history, monitoring training volume, and managing upcoming races.

## Screenshots

### Training overview

|                   Dashboard                    |               Training calendar               |
| :--------------------------------------------: | :-------------------------------------------: |
| ![Dashboard](assets/screenshots/dashboard.png) | ![Calendar](/assets/screenshots/calendar.png) |

### Strength training

|                     Workout plans                     |                  Active workout                   |
| :---------------------------------------------------: | :-----------------------------------------------: |
| ![Workout plans](assets/screenshots/workoutPlans.png) | ![Active workout](assets/screenshots/workout.png) |

## Features

### Training Dashboard

- Overview of weekly training volume.
- Analysis of time spent in different heart rate zones.
- Training distribution across different sports.
- Historical weekly training volume trends.

### Training Calendar

- Calendar view of training activities.
- Activity history across multiple sports.
- Detailed activity summaries, including heart rate, pace, distance, duration, and other available metrics.
- Upcoming race events with target distances and times.

### Strength Training

- Create and manage personalized workout plans.
- Track exercises, sets, weights, and repetitions.
- Record completed sets during workouts.

### Garmin Integration

- Retrieve personal training data through Garmin integration.
- Combine endurance and strength training in one application.
- Use training history to review overall training activity.

## Tech Stack

- **React Native** – Mobile application development.
- **Expo** – Development environment and application tooling.
- **TypeScript** – Application logic and type safety.
- **OpenAPI** – Generated API client for backend communication.
- **Garmin API** – Integration with personal training data.

## Related Repository

The application communicates with a separate backend service responsible for handling backend operations and Garmin integration.

- **Backend:** [Backend repository](https://github.com/KaisaK1/training-plan-service.git)

## Getting Started

### Prerequisites

- Node.js
- npm
- Expo Go or a compatible development build.
- Access to the application's backend service.
- Valid Garmin API Key for Garmin-dependent functionality.

### Installation

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env.local` file in the project root and configure the required environment variables.

For example:

```env
EXPO_PUBLIC_API_BASE_URL=<Backend URL>
EXPO_PUBLIC_API_KEY=<API key>
```

### Running the Application

Start the Expo development server:

```bash
npx expo start
```

Follow the instructions in the terminal to open the application on a device or emulator.
For a physical device, make sure it can communicate with the backend service. A `localhost` address on your computer will generally need to be replaced with your computer's local network IP address.

## Project Structure

```text
src/
├── app/          # Application screens and routing
├── client/       # Generated OpenAPI client
├── components/   # Reusable UI components
├── constants/    # Shared constants
├── hooks/        # Custom React hooks
└── utils/        # Utility functions
```

## Future Development

- AI-assisted training planning based on training history and upcoming races.
- Personalized training recommendations.
- Improved analysis of training progress and performance.

## Project Status

This is a personal project developed to support my own training and explore mobile application development with React Native and Expo.
The application is designed around my personal training workflow. Some functionality depends on access to Garmin data and a properly configured backend service.
The project is actively developed, with additional features and improvements planned.
