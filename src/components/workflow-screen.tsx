export type WorkflowScreenData = {
  area: string;
  title: string;
  rows: readonly { label: string; value: string }[];
};

export function WorkflowScreen({ area, title, rows, headingLevel = 3 }: WorkflowScreenData & { headingLevel?: 3 | 4 }) {
  const Heading = headingLevel === 4 ? "h4" : "h3";
  return <div className="inner-workspace-screen">
    <div className="inner-screen-bar"><strong>{area}</strong><span>Sample workspace</span></div>
    <div className="inner-screen-body">
      <Heading>{title}</Heading>
      <dl>{rows.map(({label,value}) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </div>;
}
