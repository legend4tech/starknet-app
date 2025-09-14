"use client"

import { useScaffoldWriteContract } from "~~/hooks/scaffold-stark/useScaffoldWriteContract"
import { CONTRACT_NAME } from "~~/utils/Constants"

interface DecreaseCounterProps {
  counter: number
}

export const DecreaseCounter = ({ counter }: DecreaseCounterProps) => {
  const { sendAsync, isPending } = useScaffoldWriteContract({
    contractName: CONTRACT_NAME,
    functionName: "decrease_counter",
  })

  const handleDecreaseCounter = async () => {
    try {
      await sendAsync()
    } catch (error) {
      console.error("Error decreasing counter:", error)
    }
  }

  const isZero = counter == 0

  return (
    <button
      className="relative px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold 
                 transition-all duration-300 hover:scale-105 hover:neon-glow
                 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                 neon-border border-secondary/50 hover:border-secondary
                 backdrop-blur-sm bg-secondary/90 hover:bg-secondary"
      onClick={handleDecreaseCounter}
      disabled={isPending || isZero}
    >
      {isPending && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-secondary-foreground/30 border-t-secondary-foreground rounded-full animate-spin"></div>
        </div>
      )}
      <span className={isPending ? "opacity-0" : "opacity-100"}>↙ DECREASE</span>
    </button>
  )
}
