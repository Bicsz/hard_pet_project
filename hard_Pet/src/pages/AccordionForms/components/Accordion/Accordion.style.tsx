import styled from "styled-components";

const Wrapper = styled("div")`
  border: 1px solid rgba(0, 0, 0, 0.5);
  width: 100%;
  position: relative;
`;
const Header = styled("button")`
  align-content: flex-start;
  background: transparent;
  border: 0px solid gray;
  border-bottom: 1px solid rgba(0, 0, 0, 0.2);
  padding: 10px;
  width: 100%;
  min-height: 50px;
  cursor: pointer;
  text-align: left;
  position: relative;
`;

const Title = styled("span")`
  font-size: 14px;
`;

const Arrow = styled("div")<{ isOpen: boolean }>`
  ${(props) => `
    z-index: 2;
  position: absolute;
  height: 16px;
  width: 16px;
  right: 16px;
  top: calc(50% - 8px);
  transform:${props.isOpen ? "rotate(90deg)" : "rotate(-90deg)"};
  transition:.3s ease-in-out .0s;
  &::after {
    z-index: 2;
    position: relative;
    text-align: center;
    content: "<";
  }
  `}
`;

export const Styled = { Wrapper, Header, Title, Arrow };
