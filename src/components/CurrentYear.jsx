

function CurrentYear() {
  const year = new Date().getFullYear();

  return (
    <div className="current-year">
      <p>
        📅 The current year is: <strong>{year}</strong>
      </p>

    
      <p className="inline-example">
        Inline version: <em>{new Date().getFullYear()}</em>
      </p>
    </div>
  );
}

export default CurrentYear;
