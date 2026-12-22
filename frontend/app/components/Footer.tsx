/**
 * Site footer: brand blurb, quick links, data-source credits, legal note.
 */
export default function Footer() {
  return (
    <footer className="mt-auto bg-[#241812] px-6 pb-8 pt-12 text-[#e8d5c5]">
      <div className="mx-auto max-w-[1120px]">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
          {/* brand + blurb */}
          <div>
            <div className="mb-3 flex items-center gap-2.5 text-lg font-extrabold">
              <span className="h-[22px] w-[22px] rounded-full bg-[radial-gradient(circle_at_40%_35%,#fffdf5,#ffc457_55%,#ff9d3c_100%)]" />
              PV-<span className="text-sunset-gradient">Yield</span>
            </div>
            <p className="max-w-[320px] text-sm leading-relaxed text-[#b89a85]">
              Honest rooftop solar estimates for Indian homes — built on
              measured roof area, real satellite weather, and industry-standard
              solar physics.
            </p>
          </div>

          {/* product links */}
          <div>
            <h5 className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#f0a97e]">
              Product
            </h5>
            {[
              { label: "Analyze my roof", href: "#analyze" },
              { label: "How it works", href: "#how" },
              { label: "Sample report", href: "#results" },
              { label: "GitHub Repository", href: "https://github.com/supriyachaurasiya1503/py-yield", external: true },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mb-2 block text-sm text-[#c9b3a4] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* data sources */}
          <div>
            <h5 className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#f0a97e]">
              Data sources
            </h5>
            {[
              { label: "Google Maps", href: "https://developers.google.com/maps" },
              { label: "EU JRC PVGIS", href: "https://re.jrc.ec.europa.eu/pvgis/" },
              { label: "NASA POWER", href: "https://power.larc.nasa.gov/" },
              { label: "NREL PVWatts", href: "https://pvwatts.nrel.gov/" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-2 block text-sm text-[#c9b3a4] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#3a281e] pt-5 text-xs text-[#9c7a63] sm:flex-row sm:justify-between">
          <span>
            © 2026 PV-Yield · Built by{" "}
            <a
              href="https://github.com/supriyachaurasiya1503"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e8d5c5] underline-offset-2 hover:underline"
            >
              Supriya Chaurasiya
            </a>
          </span>
          <span>Estimates only — confirm with a certified installer.</span>
        </div>
      </div>
    </footer>
  );
}
