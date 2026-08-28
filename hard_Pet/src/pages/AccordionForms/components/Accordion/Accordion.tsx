import { useState, type ReactNode } from "react";
import { Styled } from "./Accordion.style";

interface AccordionProps {
  title: string;
  children: ReactNode;
}

export const Accordion = ({ title, children }: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <Styled.Wrapper>
      {
        //TODO: Было бы классно сделать анимацию раскрытия и закрытия аккордиона
      }
      <Styled.Header
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
      >
        <Styled.Title>{title}</Styled.Title>
        <Styled.Arrow isOpen={isOpen} />
      </Styled.Header>

      {/* 
      TODO: если бы все было так просто - тогда было не так интересно
        если сделать так - то у тебя размонтируется все (включая состояние формы)
        А нужно так, чтобы при открытии аккордиона и ввода туда чего-то, потом закрытии и заного открытии - стейт в полях сохранялся, но в DOM-дереве полей не было
        ----------------------------------
        Подсказка: реакт-контекст 
        
      */}
      {isOpen && <div>{children}</div>}
    </Styled.Wrapper>
  );
};
