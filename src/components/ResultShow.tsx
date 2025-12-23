import "./ResultShow.css";

// 컴포넌트의 props에 대한 타입 정의
interface ResultShowProps {
  resultRecord: Array<[string, number]>;
}

function ResultShow({ resultRecord }: ResultShowProps) {
  const sortedRecords = [...resultRecord].sort((a, b) => a[1] - b[1]);

  return (
    <div className="result-show-container">
      <h3 className="result-title">
        🏆 기록 랭킹 {resultRecord.length > 0 && `(${resultRecord.length}명)`}
      </h3>
      {resultRecord.length === 0 ? (
        <div className="empty-result">
          <p>아직 기록이 없습니다.</p>
          <p className="empty-hint">게임을 완료하면 기록이 표시됩니다.</p>
        </div>
      ) : (
        <ul className="result_log_wrap">
          {sortedRecords.map((rec, index) => (
            <li className={`result_log ${index < 3 ? `rank-${index + 1}` : ''}`} key={index}>
              <div className="rank-badge">
                {index === 0 && "🥇"}
                {index === 1 && "🥈"}
                {index === 2 && "🥉"}
                {index >= 3 && `#${index + 1}`}
              </div>
              <div className="result-info">
                <p className="result-name">{rec[0]}</p>
                <p className="result-try-num">{rec[1]}회 시도</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ResultShow;
