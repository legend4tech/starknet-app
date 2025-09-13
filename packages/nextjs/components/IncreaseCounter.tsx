
"use client"

import { useScaffoldWriteContract } from "~~/hooks/scaffold-stark/useScaffoldWriteContract"
import { CONTRACT_NAME } from "~~/utils/Constants"

export const IncreaseCounter = () => {
  const {sendAsync, isPending} = useScaffoldWriteContract({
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
      className="btn btn-primary"
      onClick={handleIncreaseCounter}
      disabled={isPending}
    >
      {isPending ? "Increasing..." : "Increase Counter"}
    </button>
  )
}