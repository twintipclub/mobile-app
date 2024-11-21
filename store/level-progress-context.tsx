import React, { createContext, useContext, useState } from "react";

interface Level {
  id: string | number;
  level: number;
  progress: number;
}

interface LevelProgressData {
  currentLevel: number;
  title: string;
  pointsToNext: number;
  progress: number;
}

interface LevelProgressContextType {
  levels: Level[];
  currentLevelProgress: LevelProgressData;
  setCurrentLevel: (levelId: string | number) => void;
}

const LevelProgressContext = createContext<
  LevelProgressContextType | undefined
>(undefined);

export const LevelProgressProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [levels, setLevels] = useState<Level[]>([
    { id: 1, level: 1, progress: 100 },
    { id: 2, level: 2, progress: 75 },
    { id: 3, level: 3, progress: 30 },
    { id: 4, level: 4, progress: 50 },
    { id: 5, level: 5, progress: 45 },
    { id: 6, level: 6, progress: 65 },
  ]);

  const [currentLevelProgress, setCurrentLevelProgress] =
    useState<LevelProgressData>({
      currentLevel: 1,
      title: "Silver Star",
      pointsToNext: 500,
      progress: 0.85,
    });

  const setCurrentLevel = (levelId: string | number) => {
    const selectedLevel = levels.find((level) => level.id === levelId);
    if (selectedLevel) {
      setCurrentLevelProgress({
        currentLevel: selectedLevel.level,
        title: `Level ${selectedLevel.level} Star`, // You can customize the title logic
        pointsToNext: 500, // You can calculate this based on your logic
        progress: selectedLevel.progress / 100, // Convert percentage to decimal
      });
    }
  };

  return (
    <LevelProgressContext.Provider
      value={{ levels, currentLevelProgress, setCurrentLevel }}
    >
      {children}
    </LevelProgressContext.Provider>
  );
};

export const useLevelProgress = () => {
  const context = useContext(LevelProgressContext);
  if (context === undefined) {
    throw new Error(
      "useLevelProgress must be used within a LevelProgressProvider",
    );
  }
  return context;
};
