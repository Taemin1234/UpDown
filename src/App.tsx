import { useState, useEffect, useRef, ChangeEvent } from "react";

import "./App.css";

import ChooseNum from "./components/ChooseNum";
import TryShow from "./components/TryShow";
import ResultShow from "./components/ResultShow";

function App() {
  const [inputVal, setInputVal] = useState<number | undefined>(undefined);
  const [inputHistory, setInputHistory] = useState<Array<[number, string]>>([]);
  const [rand, setRand] = useState<number>(0);
  const [tryCount, setTryCount] = useState<number>(0);
  const [resultRecord, setResultRecord] = useState<Array<[string, number]>>([]);
  const [message, setMessage] = useState<string>("");
  const [messageType, setMessageType] = useState<"success" | "error" | "info" | "">("");
  const [showNicknameInput, setShowNicknameInput] = useState<boolean>(false);
  const [nickname, setNickname] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    generateRandomNum();
  }, []);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const generateRandomNum = () => {
    const randomNum: number = Math.floor(Math.random() * 100) + 1;
    setRand(randomNum);
    console.log(`난수 ${randomNum}`);
  };

  const inputValue = (e: ChangeEvent<HTMLInputElement>): void => {
    setInputVal(Number(e.target.value));
  };

  const clearInput = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const compareNum = () => {
    if (inputVal !== undefined) {
      if (inputVal < rand) {
        setMessage("UP! 더 큰 숫자를 입력하세요");
        setMessageType("info");
        setInputHistory((prevHistory) => [...prevHistory, [inputVal, "Up"]]);
        setTryCount((n) => n + 1);
      } else if (inputVal > rand) {
        setMessage("DOWN! 더 작은 숫자를 입력하세요");
        setMessageType("info");
        setInputHistory((prevHistory) => [...prevHistory, [inputVal, "Down"]]);
        setTryCount((n) => n + 1);
      } else {
        setMessage("정답입니다! 🎉");
        setMessageType("success");
        setShowNicknameInput(true);
      }
    }
  };

  const handleSubmitNickname = () => {
    if (nickname.trim() !== "") {
      setResultRecord((prevRecord) => [
        ...prevRecord,
        [nickname.trim(), tryCount + 1],
      ]);
    }
    setInputHistory([]);
    setTryCount(0);
    setShowNicknameInput(false);
    setNickname("");
    generateRandomNum();
    setMessage("새로운 게임이 시작되었습니다!");
    setMessageType("success");
  };

  const handleSkipNickname = () => {
    setInputHistory([]);
    setTryCount(0);
    setShowNicknameInput(false);
    setNickname("");
    generateRandomNum();
    setMessage("새로운 게임이 시작되었습니다!");
    setMessageType("success");
  };

  const findNumber = () => {
    if (inputVal === undefined || isNaN(inputVal)) {
      setMessage("숫자를 입력해주세요");
      setMessageType("error");
    } else if (inputVal < 1 || inputVal > 100) {
      setMessage("1에서 100 사이의 숫자만 입력해주세요");
      setMessageType("error");
    } else {
      compareNum();
    }
    clearInput();
    setInputVal(undefined);
  };

  return (
    <div className="App">
      <div className="app-container">
        <header className="app-header">
          <h1>🎯 Up & Down 게임</h1>
          <p className="subtitle">1부터 100 사이의 숫자를 맞춰보세요!</p>
        </header>

        {message && (
          <div className={`message message-${messageType}`}>
            {message}
          </div>
        )}

        {showNicknameInput && (
          <div className="nickname-modal">
            <div className="nickname-modal-content">
              <h2>🎉 축하합니다!</h2>
              <p>{tryCount + 1}회 만에 정답을 맞추셨습니다!</p>
              <div className="nickname-input-group">
                <input
                  type="text"
                  placeholder="닉네임을 입력해주세요"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSubmitNickname()}
                  autoFocus
                  className="nickname-input"
                />
                <div className="nickname-buttons">
                  <button onClick={handleSubmitNickname} className="btn btn-primary">
                    저장
                  </button>
                  <button onClick={handleSkipNickname} className="btn btn-secondary">
                    건너뛰기
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <main className="main-content">
          <ChooseNum
            inputValue={inputValue}
            findNumber={findNumber}
            inputRef={inputRef}
          />
          <TryShow tryCount={tryCount} inputHistory={inputHistory} />
          <ResultShow resultRecord={resultRecord} />
        </main>
      </div>
    </div>
  );
}

export default App;
