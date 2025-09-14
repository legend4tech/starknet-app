"use client"

import { uint256 } from "starknet"
import { useDeployedContractInfo } from "~~/hooks/scaffold-stark"
import {
  createContractCall,
  useScaffoldMultiWriteContract,
} from "~~/hooks/scaffold-stark/useScaffoldMultiWriteContract"
import useScaffoldStrkBalance from "~~/hooks/scaffold-stark/useScaffoldStrkBalance"
import { CONTRACT_NAME } from "~~/utils/Constants"

const DECIMALS = 18n
const PAYMENT_TOKENS = 1n // single source of truth for cost in STRK units
const PAYMENT_AMOUNT = uint256.bnToUint256(PAYMENT_TOKENS * 10n ** DECIMALS)

interface ResetCounterProps {
  counter: number
  connectedAddress: string
  ownerAddress: string
}

export const ResetCounter = ({ counter, connectedAddress, ownerAddress }: ResetCounterProps) => {
  const { data: counterContract } = useDeployedContractInfo(CONTRACT_NAME)
  const counterAddress = counterContract?.address

  const { value: strkBalance } = useScaffoldStrkBalance({ address: connectedAddress })

  const isOwner = connectedAddress && ownerAddress ? BigInt(connectedAddress) === BigInt(ownerAddress) : false

  const isZero = counter == 0
  const hasEnoughBalance = (strkBalance ?? 0n) >= PAYMENT_TOKENS * 10n ** DECIMALS

  const resetCall = {
    contractName: CONTRACT_NAME,
    functionName: "reset_counter",
    args: [],
  }

  let calls: any[] = []
  if (isOwner) {
    calls = [resetCall]
  } else {
    if (counterAddress) {
      calls = [createContractCall("Strk", "approve", [counterAddress, PAYMENT_AMOUNT]), resetCall]
    }
  }

  const { sendAsync, isPending } = useScaffoldMultiWriteContract({ calls })

  const handleResetCounter = async () => {
    try {
      await sendAsync()
    } catch (error) {
      console.error("Error resetting counter:", error)
    }
  }

  return (
    <button
      className="relative px-6 py-3 bg-destructive text-destructive-foreground rounded-lg font-semibold 
                 transition-all duration-300 hover:scale-105 hover:neon-glow
                 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                 neon-border border-destructive/50 hover:border-destructive
                 backdrop-blur-sm bg-destructive/90 hover:bg-destructive"
      title={isOwner ? `Resetting the counter costs ${PAYMENT_TOKENS.toString()} STRK.` : undefined}
      onClick={handleResetCounter}
      disabled={isPending || isZero || (!isOwner && !hasEnoughBalance) || calls.length === 0}
    >
      {isPending && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-destructive-foreground/30 border-t-destructive-foreground rounded-full animate-spin"></div>
        </div>
      )}
      <span className={isPending ? "opacity-0" : "opacity-100"}>⟲ RESET</span>
    </button>
  )
}
