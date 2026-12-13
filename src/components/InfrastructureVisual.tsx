import { motion, useReducedMotion } from 'framer-motion'
import { Cloud, LockKeyhole, Network, Server, ShieldCheck } from 'lucide-react'

export default function InfrastructureVisual() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="infrastructure-visual" role="img" aria-label="Illustration of connected cloud, network, server and security infrastructure">
      <div className="visual-grid" />
      <div className="visual-glow" />
      <div className="visual-top-label"><span className="status-dot" /> INFRASTRUCTURE / OVERVIEW</div>
      <div className="visual-coordinate coordinate-top">AWS · CLOUD LAYER</div>
      <div className="visual-coordinate coordinate-bottom">01 / SYSTEM MAP</div>
      <svg className="connection-lines" viewBox="0 0 540 430" fill="none" aria-hidden="true">
        <path d="M266 105V156M266 156H151V204M266 156H384V204M151 258V295H266V325M384 258V295H266" />
        <path className="line-dash" d="M266 156V325" />
        <circle cx="266" cy="156" r="3" /><circle cx="151" cy="295" r="3" /><circle cx="384" cy="295" r="3" />
      </svg>
      <motion.div
        className="resource-card cloud-resource"
        initial={shouldReduceMotion ? false : { y: 9, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.22 }}
      >
        <span className="resource-icon cloud-icon"><Cloud size={19} /></span>
        <span className="resource-text"><strong>Cloud environment</strong><small>regions · resources</small></span>
        <span className="resource-state"><i /> mapped</span>
      </motion.div>
      <div className="resource-card network-resource">
        <span className="resource-icon network-icon"><Network size={18} /></span>
        <span className="resource-text"><strong>VPC network</strong><small>subnets · routing</small></span>
      </div>
      <div className="resource-card server-resource">
        <span className="resource-icon server-icon"><Server size={18} /></span>
        <span className="resource-text"><strong>Compute layer</strong><small>EC2 · Linux</small></span>
      </div>
      <div className="resource-card security-resource">
        <span className="resource-icon security-icon"><ShieldCheck size={18} /></span>
        <span className="resource-text"><strong>Security controls</strong><small>IAM · policies</small></span>
      </div>
      <div className="visual-lock"><LockKeyhole size={13} /><span>secure by design</span></div>
      <div className="visual-footer"><span>CONNECTED SYSTEMS</span><span className="footer-wave"><i /><i /><i /><i /><i /><i /><i /></span><span>LEARNING IN PROGRESS</span></div>
    </div>
  )
}
