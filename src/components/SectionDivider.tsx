export function SectionDivider() {
  return (
    <div aria-hidden="true" className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="section-divider">
        <span className="section-divider__line" />
        <span className="section-divider__node" />
        <span className="section-divider__line section-divider__line--right" />
      </div>
    </div>
  );
}
