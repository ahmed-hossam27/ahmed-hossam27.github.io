import { profile } from '../data/profile.js'

const TechMarquee = () => (
  <div className="marquee overflow-hidden border-y border-border py-6" aria-hidden="true">
    <div className="marquee-track flex w-max">
      {[0, 1].map((group) => (
        <div key={group} className="flex shrink-0 items-center">
          {profile.marquee.map((item, index) => (
            <span key={`${group}-${item}`} className="flex items-center">
              <span
                className={`px-6 text-[34px] font-bold tracking-tight ${
                  index % 2 === 0 ? 'text-text' : 'text-[#71717f]'
                }`}
              >
                {item}
              </span>
              <span className="text-lg text-accent">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
)

export default TechMarquee
