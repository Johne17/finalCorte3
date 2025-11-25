import { useState } from "react";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [documentNumber, setDocumentNumber] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}api/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, documentNumber }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(
          `Error al hacer proceso de registro de nuevo usuario, error: ${data.message}`
        );
        return;
      }
      setMessage(
        `Usuario registrado correctamente, el token generado es ${data.token}`
      );

      setUsername("");
      setEmail("");
      setPassword("");
      setDocumentNumber("");
    } catch (err) {
      setMessage(
        `Error al hacer proceso de registro de nuevo usuario, error: ${err.message}`
      );
    }
  };

  return (
    <div className="flex flex-col items-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Registro
        </h1>

        {message && (
          <p
            className={`p-3 mb-4 rounded-lg text-sm font-medium ${
              message.includes("Error")
                ? "bg-red-100 text-black-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Campo Username */}
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Documento"
            value={documentNumber}
            onChange={(e) => setDocumentNumber(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white p-3 rounded-md font-semibold hover:bg-green-700 transition duration-150"
          >
            Registrarse
          </button>
        </form>
      </div>
    </div>
  );
};
