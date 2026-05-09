const Spinner = ({ size = 20, color = 'var(--color-accent-primary)' }) => {
  return (
    <div
      className="spinner"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderTopColor: color,
      }}
    />
  );
};

export default Spinner;
