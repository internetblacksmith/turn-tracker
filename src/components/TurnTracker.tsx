import { useCallback, useEffect, useState } from "react";
import { PHASES } from "@/lib/constants";
import { useGameState } from "@/hooks/useGameState";
import { LifeCounterPanel } from "./LifeCounterPanel";
import { PhaseHeader } from "./PhaseHeader";
import { PhaseList } from "./PhaseList";
import { PhaseDescription } from "./PhaseDescription";
import { NavigationControls } from "./NavigationControls";
import { SettingsButton } from "./SettingsButton";
import { SettingsModal } from "./SettingsModal";
import { DesktopLayout } from "./DesktopLayout";

const TurnTracker = () => {
  const { gameState, updateGameState, resetGameState, isLoaded } =
    useGameState();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const {
    currentPhaseIndex,
    currentSubPhaseIndex,
    turns,
    activePlayerIndex,
    players,
  } = gameState;

  const [activePlayer, player1Name, player2Name, player1Life, player2Life] = [
    activePlayerIndex + 1 as 1 | 2,
    players[0].name,
    players[1].name,
    players[0].life,
    players[1].life,
  ];

  const nextStep = useCallback(() => {
    const phase = PHASES[currentPhaseIndex];
    if (
      phase.subPhases &&
      currentSubPhaseIndex < phase.subPhases.length - 1
    ) {
      updateGameState({ currentSubPhaseIndex: currentSubPhaseIndex + 1 });
    } else if (currentPhaseIndex < PHASES.length - 1) {
      updateGameState({
        currentPhaseIndex: currentPhaseIndex + 1,
        currentSubPhaseIndex: 0,
      });
    } else {
      updateGameState({
        turns: turns + 1,
        activePlayerIndex: activePlayerIndex === 0 ? 1 : 0,
        currentPhaseIndex: 0,
        currentSubPhaseIndex: 0,
      });
    }
  }, [currentPhaseIndex, currentSubPhaseIndex, turns, activePlayerIndex, updateGameState]);

  const prevStep = useCallback(() => {
    if (currentSubPhaseIndex > 0) {
      updateGameState({ currentSubPhaseIndex: currentSubPhaseIndex - 1 });
    } else if (currentPhaseIndex > 0) {
      const prevPhase = PHASES[currentPhaseIndex - 1];
      updateGameState({
        currentPhaseIndex: currentPhaseIndex - 1,
        currentSubPhaseIndex: prevPhase.subPhases
          ? prevPhase.subPhases.length - 1
          : 0,
      });
    }
  }, [currentPhaseIndex, currentSubPhaseIndex, updateGameState]);

  const goToPhase = (phaseIndex: number) => {
    updateGameState({
      currentPhaseIndex: phaseIndex,
      currentSubPhaseIndex: 0,
    });
  };

  const togglePlayer = () => {
    updateGameState({
      activePlayerIndex: activePlayerIndex === 0 ? 1 : 0,
    });
  };

  const passTurn = () => {
    updateGameState({
      turns: turns + 1,
      activePlayerIndex: activePlayerIndex === 0 ? 1 : 0,
      currentPhaseIndex: 0,
      currentSubPhaseIndex: 0,
    });
  };



  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextStep();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevStep();
      } else if (e.key === "r" || e.key === "R") {
        resetGameState();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextStep, prevStep, resetGameState]);

  if (!isLoaded) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

   const phase = PHASES[currentPhaseIndex];
   const currentStepName = phase.subPhases
     ? phase.subPhases[currentSubPhaseIndex].name
     : phase.shortName;
   const currentDescription = phase.subPhases
     ? phase.subPhases[currentSubPhaseIndex].description
     : phase.description;

  return (
    <div className="h-[100dvh] bg-background p-2 md:p-3 lg:p-4 flex flex-col lg:flex-row overflow-hidden gap-2 md:gap-3 lg:gap-4">
      {/* Settings Modal */}
       <SettingsModal
         isOpen={settingsOpen}
         onClose={() => setSettingsOpen(false)}
         player1Name={player1Name}
         player2Name={player2Name}
         onPlayer1NameChange={(name) =>
           updateGameState({ 
             players: [
               { ...players[0], name },
               players[1],
             ]
           })
         }
         onPlayer2NameChange={(name) =>
           updateGameState({ 
             players: [
               players[0],
               { ...players[1], name },
             ]
           })
         }
         onSetStartingLife={(p1Life, p2Life) => {
           updateGameState({
             players: [
               { ...players[0], life: p1Life },
               { ...players[1], life: p2Life },
             ],
           });
         }}
       />

       {/* Main Content Area - Mobile/Tablet */}
       <div className="flex-1 flex flex-col lg:hidden overflow-hidden">
         {/* Settings Button */}
         <div className="mb-2 md:mb-3">
           <SettingsButton
             onClick={() => setSettingsOpen(true)}
             visible="mobile"
           />
         </div>

         {/* Life Counters */}
         <div className="flex items-center justify-between gap-2 md:gap-3 mb-2 md:mb-3">
           <LifeCounterPanel
             playerName={player1Name}
             playerNumber={1}
             life={player1Life}
             isActive={activePlayer === 1}
             onLifeChange={(newLife) =>
               updateGameState({ 
                 players: [
                   { ...players[0], life: newLife },
                   players[1],
                 ]
               })
             }
           />

           <PhaseHeader
             phase={phase}
             stepName={currentStepName}
             activePlayer={activePlayer}
             turnNumber={turns}
             onPlayerToggle={togglePlayer}
           />

           <LifeCounterPanel
             playerName={player2Name}
             playerNumber={2}
             life={player2Life}
             isActive={activePlayer === 2}
             onLifeChange={(newLife) =>
               updateGameState({ 
                 players: [
                   players[0],
                   { ...players[1], life: newLife },
                 ]
               })
             }
           />
         </div>

          {/* Phase List */}
          <PhaseList
            currentPhase={currentPhaseIndex}
            currentSubPhase={currentSubPhaseIndex}
            onPhaseSelect={goToPhase}
          />

         {/* Phase Description */}
         <PhaseDescription
           description={currentDescription}
           activePlayer={activePlayer}
         />

         {/* Navigation Controls */}
         <NavigationControls
           onPrevStep={prevStep}
           onNextStep={nextStep}
           onPassTurn={passTurn}
           onReset={resetGameState}
           disablePrev={currentPhaseIndex === 0 && currentSubPhaseIndex === 0}
         />
      </div>

       {/* Settings Button - Desktop */}
       <SettingsButton
         onClick={() => setSettingsOpen(true)}
         visible="desktop"
       />

        {/* Desktop Layout */}
        <DesktopLayout
          gameState={{
            currentPhaseIndex,
            currentSubPhaseIndex,
            activePlayer,
            turns,
            player1Name,
            player2Name,
            player1Life,
            player2Life,
          }}
          phase={phase}
          currentStepName={currentStepName}
          currentDescription={currentDescription}
          handlers={{
            onPhaseSelect: goToPhase,
            onPlayerToggle: togglePlayer,
            onLifeChange: (player, newLife) => {
              if (player === 1) {
                updateGameState({ 
                  players: [
                    { ...players[0], life: newLife },
                    players[1],
                  ]
                });
              } else {
                updateGameState({ 
                  players: [
                    players[0],
                    { ...players[1], life: newLife },
                  ]
                });
              }
            },
            onPrevStep: prevStep,
            onNextStep: nextStep,
            onPassTurn: passTurn,
            onReset: resetGameState,
          }}
        />
    </div>
  );
};

export default TurnTracker;
