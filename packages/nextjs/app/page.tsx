"use client"
import { useScaffoldReadContract } from "~~/hooks/scaffold-stark/useScaffoldReadContract"
import { useAccount } from "~~/hooks/useAccount"
import { CONTRACT_NAME } from "~~/utils/Constants"
import { IncreaseCounter } from "~~/components/IncreaseCounter"
import { DecreaseCounter } from "~~/components/DecreaseCounter"
import { ResetCounter } from "~~/components/ResetCounter"
import { SetCounter } from "~~/components/SetCounter"
import { CounterEvents } from "~~/components/CounterEvents"

const Home = () => {
  const { data: counterData } = useScaffoldReadContract({
    contractName: CONTRACT_NAME,
    functionName: "get_counter",
  })

  const counter = counterData ? Number(counterData) : 0

  const { data: ownerAddress } = useScaffoldReadContract({
    contractName: CONTRACT_NAME,
    functionName: "owner",
  })

  const ownerAddressStr = ownerAddress ? ownerAddress.toString() : ""

  const { address: connectedAddress } = useAccount()
  const connectedAddressStr = connectedAddress ?? ""

  return (
    <div className="min-h-screen cyber-grid">
      <header className="glass-card mx-4 mt-4 p-6 rounded-xl">
        <div className="flex items-center justify-center gap-4">
          <div className="w-8 h-8 bg-primary rounded-full neon-glow animate-pulse"></div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            STARKNET COUNTER
          </h1>
          <div className="w-8 h-8 bg-accent rounded-full neon-glow animate-pulse"></div>
        </div>
        <p className="text-center text-muted-foreground mt-2 text-sm">Decentralized Counter on Cairo Blockchain</p>
      </header>

      <div className="flex items-center flex-col grow pt-10 px-4">
        <div className="glass-card p-8 rounded-2xl mb-8 text-center min-w-[300px]">
          <div className="text-sm text-muted-foreground mb-2 uppercase tracking-wider">Current Value</div>
          <div className="text-6xl font-bold text-primary neon-glow pulse-glow mb-2">{counter}</div>
          <div className="w-full h-1 bg-gradient-to-r from-primary via-accent to-secondary rounded-full opacity-60"></div>
        </div>

        <div className="glass-card p-6 rounded-xl mb-6">
          <div className="text-sm text-muted-foreground mb-4 text-center uppercase tracking-wider">
            Counter Controls
          </div>
          <div className="flex gap-4 items-center flex-wrap justify-center">
            <IncreaseCounter />
            <DecreaseCounter counter={counter} />
            <ResetCounter counter={counter} connectedAddress={connectedAddressStr} ownerAddress={ownerAddressStr} />
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl mb-6 min-w-[300px]">
          <div className="text-sm text-muted-foreground mb-4 text-center uppercase tracking-wider">
            Set Custom Value
          </div>
          <div className="flex justify-center">
            <SetCounter connectedAddress={connectedAddressStr} ownerAddress={ownerAddressStr} />
          </div>
        </div>

        <CounterEvents />
      </div>
    </div>
  )
}

export default Home
