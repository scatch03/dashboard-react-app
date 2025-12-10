
export default function Select({ children, ...rest }) {
  return (
    <select className="ui-select" {...rest}>
      {children}
    </select>
  );
}
