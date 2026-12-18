import { profile } from '../data/profile.js'
import CountUp from './CountUp.jsx'

const isPlainNumber = (value) => /^\d+$/.test(String(value).trim())

const ProofStrip = () => (
  <section aria-label="Key facts" className="border-b border-border bg-background">
    <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-px bg-border lg:grid-cols-4">
      {profile.proof.map((item) => (
        <div key={item.label} className="bg-background px-5 py-6 sm:px-6 sm:py-8">
          <p className="text-gradient-proof font-mono text-xl font-semibold tracking-tight sm:text-2xl lg:text-[26px]">
            {isPlainNumber(item.value) ? (
              <CountUp value={item.value} />
            ) : (
              item.value
            )}
          </p>
          <p className="mt-2 text-sm text-muted">{item.label}</p>
          {item.detail && (
            <p className="mt-1 text-xs leading-relaxed text-muted">{item.detail}</p>
          )}
        </div>
      ))}
    </div>
  </section>
)

export default ProofStrip
