"use client";

const row1 = [
  "React", "Next.js", "JavaScript", "TypeScript", "HTML / CSS", "Node.js", 
  "Express", "Socket.io", "Python", "REST API", "Framer Motion", "WebGL / GLSL", 
  "Canvas API", "WebRTC", "PM2", "GraphQL"
];

const row2 = [
  "C / C++", "STM32 / ARM", "Arduino", "ESP32 / ESP8266", "LoRa / Meshtastic", 
  "nRF24L01", "KiCad", "AM32 Firmware", "SWD / JTAG", "UART / I2C / SPI", 
  "AWS EC2", "Nginx", "Git / CI-CD", "Linux Mint", "CAD / FreeCAD", "Bambu Studio", 
  "Betaflight"
];

export default function TechStack() {
  return (
    <section 
      className="relative py-[80px] overflow-hidden flex flex-col gap-[20px]"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 50% 50%, rgba(120, 40, 200, 0.15), transparent),
          linear-gradient(135deg, #0d0d1a 0%, #1a0a2e 25%, #2d0a4e 50%, #1a1040 75%, #0a0a1a 100%)
        `
      }}
    >
      
      {/* Row 1 Container (Left -> Right) */}
      <div className="relative fade-mask flex items-center h-[80px]">
        {/* Ghost Text */}
        <div className="absolute whitespace-nowrap font-black uppercase text-[15vw] leading-none opacity-[0.04] text-white flex animate-ghost-lr w-max pointer-events-none">
          <div className="flex-shrink-0 pr-8">FRONTEND · SOFTWARE · REACT · PYTHON · WEB · NODE</div>
          <div className="flex-shrink-0 pr-8">FRONTEND · SOFTWARE · REACT · PYTHON · WEB · NODE</div>
        </div>

        {/* Liquid Pills */}
        <div className="relative z-10 flex whitespace-nowrap animate-marquee-lr w-max">
          <div className="flex flex-shrink-0">
            {row1.map((skill, i) => (
              <div key={`r1a-${i}`} className="liquid-pill mx-2 flex-shrink-0">
                {skill}
              </div>
            ))}
          </div>
          <div className="flex flex-shrink-0">
            {row1.map((skill, i) => (
              <div key={`r1b-${i}`} className="liquid-pill mx-2 flex-shrink-0">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 Container (Right -> Left) */}
      <div className="relative fade-mask flex items-center h-[80px]">
        {/* Ghost Text */}
        <div className="absolute whitespace-nowrap font-black uppercase text-[15vw] leading-none opacity-[0.04] text-white flex animate-ghost-rl w-max pointer-events-none">
          <div className="flex-shrink-0 pr-8">HARDWARE · EMBEDDED · CLOUD · STM32 · C++ · IOT</div>
          <div className="flex-shrink-0 pr-8">HARDWARE · EMBEDDED · CLOUD · STM32 · C++ · IOT</div>
        </div>

        {/* Liquid Pills */}
        <div className="relative z-10 flex whitespace-nowrap animate-marquee-rl w-max">
          <div className="flex flex-shrink-0">
            {row2.map((skill, i) => (
              <div key={`r2a-${i}`} className="liquid-pill mx-2 flex-shrink-0">
                {skill}
              </div>
            ))}
          </div>
          <div className="flex flex-shrink-0">
            {row2.map((skill, i) => (
              <div key={`r2b-${i}`} className="liquid-pill mx-2 flex-shrink-0">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
