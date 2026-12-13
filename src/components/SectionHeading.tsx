type SectionHeadingProps = {
  index: string
  kicker: string
  title: string
  description?: string
}

export default function SectionHeading({ index, kicker, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div className="section-index"><span>{index}</span><i /></div>
      <div className="section-heading-copy">
        <span className="section-kicker">{kicker}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  )
}
