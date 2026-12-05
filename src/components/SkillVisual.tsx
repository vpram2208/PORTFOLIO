import { motion, useReducedMotion } from 'motion/react';

interface SkillVisualProps {
  categoryId: string;
}

export function SkillVisual({ categoryId }: SkillVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  switch (categoryId) {
    case 'generative-agentic-ai':
      return (
        <div className="mb-4 overflow-hidden rounded-lg border border-[#FF7A00]/35 bg-slate-50/95 dark:bg-[#0B0D14]/90 bg-engineering-dots transition-colors">
          <svg
            viewBox="0 0 360 96"
            className="w-full h-auto block"
            role="img"
            aria-label="Agentic AI workflow and RAG orchestration graphic"
          >
            {/* Connections */}
            <g stroke="#A855F7" strokeOpacity="0.45" strokeWidth="1.4" fill="none">
              <path d="M 68 48 L 154 48" />
              <path d="M 206 48 C 236 48 242 26 276 26" />
              <path d="M 206 48 C 236 48 242 70 276 70" />
            </g>

            {!prefersReducedMotion && (
              <>
                <motion.circle
                  r="3"
                  fill="#22D3EE"
                  animate={{ cx: [68, 154], cy: [48, 48], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.circle
                  r="2.8"
                  fill="#C084FC"
                  animate={{ cx: [206, 240, 276], cy: [48, 28, 26], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.6, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.circle
                  r="2.8"
                  fill="#F472B6"
                  animate={{ cx: [206, 240, 276], cy: [48, 68, 70], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.6, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              </>
            )}

            {/* Prompt Node */}
            <rect x="20" y="34" width="52" height="28" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-border)" />
            <text x="46" y="51" textAnchor="middle" fill="var(--svg-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              LLM
            </text>

            {/* Agent Hub */}
            <circle cx="180" cy="48" r="24" fill="var(--svg-hub-purple)" stroke="#A855F7" strokeWidth="1.5" />
            <text x="180" y="46" textAnchor="middle" fill="var(--svg-text)" fontSize="9.5" fontWeight="700" fontFamily="Inter, sans-serif">
              Agent
            </text>
            <text x="180" y="57" textAnchor="middle" fill="var(--svg-purple-text)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Graph
            </text>

            {/* RAG & Tools */}
            <rect x="276" y="14" width="64" height="24" rx="5" fill="var(--svg-node-bg)" stroke="#22D3EE" strokeOpacity="0.65" />
            <text x="308" y="29" textAnchor="middle" fill="var(--svg-cyan-text)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              RAG Index
            </text>

            <rect x="276" y="58" width="64" height="24" rx="5" fill="var(--svg-node-bg)" stroke="#A855F7" strokeOpacity="0.65" />
            <text x="308" y="73" textAnchor="middle" fill="var(--svg-purple-text)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Tool Call
            </text>
          </svg>
        </div>
      );

    case 'ml-data-science':
      return (
        <div className="mb-4 overflow-hidden rounded-lg border border-[#FACC15]/40 bg-slate-50/95 dark:bg-[#0B0D14]/90 bg-engineering-dots transition-colors">
          <svg
            viewBox="0 0 360 96"
            className="w-full h-auto block"
            role="img"
            aria-label="Machine learning model curve and feature distribution graphic"
          >
            {/* Axes */}
            <line x1="24" y1="78" x2="180" y2="78" stroke="var(--svg-border)" strokeWidth="1" />
            <line x1="24" y1="16" x2="24" y2="78" stroke="var(--svg-border)" strokeWidth="1" />

            {/* Smooth Fit Curve */}
            <motion.path
              d="M 28 70 Q 68 68 96 44 T 174 22"
              fill="none"
              stroke="#F472B6"
              strokeWidth="2"
              initial={prefersReducedMotion ? undefined : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            />

            {/* Scatter Points */}
            {[
              [42, 66],
              [62, 58],
              [84, 52],
              [106, 38],
              [132, 32],
              [158, 24],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3" fill={idx % 2 === 0 ? '#22D3EE' : '#F472B6'} />
            ))}

            {/* Feature Bars */}
            {[
              { x: 214, h: 28, color: '#F472B6' },
              { x: 234, h: 46, color: '#A855F7' },
              { x: 254, h: 36, color: '#22D3EE' },
              { x: 274, h: 54, color: '#F472B6' },
              { x: 294, h: 40, color: '#818CF8' },
              { x: 314, h: 50, color: '#34D399' },
            ].map((bar, i) => (
              <motion.rect
                key={bar.x}
                x={bar.x}
                y={78 - bar.h}
                width="12"
                height={bar.h}
                rx="3"
                fill={bar.color}
                fillOpacity="0.85"
                initial={prefersReducedMotion ? undefined : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                style={{ transformOrigin: `${bar.x + 6}px 78px` }}
              />
            ))}
          </svg>
        </div>
      );

    case 'languages-core':
      return (
        <div className="mb-4 overflow-hidden rounded-lg border border-[#FBBF24]/40 bg-slate-50/95 dark:bg-[#05070E]/90 bg-engineering-dots transition-colors">
          <svg
            viewBox="0 0 360 96"
            className="w-full h-auto block"
            role="img"
            aria-label="Programming languages and data structures tree graphic"
          >
            {/* Binary Tree / AST */}
            <g stroke="#FBBF24" strokeOpacity="0.45" strokeWidth="1.2">
              <line x1="94" y1="24" x2="58" y2="50" />
              <line x1="94" y1="24" x2="130" y2="50" />
              <line x1="58" y1="50" x2="40" y2="74" />
              <line x1="58" y1="50" x2="76" y2="74" />
              <line x1="130" y1="50" x2="112" y2="74" />
              <line x1="130" y1="50" x2="148" y2="74" />
            </g>
            {[
              [94, 24, '#FBBF24'],
              [58, 50, '#22D3EE'],
              [130, 50, '#22D3EE'],
              [40, 74, '#94A3B8'],
              [76, 74, '#FBBF24'],
              [112, 74, '#34D399'],
              [148, 74, '#94A3B8'],
            ].map(([cx, cy, color], idx) => (
              <circle
                key={idx}
                cx={cx as number}
                cy={cy as number}
                r="6"
                fill="var(--svg-node-bg)"
                stroke={color as string}
                strokeWidth="1.5"
              />
            ))}

            {/* Code Editor Pill */}
            <rect x="184" y="18" width="156" height="60" rx="6" fill="var(--svg-node-bg)" stroke="rgba(251,191,36,0.45)" />
            <text x="198" y="38" fill="var(--svg-amber-text)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              def solve(graph):
            </text>
            <text x="208" y="54" fill="var(--svg-cyan-text)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              return O(V + E)
            </text>
            <text x="198" y="69" fill="var(--svg-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Python · C · SQL
            </text>
          </svg>
        </div>
      );

    case 'backend-databases':
      return (
        <div className="mb-4 overflow-hidden rounded-lg border border-[#34D399]/35 bg-slate-50/95 dark:bg-[#05070E]/90 bg-engineering-dots transition-colors">
          <svg
            viewBox="0 0 360 96"
            className="w-full h-auto block"
            role="img"
            aria-label="FastAPI backend service and relational database architecture graphic"
          >
            <path d="M 106 48 L 154 48" stroke="#34D399" strokeOpacity="0.6" strokeWidth="1.5" />
            <path d="M 228 48 L 272 48" stroke="#22D3EE" strokeOpacity="0.6" strokeWidth="1.5" />

            {!prefersReducedMotion && (
              <>
                <motion.circle
                  r="3"
                  fill="#34D399"
                  animate={{ cx: [106, 154], cy: [48, 48], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
                <motion.circle
                  r="3"
                  fill="#22D3EE"
                  animate={{ cx: [228, 272], cy: [48, 48], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.4, delay: 0.45, repeat: Infinity }}
                />
              </>
            )}

            <rect x="24" y="28" width="82" height="40" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-border)" />
            <text x="65" y="45" textAnchor="middle" fill="var(--svg-text)" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
              REST API
            </text>
            <text x="65" y="59" textAnchor="middle" fill="var(--svg-emerald-text)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              JSON / HTTP
            </text>

            <rect x="154" y="24" width="74" height="48" rx="6" fill="var(--svg-node-bg)" stroke="#34D399" strokeWidth="1.4" />
            <text x="191" y="45" textAnchor="middle" fill="var(--svg-text)" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
              FastAPI
            </text>
            <text x="191" y="60" textAnchor="middle" fill="var(--svg-emerald-text)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Flask · Node
            </text>

            {/* Database Cylinder */}
            <path
              d="M 272 30 C 272 24 332 24 332 30 L 332 66 C 332 72 272 72 272 66 Z"
              fill="var(--svg-node-bg)"
              stroke="#22D3EE"
              strokeWidth="1.3"
            />
            <ellipse cx="302" cy="30" rx="30" ry="6" fill="var(--svg-node-alt)" stroke="#22D3EE" strokeWidth="1.2" />
            <text x="302" y="53" textAnchor="middle" fill="var(--svg-cyan-text)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              MySQL
            </text>
          </svg>
        </div>
      );

    case 'distributed-messaging':
      return (
        <div className="mb-4 overflow-hidden rounded-lg border border-[#38BDF8]/35 bg-slate-50/95 dark:bg-[#0B0D14]/90 bg-engineering-dots transition-colors">
          <svg
            viewBox="0 0 360 96"
            className="w-full h-auto block"
            role="img"
            aria-label="Apache Kafka event partitions and Socket.IO streaming graphic"
          >
            {/* Partition Lanes */}
            {[24, 48, 72].map((y, idx) => (
              <g key={y}>
                <line x1="76" y1={y} x2="262" y2={y} stroke="var(--svg-track)" strokeWidth="2" />
                <text x="26" y={y + 3} fill="var(--svg-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  topic.{idx}
                </text>
                {!prefersReducedMotion && (
                  <motion.rect
                    y={y - 4}
                    width="18"
                    height="8"
                    rx="2"
                    fill={idx === 1 ? '#818CF8' : '#22D3EE'}
                    animate={{ x: [80, 238], opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 1.9,
                      delay: idx * 0.45,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                )}
              </g>
            ))}

            <rect x="270" y="22" width="70" height="52" rx="6" fill="var(--svg-node-bg)" stroke="#22D3EE" strokeWidth="1.3" />
            <text x="305" y="45" textAnchor="middle" fill="var(--svg-text)" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
              Socket.IO
            </text>
            <text x="305" y="60" textAnchor="middle" fill="var(--svg-cyan-text)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Async Ack
            </text>
          </svg>
        </div>
      );

    case 'web-technologies':
      return (
        <div className="mb-4 overflow-hidden rounded-lg border border-[#60A5FA]/35 bg-slate-50/95 dark:bg-[#05070E]/90 bg-engineering-dots transition-colors">
          <svg
            viewBox="0 0 360 96"
            className="w-full h-auto block"
            role="img"
            aria-label="Responsive React frontend browser interface graphic"
          >
            {/* Browser Frame */}
            <rect x="24" y="12" width="312" height="72" rx="6" fill="var(--svg-node-bg)" stroke="rgba(96,165,250,0.45)" strokeWidth="1.2" />
            <line x1="24" y1="28" x2="336" y2="28" stroke="var(--svg-track)" />
            <circle cx="36" cy="20" r="2.5" fill="#FB7185" />
            <circle cx="46" cy="20" r="2.5" fill="#FBBF24" />
            <circle cx="56" cy="20" r="2.5" fill="#34D399" />
            <rect x="74" y="16" width="140" height="8" rx="4" fill="var(--svg-track)" />

            {/* UI Layout Cards inside Browser */}
            <rect x="36" y="36" width="96" height="38" rx="4" fill="var(--svg-node-alt)" stroke="#60A5FA" strokeOpacity="0.55" />
            <rect x="44" y="44" width="54" height="5" rx="2" fill="#60A5FA" />
            <rect x="44" y="54" width="76" height="4" rx="2" fill="var(--svg-muted)" />
            <rect x="44" y="62" width="44" height="4" rx="2" fill="#34D399" />

            <rect x="144" y="36" width="84" height="38" rx="4" fill="var(--svg-node-alt)" stroke="var(--svg-border)" />
            <circle cx="186" cy="55" r="11" fill="none" stroke="#60A5FA" strokeWidth="1.4" />
            <circle cx="186" cy="55" r="3.5" fill="#60A5FA" />

            <rect x="240" y="36" width="84" height="38" rx="4" fill="var(--svg-node-alt)" stroke="var(--svg-border)" />
            <text x="282" y="53" textAnchor="middle" fill="var(--svg-blue-text)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              &lt;React /&gt;
            </text>
            <text x="282" y="66" textAnchor="middle" fill="var(--svg-muted)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              HTML · CSS · JS
            </text>
          </svg>
        </div>
      );

    case 'developer-tools':
      return (
        <div className="mb-4 overflow-hidden rounded-lg border border-[#818CF8]/35 bg-slate-50/95 dark:bg-[#05070E]/90 bg-engineering-dots transition-colors">
          <svg
            viewBox="0 0 360 96"
            className="w-full h-auto block"
            role="img"
            aria-label="Git branching pipeline and Google Cloud deployment graphic"
          >
            {/* Git Branches */}
            <path d="M 32 62 L 220 62" stroke="#818CF8" strokeWidth="2" />
            <path d="M 68 62 C 88 62 92 32 114 32 L 166 32 C 188 32 192 62 212 62" fill="none" stroke="#22D3EE" strokeWidth="1.8" />
            {[
              [44, 62, '#818CF8'],
              [84, 62, '#818CF8'],
              [122, 32, '#22D3EE'],
              [162, 32, '#22D3EE'],
              [212, 62, '#34D399'],
            ].map(([cx, cy, color], idx) => (
              <circle key={idx} cx={cx as number} cy={cy as number} r="5" fill="var(--svg-node-bg)" stroke={color as string} strokeWidth="2" />
            ))}

            {/* Deploy Arrow to GCP */}
            <path d="M 220 62 L 258 48" stroke="#34D399" strokeWidth="1.5" strokeDasharray="3 3" />
            <rect x="260" y="24" width="78" height="48" rx="6" fill="var(--svg-node-bg)" stroke="#818CF8" strokeWidth="1.3" />
            <text x="299" y="45" textAnchor="middle" fill="var(--svg-text)" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
              GCP Deploy
            </text>
            <text x="299" y="60" textAnchor="middle" fill="var(--svg-purple-text)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              Git · Linux
            </text>
          </svg>
        </div>
      );

    case 'cybersecurity':
    default:
      return (
        <div className="mb-4 overflow-hidden rounded-lg border border-[#FB7185]/35 bg-slate-50/95 dark:bg-[#05070E]/90 bg-engineering-dots transition-colors">
          <svg
            viewBox="0 0 360 96"
            className="w-full h-auto block"
            role="img"
            aria-label="Cybersecurity packet inspection and radar sweep graphic"
          >
            {/* Radar Target */}
            <circle cx="80" cy="48" r="30" fill="none" stroke="#FB7185" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="80" cy="48" r="18" fill="none" stroke="#FB7185" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 3" />
            {!prefersReducedMotion && (
              <motion.line
                x1="80"
                y1="48"
                x2="80"
                y2="18"
                stroke="#FB7185"
                strokeWidth="1.6"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '80px 48px' }}
              />
            )}
            <circle cx="80" cy="48" r="3.5" fill="#FB7185" />

            {/* Shield + Telemetry */}
            <path
              d="M 180 20 L 210 28 L 210 50 C 210 66 196 74 180 78 C 164 74 150 66 150 50 L 150 28 Z"
              fill="var(--svg-node-bg)"
              stroke="#FB7185"
              strokeWidth="1.4"
            />
            <path d="M 171 49 L 177 55 L 190 41" fill="none" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />

            <rect x="234" y="24" width="104" height="48" rx="6" fill="var(--svg-node-bg)" stroke="rgba(251,113,133,0.45)" />
            <text x="246" y="43" fill="var(--svg-rose-text)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Nmap · Wireshark
            </text>
            <text x="246" y="59" fill="var(--svg-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Wazuh · Sysmon
            </text>
          </svg>
        </div>
      );
  }
}
