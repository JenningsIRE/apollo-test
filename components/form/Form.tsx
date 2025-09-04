import { useEffect, useRef, useState } from "react";
import { css } from "../../styled-system/css";

const inputStyle = css({
  backgroundColor: "#fff",
  margin: "16px 24px",
  padding: "8px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  position: "sticky",
  top: 0,
  zIndex: 10,
  borderRadius: "8px",
  border: "2px solid black",
  cursor: "pointer",
});

const listStyle = css({
  backgroundColor: "#fff",
  padding: "8px",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  position: "sticky",
  top: 0,
  zIndex: 9999,
  borderRadius: "8px",
  margin: "0px 24px",
  marginTop: "-16px",
  width: "193px",
});

const options = ["one", "two", "three", "four", "five"];

export const Form = () => {
  const [category, setCategory] = useState<string>(options[0]);
  const [value, setValue] = useState<string>(category);
  const [focused, setFocused] = useState<boolean>(false);
  const selectRef = useRef<HTMLSelectElement>();

  useEffect(() => {
    setValue(focused ? "" : category);
  }, [focused]);

  const onFocus = (e) => {
    if (selectRef && selectRef.current && selectRef.current.value === "three") {
      setFocused(true);
    } else {
      setFocused(false);
      fetch("https://example.org/post", {
        method: "POST",
        body: JSON.stringify({ value: selectRef.current.value }),
      }).catch(() => {
        // do nothing
      });
    }
  };
  return (
    <div className={css({ display: "inline-block" })}>
      <select className={inputStyle} ref={selectRef} id="id">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <button onClick={onFocus} className={inputStyle}>
        Submit
      </button>
      {focused && <div>Value can not be three</div>}
    </div>
  );
};
