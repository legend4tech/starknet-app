
"use client";
import { ChangeEvent, useState } from "react";
import { useScaffoldWriteContract } from "~~/hooks/scaffold-stark/useScaffoldWriteContract";
import { CONTRACT_NAME } from "~~/utils/Constants";

interface SetCounterProps {
  connectedAddress: string
  ownerAddress: string
}

export const SetCounter = ({connectedAddress, ownerAddress}:SetCounterProps) => {
  const [value, setValue] = useState<string>("");
  const isOwner = (connectedAddress && ownerAddress)? BigInt(connectedAddress) === BigInt(ownerAddress) : false;

const {sendAsync, isPending} = useScaffoldWriteContract({
  contractName: CONTRACT_NAME,
  functionName: "set_counter",
  args: [undefined],
});

const onChange = (e: ChangeEvent<HTMLInputElement>) => {
  const next = e.target.value;

  if (/^\d*$/.test(next)) 
    setValue(next);
  
};

const disabled = isPending || !isOwner;

const onSet = async () => {
  try {
    await sendAsync({args: [Number(value)]});

  }
  catch (error) {
    console.error("Error setting counter:", error);
  }
};

  return (
    <div className="flex items-center gap-2">
      <input type="text" inputMode="numeric" pattern="[0-9]*" className="input input-bordered w-32" value={value} onChange={onChange} placeholder="New value" />
      <button className="btn btn-primary" onClick={onSet} disabled={disabled}>
        {isPending ? "Setting..." : "Set Counter"}
      </button>
    </div>
  );
}