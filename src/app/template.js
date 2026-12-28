// Re-mounts on every navigation, so each page glides in (styles: .m-page in globals.css).
export default function Template({ children }) {
  return <div className="m-page">{children}</div>;
}
