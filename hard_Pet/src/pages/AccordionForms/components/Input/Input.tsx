import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = (props: InputProps) => {
  //TODO: label бы ко всем компонентам инпутов, текст которого бы прокидывался одинакого для всех в пропсах в поле label
  return <input {...props} />;
};
