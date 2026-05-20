import React from "react";
export default function App() {
  const preguntas = [
    { id: 1, texto: "¿Cuándo usted mira hacia arriba se siente más mareado(a) o aumenta su problema?", categoria: "FI" },
    { id: 2, texto: "¿Debido a su problema o mareo se siente como fracasado(a)?", categoria: "E" },
    { id: 3, texto: "¿Debido a su mareo o problema evita hacer viajes de placer o alguna diligencia?", categoria: "F" },
    { id: 4, texto: "¿Cuando camina por los pasillos de un supermercado siente que aumenta su problema o mareo?", categoria: "FI" },
    { id: 5, texto: "¿A causa de su problema o mareo le cuesta acostarse o levantarse de la cama?", categoria: "F" },
    { id: 6, texto: "¿Debido a su problema o mareo trata de participar lo menos posible en actividades sociales?", categoria: "F" },
    { id: 7, texto: "¿A causa de su problema o mareo le cuesta leer?", categoria: "F" },
    { id: 8, texto: "¿Al realizar actividades exigentes aumenta su problema o mareo?", categoria: "FI" },
    { id: 9, texto: "¿Debido a su problema o mareo tiene miedo de salir solo(a) de su casa?", categoria: "E" },
    { id: 10, texto: "¿A causa de su problema o mareo se siente incómodo(a) frente a otras personas?", categoria: "E" },
    { id: 11, texto: "¿Al hacer movimientos rápidos de cabeza aumenta su problema o mareo?", categoria: "FI" },
    { id: 12, texto: "¿Debido a su problema o mareo evita las alturas?", categoria: "F" },
    { id: 13, texto: "¿Al darse vuelta en la cama siente que aumenta su problema o mareo?", categoria: "FI" },
    { id: 14, texto: "¿Debido a su problema o mareo le cuesta hacer trabajos pesados de la casa?", categoria: "F" },
    { id: 15, texto: "¿Debido a su problema o mareo se avergüenza pensando que crean que está borracho(a)?", categoria: "E" },
    { id: 16, texto: "¿A consecuencia de su problema o mareo le cuesta caminar solo(a)?", categoria: "F" },
    { id: 17, texto: "¿Al bajar de la vereda a la calle aumenta su problema o mareo?", categoria: "FI" },
    { id: 18, texto: "¿Debido a su problema o mareo le cuesta concentrarse?", categoria: "E" },
    { id: 19, texto: "¿Debido a su problema o mareo le cuesta caminar en la noche dentro de su casa?", categoria: "F" },
    { id: 20, texto: "¿A consecuencia de su problema o mareo tiene miedo de quedarse solo(a) en casa?", categoria: "E" },
    { id: 21, texto: "¿Debido a su problema o mareo se siente incapaz o inútil?", categoria: "E" },
    { id: 22, texto: "¿A consecuencia de su problema o mareo ha tenido dificultades con familiares o amigos?", categoria: "E" },
    { id: 23, texto: "¿Debido a su problema o mareo se encuentra deprimido(a) o triste?", categoria: "E" },
    { id: 24, texto: "¿El mareo ha interferido con su trabajo o responsabilidades familiares?", categoria: "F" },
    { id: 25, texto: "¿Al agacharse o inclinarse hacia delante aumenta su problema o mareo?", categoria: "FI" },
  ];

  const [respuestas, setRespuestas] = React.useState({});
  const [resultado, setResultado] = React.useState(null);
  const [datos, setDatos] = React.useState({
    codigo: "",
    edad: "",
    sexo: "",
  });

  const valores = {
    Siempre: 4,
    "A veces": 2,
    Nunca: 0,
  };

  const interpretar = (puntaje) => {
    if (puntaje <= 30) return "Discapacidad leve";
    if (puntaje <= 60) return "Discapacidad moderada";
    return "Discapacidad severa";
  };

  const calcular = async () => {
    let emocional = 0;
    let funcional = 0;
    let fisico = 0;

    preguntas.forEach((p) => {
      const valor = respuestas[p.id] || 0;

      if (p.categoria === "E") emocional += valor;
      if (p.categoria === "F") funcional += valor;
      if (p.categoria === "FI") fisico += valor;
    });

    const total = emocional + funcional + fisico;

    const resultados = {
      emocional,
      funcional,
      fisico,
      total,
      interpretacion: interpretar(total),
    };

    setResultado(resultados);

    // ENVÍO A GOOGLE SHEETS
    try {
      await fetch("TU_URL_DE_GOOGLE_SCRIPT", {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...datos,
          respuestas,
          ...resultados,
          fecha: new Date().toLocaleString(),
        }),
      });
    } catch (error) {
      console.log(error);
    }
  };

  const descargarPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        <div className="flex flex-col items-center mb-8">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/0f/Logo_UBB.png"
            alt="UBB"
            className="w-32 mb-4"
          />

          <h1 className="text-4xl font-bold text-center text-slate-800">
            Evaluación Vestibular DHI
          </h1>

          <p className="text-slate-500 mt-2 text-center">
            Dizziness Handicap Inventory – Versión chilena homologada
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <input
            type="text"
            placeholder="Código participante"
            className="border rounded-2xl p-3"
            value={datos.codigo}
            onChange={(e) =>
              setDatos({ ...datos, codigo: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Edad"
            className="border rounded-2xl p-3"
            value={datos.edad}
            onChange={(e) =>
              setDatos({ ...datos, edad: e.target.value })
            }
          />

          <select
            className="border rounded-2xl p-3"
            value={datos.sexo}
            onChange={(e) =>
              setDatos({ ...datos, sexo: e.target.value })
            }
          >
            <option value="">Sexo</option>
            <option>Femenino</option>
            <option>Masculino</option>
            <option>Otro</option>
          </select>
        </div>

        <div className="space-y-6">
          {preguntas.map((pregunta) => (
            <div
              key={pregunta.id}
              className="border rounded-2xl p-5 bg-slate-50"
            >
              <p className="font-medium text-slate-800 mb-4">
                {pregunta.id}. {pregunta.texto}
              </p>

              <div className="flex flex-wrap gap-3">
                {Object.entries(valores).map(([texto, valor]) => (
                  <button
                    key={texto}
                    onClick={() =>
                      setRespuestas({
                        ...respuestas,
                        [pregunta.id]: valor,
                      })
                    }
                    className={`px-5 py-2 rounded-2xl border transition ${
                      respuestas[pregunta.id] === valor
                        ? "bg-blue-600 text-white"
                        : "bg-white"
                    }`}
                  >
                    {texto}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 justify-center mt-10">
          <button
            onClick={calcular}
            className="bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg shadow-lg"
          >
            Calcular resultados
          </button>

          {resultado && (
            <button
              onClick={descargarPDF}
              className="bg-slate-700 text-white px-8 py-4 rounded-2xl text-lg shadow-lg"
            >
              Descargar PDF
            </button>
          )}
        </div>

        {resultado && (
          <div className="mt-10 bg-slate-100 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-slate-800">
              Resultados
            </h2>

            <div className="grid md:grid-cols-2 gap-4 text-lg">
              <div className="bg-white rounded-2xl p-5 shadow">
                <p className="font-semibold">Subescala emocional</p>
                <p>{resultado.emocional} / 36</p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow">
                <p className="font-semibold">Subescala funcional</p>
                <p>{resultado.funcional} / 36</p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow">
                <p className="font-semibold">Subescala física</p>
                <p>{resultado.fisico} / 28</p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow">
                <p className="font-semibold">Puntaje total</p>
                <p>{resultado.total} / 100</p>
              </div>
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <p className="text-xl font-bold text-blue-800">
                {resultado.interpretacion}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}




