"use client"

import { useScaffoldWriteContract } from "~~/hooks/scaffold-stark/useScaffoldWriteContract"
import { CONTRACT_NAME } from "~~/utils/Constants"

export const IncreaseCounter = () => {
  const { sendAsync, isPending } = useScaffoldWriteContract({
    contractName: CONTRACT_NAME,
    functionName: "increase_counter",
  })

  const handleIncreaseCounter = async () => {
    try {
      await sendAsync()
    } catch (error) {
      console.error("Error increasing counter:", error)
    }
  }

  return (
    <button
      className="relative px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold 
                 transition-all duration-300 hover:scale-105 hover:neon-glow
                 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                 neon-border border-primary/50 hover:border-primary
                 backdrop-blur-sm bg-primary/90 hover:bg-primary"
      onClick={handleIncreaseCounter}
      disabled={isPending}
    >
      {isPending && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
        </div>
      )}
      <span className={isPending ? "opacity-0" : "opacity-100"}>↗ INCREASE</span>
    </button>
  )
}
