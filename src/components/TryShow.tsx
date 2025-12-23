import "./TryShow.css";

// 컴포넌트의 props에 대한 타입 정의
interface TryShowProps {
  tryCount: number;
  inputHistory: Array<[number, string]>;
}

function TryShow({ tryCount, inputHistory }: TryShowProps) {
  return (
    <div className="try-show-container">
      <div className="try-count-section">
        <span className="try-count-label">시도 횟수</span>
        <span className="try-count-number">{tryCount}</span>
        <span className="try-count-unit">회</span>
      </div>
      {inputHistory.length > 0 && (
        <div className="try-history-section">
          <h3 className="history-title">시도 기록</h3>
          <ul className="try_log_wrap">
            {inputHistory.map((his, index) => (
              <li className={`try_log ${his[1].toLowerCase()}`} key={index}>
                <span className="try-index">{index + 1}</span>
                <span className="try-num">{his[0]}</span>
                <span className={`try-result ${his[1].toLowerCase()}`}>
                  {his[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default TryShow;
