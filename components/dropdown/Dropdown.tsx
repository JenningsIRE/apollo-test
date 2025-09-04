import { useEffect, useState } from "react";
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

export const DropDown = () => {
  const [category, setCategory] = useState<string>(options[0]);
  const [value, setValue] = useState<string>(category);
  const [focused, setFocused] = useState<boolean>(false);

  useEffect(() => {
    setValue(focused ? "" : category);
  }, [focused]);

  const onFocus = (e) => {
    document.addEventListener(
      "click",
      () => {
        setFocused(false);
      },
      {
        once: true,
      }
    );
    setFocused(true);
    e.stopPropagation();
  };
  return (
    <div className={css({ display: "inline-block" })}>
      <input
        className={inputStyle}
        value={value}
        type="text"
        onClick={onFocus}
        placeholder="Search..."
        onChange={(e) => {
          setValue(e.target.value);
        }}
      />
      {focused && (
        <div
          className={css({
            position: "absolute",
          })}
        >
          <div className={listStyle}>
            {options
              .filter((option) => option.includes(value))
              .map((option) => {
                const highlighted =
                  option === category ? { color: "#1877f2" } : {};
                return (
                  <div
                    key={option}
                    className={css({
                      "&:hover": {
                        backgroundColor: "#f0f2f5",
                      },
                    })}
                    style={highlighted}
                    onClick={() => {
                      setCategory(option);
                    }}
                  >
                    {option}
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
};
