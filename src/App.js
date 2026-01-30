import { useState } from "react";

function roll(percent) {
  return Math.random() * 100 < percent;
}

export default function App() {
  const [state, setState] = useState({
    phase: "ALLOCATE", // ALLOCATE | PLAY | END
    stats: { luck: 0, body: 0, brain: 0 },
    room: 0,
    name: "",
    ending: "",
  });

  const [nameInput, setNameInput] = useState("");

  const total = state.stats.luck + state.stats.body + state.stats.brain;

  /* ---------------- 엔딩 ---------------- */
  if (state.phase === "END") {
    return (
      <div style={styles.screen}>
        <div style={styles.container}>
          <h1>{state.ending}</h1>
          <p>당신의 이름은</p>
          <p style={{ fontSize: 22, marginTop: 12 }}>{state.name}</p>
        </div>
      </div>
    );
  }

  /* ---------------- 포인트 분배 ---------------- */
  if (state.phase === "ALLOCATE") {
    return (
      <div style={styles.screen}>
        <div style={styles.container}>
          <h2>포인트 분배</h2>

          {["luck", "body", "brain"].map((k) => (
            <div key={k} style={styles.sliderBlock}>
              <label>{k.toUpperCase()}</label>
              <input
                type="range"
                min={0}
                max={5}
                value={state.stats[k]}
                onChange={(e) =>
                  setState({
                    ...state,
                    stats: {
                      ...state.stats,
                      [k]: Number(e.target.value),
                    },
                  })
                }
              />
              <span>{state.stats[k]}</span>
            </div>
          ))}

          <p>남은 포인트: {10 - total}</p>

          <button
            style={{
              ...styles.primaryBtn,
              opacity: total === 10 ? 1 : 0.4,
            }}
            disabled={total !== 10}
            onClick={() => setState({ ...state, phase: "PLAY" })}>
            분배 확정
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- 방 텍스트 ---------------- */
  const roomTexts = {
    0: ["하얀 방이다.", "테이블 위에 종이가 놓여 있다.", "종이는 비어 있다.", "이름을 적어야 한다."],
    1: ["하얀 방.", "테이블 위에 열쇠 3개가 있다.", "문은 잠겨 있다."],
    2: ["검은 방.", "괴수가 당신을 바라보고 있다.", "괴수는 열쇠를 쥐고 있다."],
    3: ["어두운 방.", "테이블과 두 개의 의자.", "맞은편에 누군가 앉아 있다."],
  };

  /* ---------------- 방 액션 ---------------- */
  const renderAction = () => {
    switch (state.room) {
      case 0:
        return (
          <>
            <input style={styles.nameInput} placeholder="당신의 이름을 입력하십시오" value={nameInput} maxLength={12} autoComplete="off" autoCorrect="off" onChange={(e) => setNameInput(e.target.value)} />

            <button
              style={{
                ...styles.primaryBtn,
                marginTop: 12,
                opacity: nameInput ? 1 : 0.4,
              }}
              disabled={!nameInput}
              onClick={() => {
                if (!window.confirm("이 이름을 잊지 않겠습니까?")) return;

                setState({
                  ...state,
                  name: nameInput,
                  room: 1,
                });
              }}>
              이름을 적고 문으로 들어간다
            </button>
          </>
        );

      case 1:
        return (
          <button
            style={styles.primaryBtn}
            onClick={() => {
              if (state.stats.luck === 5 && roll(50)) {
                setState({
                  ...state,
                  phase: "END",
                  ending: "귀환 성공",
                });
              } else {
                setState({ ...state, room: 2 });
              }
            }}>
            열쇠를 선택한다
          </button>
        );

      case 2:
        return (
          <button
            style={styles.primaryBtn}
            onClick={() => {
              const { body, luck } = state.stats;
              if (body === 5 && luck >= 3) {
                setState({
                  ...state,
                  phase: "END",
                  ending: "괴수를 처치하고 귀환",
                });
              } else if (body >= 2) {
                setState({ ...state, room: 3 });
              } else {
                setState({
                  ...state,
                  phase: "END",
                  ending: "받아들였습니다",
                });
              }
            }}>
            맞선다
          </button>
        );

      case 3:
        return (
          <button
            style={styles.primaryBtn}
            onClick={() => {
              const { brain, luck } = state.stats;
              if (brain >= 3 && luck >= 3) {
                roll(80)
                  ? setState({
                      ...state,
                      phase: "END",
                      ending: "협상 성공, 귀환",
                    })
                  : setState({
                      ...state,
                      phase: "END",
                      ending: "4번방으로 연결됨",
                    });
              } else {
                setState({
                  ...state,
                  phase: "END",
                  ending: "협상 실패",
                });
              }
            }}>
            협상한다
          </button>
        );

      default:
        return null;
    }
  };

  return (
    <div style={styles.screen}>
      <div style={styles.container}>
        {roomTexts[state.room].map((t, i) => (
          <p key={i} style={styles.text}>
            {t}
          </p>
        ))}
      </div>

      <div style={styles.bottom}>{renderAction()}</div>
    </div>
  );
}

/* ---------------- 스타일 ---------------- */
const styles = {
  screen: {
    background: "#000",
    color: "#eee",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    fontFamily: "monospace",
  },

  container: {
    flex: 1,
    maxWidth: 420,
    margin: "0 auto",
    padding: "32px 20px",
    textAlign: "center",
  },

  text: {
    marginBottom: 16,
    fontSize: 16,
    lineHeight: 1.6,
  },

  sliderBlock: {
    marginBottom: 24,
  },

  bottom: {
    padding: 20,
    maxWidth: 420,
    margin: "0 auto",
    width: "100%",
  },

  primaryBtn: {
    width: "100%",
    padding: "16px",
    fontSize: 16,
    background: "#111",
    color: "#fff",
    border: "1px solid #444",
    borderRadius: 8,
  },

  nameInput: {
    width: "100%",
    padding: "14px",
    fontSize: 16,
    background: "#000",
    color: "#fff",
    border: "1px solid #444",
    borderRadius: 8,
    textAlign: "center",
  },
};
