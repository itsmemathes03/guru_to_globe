interface LedgerLineProps {
  label: string
}

export function LedgerLine({ label }: LedgerLineProps) {
  return <div className="ledger-line my-6">{label}</div>
}
