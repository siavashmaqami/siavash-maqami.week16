/* eslint-disable react/prop-types */
const Input = ({ handleChange, hint, query, isValid }) => {
  return (
    <div className="input">
      <label htmlFor="input">{hint}</label>
      <input
        type="text"
        value={query}
        id="input"
        onChange={handleChange}
        style={{
          outline: "none",
          border: query ? `2px solid ${isValid ? "green" : "red"}` : undefined,
        }}
      />
    </div>
  );
};

export { Input };
