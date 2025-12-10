import { useDataLoader } from "../../hooks/useDataLoader";
import Button from "../ui/Button";
import ErrorMessage from "../ui/ErrorMessage";

export default function AsyncDataWidget() {
  const { data, reload } = useDataLoader();

  return (
    <div className="widget async-data-widget">
      <div className="widget-header">
        <h3>Async аналітика</h3>
        <Button onClick={reload}>Перезавантажити</Button>
      </div>
      {data.error ? (
        <ErrorMessage text={data.error} />
      ) : (
        <pre className="async-data-pre">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}
