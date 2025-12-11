'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { FiUser, FiLock, FiLogIn } from 'react-icons/fi';

export default function LoginPage() {
  const router = useRouter();
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (!usuario.trim() || !senha.trim()) {
      setError('Por favor, preencha o usuário e a senha.');
      setLoading(false);
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const USUARIO_CORRETO = 'admin';
    const SENHA_CORRETA = '12345';

    if (usuario === USUARIO_CORRETO && senha === SENHA_CORRETA) {
      setSuccess('Credenciais autenticadas!');
      setTimeout(() => router.push('/dashboard'), 1500);
    } else {
      setError('Usuário ou senha incorretos.');
    }

    setLoading(false);
  };

  const inputStyle = { backgroundColor: '#343242' };
  const buttonStyle = { backgroundColor: '#6b4ed9', color: 'white' };

  const LoadingSpinner = (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  return (
    <div className="flex min-h-screen items-center justify-center" style={{ backgroundColor: '#1A1820' }}>
      <form onSubmit={handleSubmit} className="p-8 rounded-xl shadow-2xl w-full max-w-sm" style={{ backgroundColor: '#272635' }}>
        <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: '#E0E0FF' }}>Login Adm</h2>

        {error && (<div className="bg-red-900 bg-opacity-30 text-red-300 p-3 rounded-lg mb-4 text-sm border border-red-800">{error}</div>)}
        {success && (<div className="bg-green-900 bg-opacity-30 text-green-300 p-3 rounded-lg mb-4 text-sm border border-green-800">{success}</div>)}

        <div className="relative mb-4">
          <FiUser className="absolute top-1/2 transform -translate-y-1/2 left-3 text-gray-400" />
          <input
            type="text" placeholder="Usuário" value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            className="w-full p-3 pl-10 rounded-lg text-white placeholder-gray-400 border border-transparent focus:border-[#6b4ed9] focus:outline-none transition duration-200"
            style={inputStyle} disabled={loading}
          />
        </div>

        <div className="relative mb-8">
          <FiLock className="absolute top-1/2 transform -translate-y-1/2 left-3 text-gray-400" />
          <input
            type="password" placeholder="Senha" value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full p-3 pl-10 rounded-lg text-white placeholder-gray-400 border border-transparent focus:border-[#6b4ed9] focus:outline-none transition duration-200"
            style={inputStyle} disabled={loading}
          />
        </div>

        <button
          type="submit" disabled={loading}
          className={`w-full py-3 rounded-lg text-lg font-semibold flex items-center justify-center transition duration-200 ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'}`}
          style={buttonStyle}
        >
          {loading ? (
            LoadingSpinner
          ) : (
            <>
              <FiLogIn className="mr-2" />
              Entrar
            </>
          )}
        </button>
      </form>
    </div>
  );
}