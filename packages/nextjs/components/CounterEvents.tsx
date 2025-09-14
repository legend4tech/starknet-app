"use client"
import { useScaffoldEventHistory } from "~~/hooks/scaffold-stark/useScaffoldEventHistory"
import { CONTRACT_NAME } from "~~/utils/Constants"

type CounterChangedParsedArgs = {
  caller: string
  old_value: number
  new_value: number
  reason: Reason
}

type Reason = {
  variant: Record<string, {}>
}

export const CounterEvents = () => {
  const { data, isLoading, error } = useScaffoldEventHistory({
    contractName: CONTRACT_NAME,
    eventName: "CounterChanged",
    fromBlock: 0n,
    watch: true,
    format: true,
  })

  if (error)
    return (
      <div className="glass-card p-4 rounded-xl border-destructive/50 text-destructive text-center">
        ⚠ Error loading events
      </div>
    )

  if (isLoading && (!data || data.length === 0)) {
    return (
      <div className="glass-card p-6 rounded-xl text-center">
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <div className="w-4 h-4 border-2 border-muted-foreground/30 border-t-muted-foreground rounded-full animate-spin"></div>
          Loading events...
        </div>
      </div>
    )
  }

  const activeVariant = (reason: Reason): string => {
    const variant = reason.variant
    const keys = Object.keys(variant)
    if (keys.length == 0) {
      return ""
    } else if (keys.length == 1) {
      return keys[0]
    } else {
      return keys.find((key) => variant[key]) ?? ""
    }
  }

  return (
    <div className="w-full max-w-2xl">
      <div className="glass-card p-6 rounded-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <h3 className="text-lg font-semibold text-foreground uppercase tracking-wider">Event History</h3>
          <div className="flex-1 h-px bg-gradient-to-r from-accent/50 to-transparent"></div>
        </div>

        <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar">
          {data && data.length > 0 ? (
            data.map((ev: { parsedArgs: CounterChangedParsedArgs }, idx: number) => (
              <div
                key={idx}
                className="glass-card p-4 rounded-lg border border-border/30 hover:border-accent/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Transaction #{idx + 1}</div>
                  <div className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full font-mono">
                    {activeVariant(ev.parsedArgs.reason)}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-xs">From</span>
                    <span className="text-secondary font-mono text-lg">{ev.parsedArgs.old_value}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-muted-foreground text-xs">→</span>
                    <div className="w-8 h-px bg-gradient-to-r from-secondary via-accent to-primary"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-xs">To</span>
                    <span className="text-primary font-mono text-lg">{ev.parsedArgs.new_value}</span>
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-border/20">
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Caller:</span>
                    <span className="font-mono ml-1 text-accent">
                      {ev.parsedArgs.caller.slice(0, 6)}...{ev.parsedArgs.caller.slice(-4)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-muted/20 flex items-center justify-center">📊</div>
              No events recorded yet
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
