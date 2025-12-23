import { ChangeEvent } from "react";
import "./ChooseNum.css";

// 컴포넌트의 props에 대한 타입 정의
interface ChooseNumProps {
  inputValue: (e: ChangeEvent<HTMLInputElement>) => void;
  findNumber: () => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

function ChooseNum({ inputValue, findNumber, inputRef }: ChooseNumProps) {
  return (
    <div className="choose-num-container">
      <div className="input-section">
        <label htmlFor="inputValue" className="input-label">
          숫자 입력 (1-100)
        </label>
        <div className="input-wrapper">
          <input
            type="number"
            id="inputValue"
            className="number-input"
            onChange={inputValue}
            min="1"
            max="100"
            placeholder="1부터 100 사이의 숫자"
            ref={inputRef}
          />
          <button className="submit-button" onClick={findNumber}>
            제출
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChooseNum;
