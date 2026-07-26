const statuses = ["New", "Contacted", "Closed"];

const StatusToggle = ({ value, onChange, disabled = false }) => (
  <select
    className="form-select form-select-sm"
    value={value}
    disabled={disabled}
    onChange={(event) => onChange(event.target.value)}
  >
    {statuses.map((status) => (
      <option key={status} value={status}>
        {status}
      </option>
    ))}
  </select>
);

export default StatusToggle;
