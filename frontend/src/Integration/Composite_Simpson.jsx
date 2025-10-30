import { useEffect, useState } from "react";
import Plot from "react-plotly.js";

function SimpsonCompositeGraph() {
  const [fx, setFx] = useState("x**7 + 2*x**3 - 1");
  const [a, setA] = useState(-1);
  const [b, setB] = useState(2);
  const [n, setN] = useState(4);
  const [result, setResult] = useState(null);
  const [graphData, setGraphData] = useState({ x: [], y: [] });
  const [problem, setProblem] = useState([]);
  const [saveState, setState] = useState("");

  useEffect(() => {
    fetch("http://localhost:8081/api/comsin")
      .then((res) => res.json())
      .then((data) => {
        setProblem(data);
        if (data.length > 0) {
          const problem = data[0];
          setFx(problem.fx);
          setN(problem.n);
          setA(problem.a);
          setB(problem.b);
        }
      })
      .catch((err) => console.error("Error fetching problems:", err));
  }, []);

  const f = (x) => {
    try {
      return eval(fx);
    } catch (e) {
      return NaN;
    }
  };

  const simpsonComposite = (a, b, n) => {
    const h = (b - a) / n;
    let sum = f(a) + f(b);
    for (let i = 1; i < n; i++) {
      const xi = a + i * h;
      sum += (i % 2 === 0 ? 2 : 4) * f(xi);
    }
    return (h / 3) * sum;
  };

  const calculate = () => {
    const A = parseFloat(a);
    const B = parseFloat(b);
    const N = parseInt(n);

    if (isNaN(A) || isNaN(B) || isNaN(N) || N <= 0 || N % 2 !== 0) {
      alert("⚠️ n must be an even number.");
      return;
    }

    const approx = simpsonComposite(A, B, N);
    const xPoints = [];
    const yPoints = [];
    const step = (B - A) / 200;
    for (let x = A - 1; x <= B + 1; x += step) {
      xPoints.push(x);
      yPoints.push(f(x));
    }

    setGraphData({ x: xPoints, y: yPoints });
    setResult({ approx });
  };

  const saveProblem = () => {
    fetch("http://localhost:8081/api/comsin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fx: fx,
        n: parseFloat(n),
        a: parseFloat(a),
        b: parseFloat(b),
        result: result ? result.approx : null,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setState(data.message);
      })
      .catch((err) => {
        setState(" Failed to save problem.");
        console.error(err);
      });
  };

  return (
    <div>
      <h1>Simpson’s Composite Rule</h1>

      <div style={{ marginBottom: "10px" }}>
        <label>f(x): </label>
        <input
          value={fx}
          onChange={(e) => setFx(e.target.value)}
          style={{ width: "220px", margin: "5px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>a: </label>
        <input
          type="number"
          value={a}
          onChange={(e) => setA(e.target.value)}
          style={{ width: "80px", margin: "5px" }}
        />

        <label>b: </label>
        <input
          type="number"
          value={b}
          onChange={(e) => setB(e.target.value)}
          style={{ width: "80px", margin: "5px" }}
        />

        <label>n: </label>
        <input
          type="number"
          value={n}
          onChange={(e) => setN(e.target.value)}
          style={{ width: "80px", margin: "5px" }}
        />
      </div>

      <button onClick={calculate} style={{marginRight: "10px"}}>Calculate</button>
      <button className="save" onClick={saveProblem}>Save Problem</button>

      
      {result && (
                <>
                  <div style={{ marginTop: "25px" }}>
                    <table
                      style={{
                        margin: "0 auto",
                        borderCollapse: "collapse",
                        width: "60%",
                      }}
                    >
                      <thead>
                        <tr>
                          <th style={{marginTop: "20px"}}>Approximation</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{marginTop: "20px"}}>{result.approx.toFixed(6)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
        
                  <div style={{ marginTop: "30px" }}>
                    <Plot
                      data={[
                        {
                          x: graphData.x,
                          y: graphData.y,
                          type: "scatter",
                          mode: "lines",
                          name: "f(x)",
                        },
                        {
                          x: graphData.x.filter((x) => x >= parseFloat(a) && x <= parseFloat(b)),
                          y: graphData.y.filter((_, i) => {
                            const x = graphData.x[i];
                            return x >= parseFloat(a) && x <= parseFloat(b);
                          }),
                          fill: "tozeroy",
                          type: "scatter",
                          mode: "none",
                          name: "Area under curve",
                          fillcolor: "rgba(0,123,255,0.2)",
                        },
                      ]}
                      layout={{
                        title: "Graph of f(x) and Integrated Area",
                        xaxis: { title: "x" },
                        yaxis: { title: "f(x)" },
                        width: 800,
                        height: 500,
                      }}
                    />
                  </div>
                </>
              )}

      <div className="problems-container" style={{ marginTop: "30px" }}>
        <h2>Saved Simpson’s Composite Problems</h2>
        {Array.isArray(problem) && problem.length > 0 ? (
          problem.map((p) => (
            <div
              key={p.id}
              className="problem-item"
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "10px",
                margin: "10px auto",
                width: "60%",
              }}
            >
              <p><strong>Function:</strong> {p.fx}</p>
              <p><strong>a:</strong> {p.a}</p>
              <p><strong>b:</strong> {p.b}</p>
              <p><strong>n:</strong> {p.n}</p>
              <p><strong>Result:</strong> {p.result}</p>
            </div>
          ))
        ) : (
          <p>No problems found.</p>
        )}
      </div>
    </div>
  );
}

export default SimpsonCompositeGraph;
