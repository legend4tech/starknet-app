"use client"
import { type ChangeEvent, useState } from "react"
import { useScaffoldWriteContract } from "~~/hooks/scaffold-stark/useScaffoldWriteContract"
import { CONTRACT_NAME } from "~~/utils/Constants"

interface SetCounterProps {
  connectedAddress: string
  ownerAddress: string
}

export const SetCounter = ({ connectedAddress, ownerAddress }: SetCounterProps) => {
  const [value, setValue] = useState<string>("")
  const isOwner = connectedAddress && ownerAddress ? BigInt(connectedAddress) === BigInt(ownerAddress) : false

  const { sendAsync, isPending } = useScaffoldWriteContract({
    contractName: CONTRACT_NAME,
    functionName: "set_counter",
    args: [undefined],
  })

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value

    if (/^\d*$/.test(next)) setValue(next)
  }

  const disabled = isPending || !isOwner

  const onSet = async () => {
    try {
      await sendAsync({ args: [Number(value)] })
    } catch (error) {
      console.error("Error setting counter:", error)
    }
  }

  return (
    <div className="flex items-center gap-3 flex-col sm:flex-row">
      <div className="relative">
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          className="w-32 px-4 py-3 bg-input backdrop-blur-sm border border-border/50 rounded-lg
                     text-foreground placeholder-muted-foreground
                     focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                     transition-all duration-300 neon-border border-accent/30 focus:border-accent
                     text-center font-mono text-lg"
          value={value}
          onChange={onChange}
          placeholder="000"
        />
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 pointer-events-none opacity-50"></div>
      </div>

      <button
        className="relative px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold 
                   transition-all duration-300 hover:scale-105 hover:neon-glow
                   disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                   neon-border border-accent/50 hover:border-accent
                   backdrop-blur-sm bg-accent/90 hover:bg-accent min-w-[120px]"
        onClick={onSet}
        disabled={disabled}
      >
        {isPending && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin"></div>
          </div>
        )}
        <span className={isPending ? "opacity-0" : "opacity-100"}>{isPending ? "SETTING..." : "⚡ SET"}</span>
      </button>
    </div>
  )
}
