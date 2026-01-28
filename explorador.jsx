import React, { useState, useEffect, useRef } from 'react';
import { Globe, Server, ArrowRight, ArrowLeft, Shield, Search, FileText, CheckCircle, Activity, Wifi, Zap, Laptop, Radio, Hash, Share2, MousePointer2, ChevronDown, ChevronUp, Eye, Pause, Play, Lock, Unlock, Key, Tag, Router, Layers, Network } from 'lucide-react';

const NetworkExplorer = () => {
  const [activeProtocol, setActiveProtocol] = useState('DNS');
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Reinicia o passo quando muda o protocolo
  useEffect(() => {
    setStep(0);
    setIsPlaying(false);
    setIsDropdownOpen(false); // Fecha o dropdown ao selecionar
  }, [activeProtocol]);

  // Fecha dropdown ao clicar fora
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  // Avanço automático se estiver tocando
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        handleNextStep();
      }, 4500); // Tempo mantido em 4.5s
    }
    return () => clearInterval(interval);
  }, [isPlaying, step, activeProtocol]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  }

  const protocols = {
    DNS: {
      title: "DNS (Domain Name System)",
      icon: <Search className="w-5 h-5" />,
      color: "bg-yellow-500",
      textColor: "text-yellow-600",
      description: "O 'livro de endereços' da internet. Traduz nomes humanos (google.com) para endereços de máquina (IP).",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-lg items-end">
            <div className="flex flex-col items-center">
              <span className={`transition-all duration-[2000ms] ${step >= 0 ? 'opacity-100' : 'opacity-50'}`}>
                <Globe className="w-16 h-16 text-blue-500" />
              </span>
              <span className="font-bold mt-2">Usuário</span>
              <span className="text-xs text-gray-500">Navegador</span>
            </div>

            <div className="flex flex-col items-center">
              <span className={`transition-all duration-[2000ms] ${step >= 1 ? 'scale-110' : 'scale-100'}`}>
                <Server className="w-16 h-16 text-yellow-600" />
              </span>
              <span className="font-bold mt-2">Servidor DNS</span>
              <span className="text-xs text-gray-500">Lista Telefônica</span>
            </div>
          </div>

          <div className="absolute top-1/3 w-full max-w-lg flex justify-center">
             <div className={`absolute top-0 flex items-center transition-all duration-[2000ms] ${step === 1 ? 'w-full opacity-100' : 'w-0 opacity-0'} justify-start overflow-hidden`}>
                <div className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded border border-blue-300 whitespace-nowrap ml-12">
                  "Onde fica google.com?"
                </div>
                <ArrowRight className="ml-2 text-blue-500" />
             </div>

             <div className={`absolute top-12 flex items-center flex-row-reverse transition-all duration-[2000ms] ${step === 2 ? 'w-full opacity-100' : 'w-0 opacity-0'} justify-start overflow-hidden`}>
                <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded border border-green-300 whitespace-nowrap mr-12">
                  "Fica no IP 142.250.1.1"
                </div>
                <ArrowLeft className="mr-2 text-green-500" />
             </div>
          </div>
          
          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2">
            {step === 0 && "O usuário digita um site no navegador."}
            {step === 1 && "O computador pergunta ao servidor DNS qual é o IP do site."}
            {step === 2 && "O servidor DNS responde com o endereço IP correto."}
            {step === 3 && "Agora o computador sabe onde conectar!"}
          </div>
        </div>
      )
    },
    ICMP: {
      title: "ICMP (Protocolo de Controle)",
      icon: <Activity className="w-5 h-5" />,
      color: "bg-indigo-500",
      textColor: "text-indigo-600",
      description: "O mensageiro de diagnósticos. Famoso pelo comando 'PING', ele testa se um computador está acessível e mede a latência.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-lg items-end px-4">
             {/* Source Terminal */}
             <div className="flex flex-col items-center relative z-10">
               <div className="bg-gray-800 text-green-400 p-2 rounded-lg text-[10px] font-mono w-32 h-24 shadow-xl overflow-hidden border border-gray-600">
                 <div className="border-b border-gray-700 pb-1 mb-1 opacity-50 flex justify-between">
                    <span>Terminal</span>
                    <span className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div><div className="w-2 h-2 rounded-full bg-yellow-500"></div></span>
                 </div>
                 {step >= 0 && <div>&gt; ping 10.0.0.1</div>}
                 {step >= 1 && <div className="text-gray-400 italic">...enviando...</div>}
                 {step >= 3 && <div>Reply: bytes=32 time=5ms TTL=64</div>}
               </div>
               <span className="font-bold mt-2">Você (Admin)</span>
            </div>

             {/* Destination Server */}
             <div className="flex flex-col items-center relative z-10">
              <Server className={`w-16 h-16 ${step === 2 || step === 3 ? 'text-indigo-500 animate-pulse' : 'text-slate-600'}`} />
              <span className="font-bold mt-2">Servidor</span>
              <span className="text-xs text-gray-500">10.0.0.1</span>
            </div>
          </div>

          <div className="absolute top-[100px] w-full max-w-lg flex flex-col justify-center space-y-3">
             {/* 1. Echo Request */}
             <div className={`absolute top-0 w-full flex items-center justify-center transition-all duration-[2000ms] ${step === 1 ? 'opacity-100 translate-x-12' : 'opacity-0 translate-x-0'}`}>
                <div className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full border border-indigo-300 flex items-center gap-1 shadow-sm">
                  Echo Request (Ping?) <ArrowRight className="w-3 h-3" />
                </div>
             </div>

             {/* 2. Echo Reply */}
             <div className={`absolute top-12 w-full flex items-center justify-center transition-all duration-[2000ms] ${step === 2 || step === 3 ? 'opacity-100 -translate-x-12' : 'opacity-0 translate-x-0'}`}>
                <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full border border-green-300 flex items-center gap-1 shadow-sm">
                  <ArrowLeft className="w-3 h-3" /> Echo Reply (Pong!)
                </div>
             </div>
          </div>
          
          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2 mt-8">
            {step === 0 && "Você digita 'ping' no terminal para testar a conexão."}
            {step === 1 && "ECHO REQUEST: Uma mensagem é enviada perguntando 'Você está aí?'"}
            {step === 2 && "ECHO REPLY: O servidor recebe e responde imediatamente."}
            {step === 3 && "Sucesso! O terminal mostra que a resposta chegou em 5ms."}
          </div>
        </div>
      )
    },
    BGP: {
      title: "BGP (Border Gateway Protocol)",
      icon: <Globe className="w-5 h-5" />,
      color: "bg-rose-600",
      textColor: "text-rose-700",
      description: "O protocolo da Internet. Conecta diferentes provedores (Sistemas Autônomos) para trocar rotas globais.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-2xl items-end px-8 mt-4">
             {/* AS 1 */}
             <div className="flex flex-col items-center relative z-10 w-1/3">
               <div className="border-2 border-rose-200 bg-rose-50 rounded-xl p-4 flex flex-col items-center w-full h-32 justify-center relative">
                  <span className="absolute -top-3 bg-white px-2 text-xs font-bold text-rose-600 border border-rose-200 rounded">AS 100 (ISP A)</span>
                  <Server className="w-10 h-10 text-rose-700 mb-2" />
                  <div className="text-[10px] text-gray-500">Rede: 10.0.0.0/8</div>
                  {step >= 2 && <div className="text-[9px] font-bold text-green-600 mt-1 animate-pulse">Rota p/ 20.0... via AS 200</div>}
               </div>
            </div>

             {/* Connection Line */}
             <div className="flex-grow h-32 flex items-center justify-center relative -mx-4">
                <div className="w-full h-1 bg-gray-300 relative">
                   {step === 1 && (
                     <>
                       <div className="absolute top-[-10px] left-0 w-full flex justify-center animate-[slideRight_2s_ease-in-out_infinite]">
                          <span className="text-[8px] bg-white border border-gray-300 px-1 rounded">Tenho 10.0... &rarr;</span>
                       </div>
                       <div className="absolute bottom-[-10px] left-0 w-full flex justify-center animate-[slideLeft_2s_ease-in-out_infinite]">
                          <span className="text-[8px] bg-white border border-gray-300 px-1 rounded">&larr; Tenho 20.0...</span>
                       </div>
                     </>
                   )}
                   {step === 3 && (
                      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full animate-[moveRight_2s_linear_infinite]"></div>
                   )}
                </div>
             </div>

             {/* AS 2 */}
             <div className="flex flex-col items-center relative z-10 w-1/3">
               <div className="border-2 border-blue-200 bg-blue-50 rounded-xl p-4 flex flex-col items-center w-full h-32 justify-center relative">
                  <span className="absolute -top-3 bg-white px-2 text-xs font-bold text-blue-600 border border-blue-200 rounded">AS 200 (ISP B)</span>
                  <Server className="w-10 h-10 text-blue-700 mb-2" />
                  <div className="text-[10px] text-gray-500">Rede: 20.0.0.0/8</div>
                  {step >= 2 && <div className="text-[9px] font-bold text-green-600 mt-1 animate-pulse">Rota p/ 10.0... via AS 100</div>}
               </div>
            </div>
          </div>

          <style>{`
            @keyframes slideRight { 0% { transform: translateX(-20px); opacity:0; } 50% { opacity:1; } 100% { transform: translateX(20px); opacity:0; } }
            @keyframes slideLeft { 0% { transform: translateX(20px); opacity:0; } 50% { opacity:1; } 100% { transform: translateX(-20px); opacity:0; } }
            @keyframes moveRight { 0% { left: 0%; } 100% { left: 100%; } }
          `}</style>
          
          <div className="h-16 text-center font-medium text-gray-700 w-full px-4 mb-2 mt-4 bg-white/80 rounded-lg mx-4 flex items-center justify-center">
            {step === 0 && "BGP conecta Sistemas Autônomos (AS) diferentes, como provedores de internet."}
            {step === 1 && "Anúncio de Rotas: Cada AS conta para o vizinho quais redes ele conhece ('Eu sei chegar no 10.0...')."}
            {step === 2 && "Tabela de Roteamento: Os roteadores aprendem os caminhos e atualizam suas tabelas."}
            {step === 3 && "Tráfego Global: Agora, um usuário no ISP A pode acessar um site hospedado no ISP B."}
          </div>
        </div>
      )
    },
    SSH: {
      title: "SSH (Secure Shell)",
      icon: <Lock className="w-5 h-5" />,
      color: "bg-slate-700",
      textColor: "text-slate-800",
      description: "O túnel seguro. Permite acessar servidores remotamente criptografando todos os dados para evitar espiões.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-lg items-end px-4">
             {/* Client */}
             <div className="flex flex-col items-center relative z-10">
               <Laptop className="w-16 h-16 text-slate-700" />
               <span className="font-bold mt-2">Seu PC</span>
            </div>

             {/* Server */}
             <div className="flex flex-col items-center relative z-10">
              <Server className="w-16 h-16 text-slate-700" />
              <span className="font-bold mt-2">Servidor Linux</span>
            </div>
          </div>

          <div className="absolute top-[100px] w-full max-w-lg flex flex-col justify-center space-y-3 items-center">
             {/* Step 1: Handshake */}
             <div className={`absolute top-0 w-full flex items-center justify-center transition-all duration-[2000ms] ${step === 1 ? 'opacity-100' : 'opacity-0'}`}>
                <div className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded border border-yellow-300 flex items-center gap-2 shadow-sm">
                  <Key className="w-3 h-3" /> Troca de Chaves (Key Exchange)
                </div>
             </div>

             {/* Step 2: Auth */}
             <div className={`absolute top-8 w-full flex items-center justify-center transition-all duration-[2000ms] ${step === 2 ? 'opacity-100' : 'opacity-0'}`}>
                <div className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded border border-blue-300 flex items-center gap-2 shadow-sm">
                  <Shield className="w-3 h-3" /> Autenticação Segura
                </div>
             </div>

             {/* Step 3: Encrypted Tunnel */}
             <div className={`absolute top-0 h-24 w-3/4 bg-slate-200/50 rounded-lg border-2 border-slate-400 border-dashed flex items-center justify-center overflow-hidden transition-all duration-[2000ms] ${step === 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                <div className="absolute inset-0 bg-slate-100 opacity-50"></div>
                <div className="z-10 flex items-center gap-2 animate-pulse">
                   <Lock className="w-4 h-4 text-green-600" />
                   <span className="font-mono text-xs text-slate-500">##@!89s*&%0saf</span>
                   <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
             </div>
          </div>
          
          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2 mt-8">
            {step === 0 && "Iniciando conexão SSH..."}
            {step === 1 && "Handshake: Cliente e Servidor trocam chaves para criar um canal seguro."}
            {step === 2 && "Autenticação: Sua senha viaja protegida dentro do canal."}
            {step === 3 && "Túnel Estabelecido! Todo comando agora vira 'lixo' criptografado para quem olhar de fora."}
          </div>
        </div>
      )
    },
    TCP: {
      title: "TCP (Transmission Control Protocol)",
      icon: <CheckCircle className="w-5 h-5" />,
      color: "bg-purple-500",
      textColor: "text-purple-600",
      description: "Garante que os dados cheguem completos e na ordem certa. Famoso pelo 'Handshake' (Aperto de mão) de 3 vias.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-lg">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center border-2 border-blue-500">Client</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center border-2 border-purple-500">Server</div>
            </div>
          </div>

          <div className="absolute top-[100px] w-full max-w-md space-y-6">
            <div className={`flex items-center transition-all duration-[2000ms] ${step >= 1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="h-0.5 bg-blue-400 flex-grow relative">
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs px-2 py-0.5 rounded">SYN (Oi?)</span>
                <ArrowRight className="absolute -right-2 -top-3 text-blue-500" />
              </div>
            </div>

            <div className={`flex items-center transition-all duration-[2000ms] ${step >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="h-0.5 bg-purple-400 flex-grow relative">
                 <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-purple-500 text-white text-xs px-2 py-0.5 rounded">SYN-ACK (Oi! Ouvi.)</span>
                <ArrowLeft className="absolute -left-2 -top-3 text-purple-500" />
              </div>
            </div>

             <div className={`flex items-center transition-all duration-[2000ms] ${step >= 3 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="h-0.5 bg-green-400 flex-grow relative">
                 <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-0.5 rounded">ACK (Beleza, conectado!)</span>
                <ArrowRight className="absolute -right-2 -top-3 text-green-500" />
              </div>
            </div>
          </div>

          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2">
            {step === 0 && "Iniciando conexão confiável..."}
            {step === 1 && "Passo 1 (SYN): Cliente pede para iniciar conexão."}
            {step === 2 && "Passo 2 (SYN-ACK): Servidor aceita e confirma."}
            {step === 3 && "Passo 3 (ACK): Cliente confirma o recebimento. Conexão estabelecida!"}
          </div>
        </div>
      )
    },
    UDP: {
      title: "UDP (User Datagram Protocol)",
      icon: <Zap className="w-5 h-5" />,
      color: "bg-orange-500",
      textColor: "text-orange-600",
      description: "O protocolo 'rápido e furioso'. Envia dados sem esperar confirmação. Perfeito para streaming de vídeo e jogos online.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-lg">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center border-2 border-orange-500 relative">
                Server
                <Activity className="absolute -top-2 -right-2 text-orange-600 w-5 h-5 animate-pulse" />
              </div>
              <span className="text-xs text-gray-500 mt-2">Streaming de Vídeo</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center border-2 border-blue-500">Player</div>
            </div>
          </div>

          <div className="absolute top-[100px] w-full max-w-md space-y-4">
            <div className={`flex items-center transition-all duration-[1000ms] ${step >= 1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="h-0.5 bg-orange-400 flex-grow relative">
                <span className="absolute -top-6 left-1/4 bg-orange-500 text-white text-xs px-2 py-0.5 rounded animate-pulse">Frame 1</span>
                <ArrowRight className="absolute -right-2 -top-3 text-orange-500" />
              </div>
            </div>

            <div className={`flex items-center transition-all duration-[1000ms] delay-300 ${step >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="h-0.5 bg-orange-400 flex-grow relative">
                <span className="absolute -top-6 left-1/2 bg-orange-500 text-white text-xs px-2 py-0.5 rounded animate-pulse">Frame 2</span>
                <ArrowRight className="absolute -right-2 -top-3 text-orange-500" />
              </div>
            </div>

             <div className={`flex items-center transition-all duration-[1000ms] delay-500 ${step >= 3 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="h-0.5 bg-orange-400 flex-grow relative">
                <span className="absolute -top-6 left-3/4 bg-orange-500 text-white text-xs px-2 py-0.5 rounded animate-pulse">Frame 3</span>
                <ArrowRight className="absolute -right-2 -top-3 text-orange-500" />
              </div>
            </div>
          </div>

          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2">
            {step === 0 && "Iniciando transmissão ao vivo (Live Stream)..."}
            {step === 1 && "Enviando quadros de vídeo rapidamente..."}
            {step === 2 && "Não paramos para verificar se chegou!"}
            {step === 3 && "Velocidade máxima! Se perder um pacote, o vídeo só 'pisca' mas não para."}
          </div>
        </div>
      )
    },
    DHCP: {
      title: "DHCP (Dynamic Host Configuration)",
      icon: <Radio className="w-5 h-5" />,
      color: "bg-teal-500",
      textColor: "text-teal-600",
      description: "O 'garçom' da rede. Atribui endereços IP automaticamente quando você entra no Wi-Fi. Processo DORA.",
      maxSteps: 4,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-lg items-end">
             <div className="flex flex-col items-center relative">
               {step === 0 && <span className="absolute -top-8 text-xs bg-red-100 text-red-600 px-2 py-1 rounded">Sem IP!</span>}
               {step === 4 && <span className="absolute -top-8 text-xs bg-green-100 text-green-600 px-2 py-1 rounded font-bold">192.168.1.50</span>}
              <Laptop className={`w-16 h-16 ${step === 4 ? 'text-green-600' : 'text-gray-400'}`} />
              <span className="font-bold mt-2">Novo Laptop</span>
            </div>

            <div className="flex flex-col items-center">
              <Server className="w-16 h-16 text-teal-600" />
              <span className="font-bold mt-2">Servidor DHCP</span>
              <span className="text-xs text-gray-500">Roteador</span>
            </div>
          </div>

          <div className="absolute top-[100px] w-full max-w-lg flex flex-col justify-center space-y-3">
             <div className={`relative h-6 w-full transition-all duration-[1500ms] ${step >= 1 ? 'opacity-100' : 'opacity-0'}`}>
                <div className="absolute left-10 top-0 bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-bl-xl rounded-tr-xl border border-gray-300">
                  1. DISCOVER (Alguém aí?)
                </div>
             </div>

             <div className={`relative h-6 w-full transition-all duration-[1500ms] ${step >= 2 ? 'opacity-100' : 'opacity-0'}`}>
                <div className="absolute right-10 top-0 bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded-br-xl rounded-tl-xl border border-teal-300 text-right">
                  2. OFFER (Tome o IP .50)
                </div>
             </div>

             <div className={`relative h-6 w-full transition-all duration-[1500ms] ${step >= 3 ? 'opacity-100' : 'opacity-0'}`}>
                <div className="absolute left-10 top-0 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-bl-xl rounded-tr-xl border border-blue-300">
                  3. REQUEST (Quero o .50!)
                </div>
             </div>

             <div className={`relative h-6 w-full transition-all duration-[1500ms] ${step >= 4 ? 'opacity-100' : 'opacity-0'}`}>
                <div className="absolute right-10 top-0 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-br-xl rounded-tl-xl border border-green-300 text-right font-bold">
                  4. ACK (Fechado!)
                </div>
             </div>
          </div>
          
          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2">
            {step === 0 && "Um dispositivo novo entra na rede Wi-Fi."}
            {step === 1 && "DISCOVER: O laptop grita para toda a rede procurando um servidor DHCP."}
            {step === 2 && "OFFER: O servidor responde oferecendo um IP disponível."}
            {step === 3 && "REQUEST: O laptop confirma que quer usar aquele IP específico."}
            {step === 4 && "ACK: O servidor finaliza o cadastro. O laptop agora tem conexão!"}
          </div>
        </div>
      )
    },
    MPLS: {
      title: "MPLS (Multiprotocol Label Switching)",
      icon: <Tag className="w-5 h-5" />,
      color: "bg-fuchsia-600",
      textColor: "text-fuchsia-700",
      description: "O sistema de etiquetas expresso. Roteadores leem etiquetas curtas em vez de IPs longos para encaminhar dados mais rápido.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          
          {/* Router Sequence */}
          <div className="flex justify-between w-full max-w-2xl items-center px-2 mt-8">
             {/* Ingress Router */}
             <div className="flex flex-col items-center z-10">
               <div className="w-14 h-14 bg-fuchsia-100 rounded-lg border-2 border-fuchsia-600 flex items-center justify-center relative">
                 <Server className="w-8 h-8 text-fuchsia-700" />
                 <span className="absolute -top-6 text-xs font-bold text-fuchsia-800">Ingress</span>
               </div>
             </div>

             {/* Transit Router */}
             <div className="flex flex-col items-center z-10">
               <div className="w-14 h-14 bg-fuchsia-50 rounded-lg border-2 border-fuchsia-400 flex items-center justify-center relative">
                 <Server className="w-8 h-8 text-fuchsia-500" />
                 <span className="absolute -top-6 text-xs font-bold text-fuchsia-600">Transit</span>
               </div>
             </div>

             {/* Egress Router */}
             <div className="flex flex-col items-center z-10">
               <div className="w-14 h-14 bg-fuchsia-100 rounded-lg border-2 border-fuchsia-600 flex items-center justify-center relative">
                 <Server className="w-8 h-8 text-fuchsia-700" />
                 <span className="absolute -top-6 text-xs font-bold text-fuchsia-800">Egress</span>
               </div>
             </div>
          </div>

          {/* Paths */}
          <div className="absolute top-[72px] w-[80%] h-1 bg-gray-200 -z-0"></div>

          {/* Packet Animation */}
          <div className="absolute top-[50px] w-full max-w-2xl flex items-center justify-start pointer-events-none">
             
             {/* Step 1: IP Packet enters, Label Added (PUSH) */}
             <div className={`absolute transition-all duration-[2000ms] flex flex-col items-center ${step === 1 ? 'left-[10%] opacity-100' : step > 1 ? 'left-[45%] opacity-0' : 'left-0 opacity-0'}`}>
                <div className="relative">
                   <div className="w-10 h-8 bg-blue-500 rounded text-white text-[8px] flex items-center justify-center">DATA</div>
                   <div className="absolute -left-4 top-1 bg-yellow-400 text-yellow-900 text-[8px] font-bold px-1 py-3 rounded-l border border-yellow-500 flex items-center shadow-md animate-pulse">
                     <Tag className="w-3 h-3 mr-1" /> 100
                   </div>
                </div>
                <span className="text-[10px] font-bold text-fuchsia-600 mt-8 bg-white/80 px-1">PUSH (100)</span>
             </div>

             {/* Step 2: Label Swapped (SWAP) */}
             <div className={`absolute transition-all duration-[2000ms] flex flex-col items-center ${step === 2 ? 'left-[50%] opacity-100' : step > 2 ? 'left-[85%] opacity-0' : 'left-[15%] opacity-0'}`}>
                <div className="relative">
                   <div className="w-10 h-8 bg-blue-500 rounded text-white text-[8px] flex items-center justify-center">DATA</div>
                   <div className="absolute -left-4 top-1 bg-orange-400 text-orange-900 text-[8px] font-bold px-1 py-3 rounded-l border border-orange-500 flex items-center shadow-md animate-pulse">
                     <Tag className="w-3 h-3 mr-1" /> 200
                   </div>
                </div>
                {/* Fixed the problematic character below */}
                <span className="text-[10px] font-bold text-fuchsia-600 mt-8 bg-white/80 px-1">SWAP (100 &rarr; 200)</span>
             </div>

             {/* Step 3: Label Removed (POP) */}
             <div className={`absolute transition-all duration-[2000ms] flex flex-col items-center ${step === 3 ? 'left-[90%] opacity-100' : 'left-[55%] opacity-0'}`}>
                <div className="relative">
                   <div className="w-10 h-8 bg-blue-500 rounded text-white text-[8px] flex items-center justify-center">DATA</div>
                   {/* Ghost Label flying away */}
                   <div className="absolute -left-8 -top-8 bg-gray-300 text-gray-500 text-[8px] font-bold px-1 py-3 rounded opacity-50 transform -rotate-45">
                     <Tag className="w-3 h-3 mr-1" /> 200
                   </div>
                </div>
                <span className="text-[10px] font-bold text-fuchsia-600 mt-8 bg-white/80 px-1">POP (Remove)</span>
             </div>

          </div>
          
          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2 mt-20">
            {step === 0 && "MPLS usa etiquetas para roteamento rápido."}
            {step === 1 && "PUSH: O pacote IP entra na rede e ganha a etiqueta '100'."}
            {step === 2 && "SWAP: O roteador intermediário troca a etiqueta '100' por '200'."}
            {step === 3 && "POP: O último roteador remove a etiqueta e entrega o pacote IP original."}
          </div>
        </div>
      )
    },
    OSPF: {
      title: "OSPF (Open Shortest Path First)",
      icon: <Network className="w-5 h-5" />,
      color: "bg-orange-600",
      textColor: "text-orange-700",
      description: "O 'GPS' da rede. Os roteadores conversam entre si para desenhar o mapa completo e escolher sempre o caminho mais rápido.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          {/* Topology */}
          <div className="absolute inset-0 flex items-center justify-center">
             {/* Source Router */}
             <div className="absolute left-10 top-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                <div className="w-12 h-12 bg-orange-100 rounded-full border-2 border-orange-600 flex items-center justify-center">
                   <Router className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-xs font-bold mt-1">R1 (Origem)</span>
             </div>

             {/* Destination Router */}
             <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                <div className="w-12 h-12 bg-orange-100 rounded-full border-2 border-orange-600 flex items-center justify-center">
                   <Router className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-xs font-bold mt-1">R4 (Destino)</span>
             </div>

             {/* Path 1: Fast (Top) */}
             <div className="absolute top-20 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
                <div className="w-10 h-10 bg-slate-100 rounded-full border-2 border-slate-400 flex items-center justify-center">
                   <Router className="w-5 h-5 text-slate-500" />
                </div>
                <span className="text-[9px] font-bold mt-1 bg-green-100 text-green-700 px-1 rounded">Custo: 10 (Rápido)</span>
             </div>

             {/* Path 2: Slow (Bottom) */}
             <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
                <div className="w-10 h-10 bg-slate-100 rounded-full border-2 border-slate-400 flex items-center justify-center">
                   <Router className="w-5 h-5 text-slate-500" />
                </div>
                <span className="text-[9px] font-bold mt-1 bg-red-100 text-red-700 px-1 rounded">Custo: 100 (Lento)</span>
             </div>

             {/* Lines */}
             <svg className="absolute inset-0 w-full h-full -z-10 pointer-events-none">
                {/* Top Path */}
                <path d="M 80 160 L 250 100 L 420 160" fill="none" stroke={step >= 2 ? "#22c55e" : "#cbd5e1"} strokeWidth={step >= 2 ? "4" : "2"} className="transition-all duration-1000" />
                {/* Bottom Path */}
                <path d="M 80 160 L 250 220 L 420 160" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" />
             </svg>
          </div>

          {/* Animation Steps */}
          {step === 1 && (
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 p-2 rounded shadow-lg border border-orange-200 text-center text-xs animate-bounce">
                <div className="font-bold text-orange-600">HELLO Packet</div>
                "Quem são meus vizinhos?"
             </div>
          )}

          {/* Packet Movement */}
          {step === 3 && (
             <div className="absolute w-4 h-4 bg-blue-500 rounded-full animate-[followPathTop_2s_linear_forwards]" style={{ offsetPath: "path('M 80 160 L 250 100 L 420 160')" }}></div>
          )}
          
          <style>{`
            @keyframes followPathTop {
              0% { offset-distance: 0%; opacity: 1; }
              100% { offset-distance: 100%; opacity: 1; }
            }
          `}</style>

          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2 mt-auto z-20 bg-white/80 backdrop-blur-sm rounded-lg mx-4">
            {step === 0 && "OSPF ajuda a encontrar o melhor caminho."}
            {step === 1 && "1. Descoberta: Roteadores trocam 'Hello' para se conhecerem."}
            {step === 2 && "2. Cálculo (SPF): O roteador percebe que o caminho de cima é mais 'barato' (Custo 10 vs 100)."}
            {step === 3 && "3. Encaminhamento: O pacote segue pelo caminho mais rápido automaticamente."}
          </div>
        </div>
      )
    },
    SNMP: {
      title: "SNMP (Simple Network Management Protocol)",
      icon: <Eye className="w-5 h-5" />,
      color: "bg-cyan-600",
      textColor: "text-cyan-700",
      description: "O vigilante da rede. Monitora dispositivos para coletar estatísticas e receber alertas de falhas (Traps).",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-lg items-end px-4">
             <div className="flex flex-col items-center relative">
               <div className="relative">
                 <Laptop className="w-16 h-16 text-cyan-700" />
                 {step >= 1 && <div className="absolute -top-2 -right-2 bg-cyan-100 rounded-full p-1"><Eye className="w-4 h-4 text-cyan-600" /></div>}
               </div>
               <span className="font-bold mt-2">Gerente</span>
               <span className="text-xs text-gray-500">Servidor de Monitoramento</span>
            </div>

             <div className="flex flex-col items-center relative">
              <Server className={`w-16 h-16 ${step === 3 ? 'text-red-500 animate-pulse' : 'text-slate-600'}`} />
              <span className="font-bold mt-2">Agente</span>
              <span className="text-xs text-gray-500">Roteador/Switch</span>
            </div>
          </div>

          <div className="absolute top-[100px] w-full max-w-lg flex flex-col justify-center space-y-3">
             {/* 1. GET Request */}
             <div className={`absolute top-0 w-full flex items-center justify-start transition-all duration-[1500ms] ${step === 1 ? 'opacity-100 translate-x-12' : 'opacity-0 translate-x-0'}`}>
                <div className="bg-cyan-100 text-cyan-800 text-xs px-2 py-1 rounded border border-cyan-300 flex items-center gap-1">
                  GET: Status da CPU? <ArrowRight className="w-3 h-3" />
                </div>
             </div>

             {/* 2. GET Response */}
             <div className={`absolute top-8 w-full flex items-center justify-end transition-all duration-[1500ms] ${step === 2 ? 'opacity-100 -translate-x-12' : 'opacity-0 translate-x-0'}`}>
                <div className="bg-slate-100 text-slate-800 text-xs px-2 py-1 rounded border border-slate-300 flex items-center gap-1">
                  <ArrowLeft className="w-3 h-3" /> RESPONSE: CPU em 45%
                </div>
             </div>

             {/* 3. TRAP */}
             <div className={`absolute top-16 w-full flex items-center justify-end transition-all duration-[1500ms] ${step === 3 ? 'opacity-100 -translate-x-12' : 'opacity-0 translate-x-0'}`}>
                <div className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded border border-red-300 flex items-center gap-1 font-bold animate-bounce shadow-md">
                  <ArrowLeft className="w-3 h-3" /> TRAP: ALERTA! ERRO!
                </div>
             </div>
          </div>
          
          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2">
            {step === 0 && "O Gerente monitora a saúde dos dispositivos da rede."}
            {step === 1 && "GET REQUEST: O Gerente pergunta 'Como está sua CPU?'"}
            {step === 2 && "RESPONSE: O Agente responde com os dados atuais."}
            {step === 3 && "TRAP: O Agente envia um alerta urgente sem ser perguntado (Ex: Superaquecimento!)."}
          </div>
        </div>
      )
    },
    ARP: {
      title: "ARP (Address Resolution Protocol)",
      icon: <Hash className="w-5 h-5" />,
      color: "bg-pink-500",
      textColor: "text-pink-600",
      description: "O detetive da rede local. Descobre o endereço físico (MAC) de uma máquina sabendo apenas seu IP.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-lg items-end px-4">
             <div className="flex flex-col items-center relative">
               <Laptop className="w-16 h-16 text-pink-600" />
               <div className="text-xs text-center mt-1 font-mono bg-pink-50 p-1 rounded">
                 <div>IP: 192.168.1.10</div>
                 <div className="font-bold">MAC: AA:AA:AA</div>
               </div>
               {step === 3 && (
                 <div className="absolute -bottom-16 bg-white border border-pink-300 p-2 rounded shadow-lg text-xs animate-bounce">
                   <div className="font-bold border-b mb-1">Tabela ARP Atualizada</div>
                   192.168.1.20 = BB:BB:BB
                 </div>
               )}
            </div>

             <div className="flex flex-col items-center relative">
              <Laptop className="w-16 h-16 text-slate-600" />
              <div className="text-xs text-center mt-1 font-mono bg-slate-50 p-1 rounded">
                 <div>IP: 192.168.1.20</div>
                 <div className="font-bold">MAC: BB:BB:BB</div>
              </div>
            </div>
          </div>

          <div className="absolute top-[100px] w-full max-w-lg flex flex-col justify-center space-y-3">
             <div className={`absolute top-0 w-full flex items-center justify-center transition-all duration-[1500ms] ${step === 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                <div className="bg-pink-500 text-white text-xs px-3 py-2 rounded-full shadow-lg border-2 border-white flex items-center gap-2">
                  <Share2 className="w-4 h-4" />
                  Broadcast: "Quem tem o IP 192.168.1.20?"
                </div>
             </div>

             <div className={`absolute top-12 w-full flex items-center justify-center transition-all duration-[1500ms] ${step === 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="bg-slate-700 text-white text-xs px-3 py-2 rounded-full shadow-lg border-2 border-white flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Reply: "Sou eu! Meu MAC é BB:BB:BB"
                </div>
             </div>
          </div>
          
          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2 mt-12">
            {step === 0 && "PC A quer falar com PC B, mas só sabe o IP (192.168.1.20)."}
            {step === 1 && "PC A grita para TODOS (Broadcast): 'Quem é o 192.168.1.20?'"}
            {step === 2 && "PC B ouve e responde só para o A: 'Sou eu! Aqui está meu MAC'."}
            {step === 3 && "PC A anota o endereço MAC na sua tabela ARP para usar depois."}
          </div>
        </div>
      )
    },
    HTTP: {
      title: "HTTP/HTTPS (Web)",
      icon: <FileText className="w-5 h-5" />,
      color: "bg-green-500",
      textColor: "text-green-600",
      description: "O protocolo da Web. Define como pedimos páginas (Request) e como as recebemos (Response).",
      maxSteps: 2,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
           <div className="flex justify-between w-full max-w-lg items-center px-8">
            <div className="flex flex-col items-center z-10">
              <Globe className="w-14 h-14 text-blue-600 mb-2" />
              <span className="font-bold text-sm">Navegador</span>
            </div>
            
            <div className="flex-grow h-16 bg-gray-100 rounded-full mx-4 relative flex items-center justify-center border-2 border-dashed border-gray-300">
               <span className="absolute -top-6 text-xs text-gray-400 font-mono">Internet</span>
               
               <div className={`absolute transition-all duration-[1500ms] ease-in-out transform
                 ${step === 0 ? 'left-2 opacity-100' : step === 1 ? 'left-[45%] opacity-100' : 'left-[90%] opacity-0'}
               `}>
                 <div className="bg-green-500 text-white text-xs px-2 py-1 rounded shadow flex items-center">
                   GET /index.html <ArrowRight className="w-3 h-3 ml-1" />
                 </div>
               </div>

               <div className={`absolute transition-all duration-[1500ms] ease-in-out transform
                 ${step === 2 ? 'right-2 opacity-100' : 'right-[90%] opacity-0'}
               `}>
                 <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded shadow flex items-center">
                   <ArrowLeft className="w-3 h-3 mr-1" /> 200 OK (HTML)
                 </div>
               </div>
            </div>

            <div className="flex flex-col items-center z-10">
              <Server className="w-14 h-14 text-slate-700 mb-2" />
              <span className="font-bold text-sm">Servidor Web</span>
            </div>
          </div>

          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2">
            {step === 0 && "Usuário clica em um link."}
            {step === 1 && "Browser envia um 'GET Request' pedindo a página."}
            {step === 2 && "Servidor processa e envia de volta o código HTML da página."}
          </div>
        </div>
      )
    },
    TELNET: {
      title: "TELNET (Teletype Network)",
      icon: <Unlock className="w-5 h-5" />,
      color: "bg-red-500",
      textColor: "text-red-600",
      description: "O 'avô' inseguro do SSH. Permite acesso remoto, mas envia tudo (inclusive senhas) em texto puro.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-lg items-end px-4">
             {/* Client */}
             <div className="flex flex-col items-center relative z-10">
               <Laptop className="w-16 h-16 text-slate-700" />
               <span className="font-bold mt-2">Seu PC</span>
            </div>

             {/* Hacker/Sniffer */}
             <div className={`flex flex-col items-center relative z-0 transition-opacity duration-1000 ${step >= 2 ? 'opacity-100' : 'opacity-0'}`}>
               <Eye className="w-12 h-12 text-red-600 animate-pulse" />
               <span className="font-bold mt-2 text-red-600 text-xs bg-red-100 px-2 py-1 rounded">Hacker Espionando</span>
            </div>

             {/* Server */}
             <div className="flex flex-col items-center relative z-10">
              <Server className="w-16 h-16 text-slate-700" />
              <span className="font-bold mt-2">Servidor Antigo</span>
            </div>
          </div>

          <div className="absolute top-[100px] w-full max-w-lg flex flex-col justify-center space-y-3 items-center">
             {/* Step 1: Plain Text Connection */}
             <div className={`absolute top-0 w-full flex items-center justify-center transition-all duration-[2000ms] ${step === 1 ? 'opacity-100' : 'opacity-0'}`}>
                <div className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded border border-red-300 flex items-center gap-2 shadow-sm">
                  <Unlock className="w-3 h-3" /> Conexão Aberta
                </div>
             </div>

             {/* Step 2: Sending Password Plainly */}
             <div className={`absolute top-12 w-full flex items-center justify-center transition-all duration-[3000ms] ${step === 2 ? 'translate-x-[40%] opacity-100' : step > 2 ? 'translate-x-[100%] opacity-0' : 'translate-x-[-40%] opacity-0'}`}>
                <div className="bg-white text-red-600 font-mono text-sm px-3 py-2 rounded border-2 border-red-500 shadow-md">
                  SENHA: 12345
                </div>
             </div>
          </div>
          
          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2 mt-8">
            {step === 0 && "Iniciando conexão TELNET (Cuidado!)..."}
            {step === 1 && "Conexão estabelecida sem criptografia."}
            {step === 2 && "PERIGO! A senha viaja em 'texto puro'. O hacker na rede consegue ler facilmente."}
            {step === 3 && "O servidor aceita a senha, mas sua segurança foi comprometida."}
          </div>
        </div>
      )
    },
    VPN: {
      title: "VPN (Virtual Private Network)",
      icon: <Shield className="w-5 h-5" />,
      color: "bg-emerald-600",
      textColor: "text-emerald-700",
      description: "Um túnel privado através de uma rede pública (Internet). Protege seus dados como um carro-forte em uma estrada comum.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          <div className="flex justify-between w-full max-w-lg items-end px-4">
             <div className="flex flex-col items-center relative z-20">
               <Laptop className="w-16 h-16 text-slate-700" />
               <span className="font-bold mt-2">Home Office</span>
            </div>

             {/* Internet Cloud Background */}
             <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-32 bg-sky-100 rounded-full blur-xl -z-10 flex items-center justify-center">
                <span className="text-sky-300 font-bold text-2xl">INTERNET</span>
             </div>

             <div className="flex flex-col items-center relative z-20">
              <Server className="w-16 h-16 text-emerald-700" />
              <span className="font-bold mt-2">Empresa</span>
            </div>
          </div>

          <div className="absolute top-[100px] w-full max-w-lg flex flex-col justify-center space-y-3 items-center">
             
             {/* Tunnel Graphic */}
             <div className={`absolute top-4 h-16 w-[80%] bg-emerald-100/80 border-y-2 border-emerald-500 transition-all duration-[2000ms] ${step >= 1 ? 'opacity-100 width-[80%]' : 'opacity-0 width-0'}`}>
                <div className="absolute inset-0 flex items-center justify-center text-emerald-200 font-bold text-4xl opacity-20 select-none">TUNNEL</div>
             </div>

             {/* Data Packet */}
             <div className={`absolute top-8 z-30 transition-all duration-[2500ms] ${step === 2 ? 'left-[80%] opacity-100' : step > 2 ? 'left-[90%] opacity-0' : 'left-[20%] opacity-0'}`}>
                <div className="bg-white p-1 rounded-md border border-emerald-600 shadow-lg flex items-center gap-2">
                   <Lock className="w-4 h-4 text-emerald-600" />
                   <span className="text-xs font-mono">Dados</span>
                </div>
             </div>

             {/* Hacker outside tunnel */}
             <div className={`absolute -top-10 transition-opacity duration-1000 ${step >= 1 ? 'opacity-100' : 'opacity-0'}`}>
               <Eye className="w-8 h-8 text-red-400" />
               <div className="text-[10px] text-red-400">Só vê o túnel</div>
             </div>

          </div>
          
          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2 mt-8">
            {step === 0 && "Você está trabalhando de casa usando a Internet pública."}
            {step === 1 && "O cliente VPN cria um 'Túnel' criptografado até a empresa."}
            {step === 2 && "Os dados viajam dentro do túnel. Hackers na internet só veem o exterior do túnel, não o conteúdo."}
            {step === 3 && "Conexão segura estabelecida através de uma rede insegura."}
          </div>
        </div>
      )
    },
    VLAN: {
      title: "VLAN (Virtual LAN)",
      icon: <Layers className="w-5 h-5" />,
      color: "bg-indigo-600",
      textColor: "text-indigo-700",
      description: "Divide um switch físico em várias redes lógicas. Separa departamentos (ex: Vendas e RH) para segurança e organização.",
      maxSteps: 3,
      simulation: (step) => (
        <div className="flex flex-col items-center justify-between py-4 w-full h-80 relative select-none">
          
          {/* Switch Central */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
             <div className="w-24 h-12 bg-slate-800 rounded-md border-2 border-slate-600 flex justify-around items-center px-1 shadow-xl">
               <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-red-500 animate-pulse' : 'bg-gray-600'}`}></div>
               <div className="w-3 h-3 rounded-full bg-gray-600"></div>
               <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-red-500 animate-pulse' : 'bg-gray-600'}`}></div>
               <div className="w-3 h-3 rounded-full bg-gray-600"></div>
             </div>
             <span className="text-xs font-bold text-slate-600 block text-center mt-1">Switch Gerenciável</span>
          </div>

          {/* PCs - Top (VLAN 10 - Sales - Red) */}
          <div className="absolute top-10 left-10 flex flex-col items-center">
             <Laptop className="w-10 h-10 text-red-600" />
             <span className="text-[10px] font-bold text-red-700 bg-red-100 px-1 rounded">PC Vendas A</span>
             <span className="text-[9px] text-gray-400">VLAN 10</span>
          </div>
          
          <div className="absolute top-10 right-10 flex flex-col items-center">
             <Laptop className="w-10 h-10 text-red-600" />
             <span className="text-[10px] font-bold text-red-700 bg-red-100 px-1 rounded">PC Vendas B</span>
             <span className="text-[9px] text-gray-400">VLAN 10</span>
          </div>

          {/* PCs - Bottom (VLAN 20 - HR - Blue) */}
          <div className="absolute bottom-20 left-10 flex flex-col items-center">
             <Laptop className="w-10 h-10 text-blue-600" />
             <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-1 rounded">PC RH A</span>
             <span className="text-[9px] text-gray-400">VLAN 20</span>
          </div>

          <div className="absolute bottom-20 right-10 flex flex-col items-center">
             <Laptop className="w-10 h-10 text-blue-600" />
             <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-1 rounded">PC RH B</span>
             <span className="text-[9px] text-gray-400">VLAN 20</span>
          </div>

          {/* Data Packet Animation */}
          {/* Packet from Vendas A to Switch */}
          <div className={`absolute top-16 left-16 transition-all duration-[1000ms] ${step === 1 ? 'translate-x-[100px] translate-y-[60px] opacity-100' : 'opacity-0'}`}>
             <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-sm"></div>
          </div>

          {/* Packet from Switch to Vendas B */}
          <div className={`absolute top-1/2 left-1/2 transition-all duration-[1000ms] ${step === 2 ? 'translate-x-[90px] translate-y-[-70px] opacity-100' : 'translate-x-0 translate-y-0 opacity-0'}`}>
             <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-sm"></div>
          </div>

          {/* Blocked icon on RH */}
          <div className={`absolute bottom-28 left-16 transition-opacity duration-500 ${step === 2 ? 'opacity-100' : 'opacity-0'}`}>
             <Shield className="w-6 h-6 text-slate-400" />
          </div>
          
          <div className="h-12 text-center font-medium text-gray-700 w-full px-4 mb-2">
            {step === 0 && "Temos computadores de Vendas (Vermelho) e RH (Azul) no mesmo switch físico."}
            {step === 1 && "PC Vendas A envia uma mensagem para a rede (Broadcast)."}
            {step === 2 && "O Switch, configurado com VLANs, só entrega para a VLAN 10 (Vendas)."}
            {step === 3 && "O RH (VLAN 20) não recebe nada. Segurança e menos tráfego desnecessário!"}
          </div>
        </div>
      )
    }
  };

  const handleNextStep = () => {
    setStep(prev => {
      if (prev >= protocols[activeProtocol].maxSteps) {
        setIsPlaying(false);
        return prev;
      }
      return prev + 1;
    });
  };

  const handleReset = () => {
    setStep(0);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 flex items-center justify-center gap-3">
          <Wifi className="w-8 h-8 md:w-10 md:h-10 text-blue-500" />
          Explorador de Rede
        </h1>
        <p className="text-gray-600 mt-2">Uma simulação visual para entender como a internet fala.</p>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Sidebar Navigation */}
        <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-4">
          {/* Dropdown Container */}
          <div className="bg-blue-600 p-4 rounded-xl shadow-md border border-blue-700 relative z-10" ref={dropdownRef}>
            <h2 className="text-sm font-semibold text-white/90 mb-2 flex items-center gap-2">
              Protocolo
              <ChevronDown className="w-4 h-4 text-white/60 ml-auto" />
            </h2>
            
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full bg-white p-3 rounded-md flex items-center justify-between shadow-sm hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                   {/* Mini Icon */}
                   <div className={`p-1 rounded-full text-white ${protocols[activeProtocol].color}`}>
                      {protocols[activeProtocol].icon}
                   </div>
                   <span className="text-red-500 font-bold text-lg">
                      {activeProtocol}
                   </span>
                </div>
                {isDropdownOpen ? <ChevronUp className="text-red-500" /> : <ChevronDown className="text-red-500" />}
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-md shadow-xl border border-slate-200 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-96 overflow-y-auto">
                  {Object.keys(protocols).map((key) => (
                    <button
                      key={key}
                      onClick={() => setActiveProtocol(key)}
                      className={`w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-slate-50 transition-colors border-b last:border-b-0
                        ${activeProtocol === key ? 'bg-blue-50/50' : ''}
                      `}
                    >
                      <div className={`p-1.5 rounded-full text-white ${protocols[key].color} scale-75`}>
                        {protocols[key].icon}
                      </div>
                      <span className={`font-medium ${activeProtocol === key ? 'text-red-500 font-bold' : 'text-slate-600'}`}>
                        {key}
                      </span>
                      {activeProtocol === key && <CheckCircle className="w-4 h-4 text-red-500 ml-auto" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Explanatory Text Container */}
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <div className="text-xs text-blue-700 leading-relaxed flex items-start gap-2">
               <Shield className="w-4 h-4 mt-0.5 flex-shrink-0" />
               <div>
                 <span className="font-bold block mb-1">Dica Rápida:</span>
                 Selecione um protocolo acima para visualizar como ele funciona.
               </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="md:col-span-8 lg:col-span-9">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden min-h-[500px] flex flex-col">
            
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    {protocols[activeProtocol].title}
                  </h2>
                  <p className="text-slate-600 mt-2 max-w-2xl">
                    {protocols[activeProtocol].description}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${protocols[activeProtocol].color} text-white shadow-lg hidden md:block`}>
                  {React.cloneElement(protocols[activeProtocol].icon, { className: "w-8 h-8" })}
                </div>
              </div>
            </div>

            <div className="flex-grow bg-slate-50 relative p-4 flex items-center justify-center overflow-hidden">
               <div 
                 className="w-full bg-white rounded-xl shadow-inner border border-slate-200 p-4 min-h-[300px] flex items-center cursor-pointer relative group transition-colors hover:bg-slate-50/50"
                 onClick={togglePlay}
                 title={isPlaying ? "Clique para pausar" : "Clique para continuar"}
               >
                  {/* Visual Hint Overlay (Optional, faint) */}
                  <div className="absolute top-2 right-2 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </div>

                  {protocols[activeProtocol].simulation(step)}
               </div>
            </div>

            <div className="p-6 bg-white border-t border-slate-100">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider mr-2">Progresso</span>
                  <div className="flex gap-1">
                    {[...Array(protocols[activeProtocol].maxSteps + 1)].map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`h-2 w-8 rounded-full transition-all duration-[2000ms] ${idx <= step ? protocols[activeProtocol].color : 'bg-gray-200'}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleReset(); }}
                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    Reiniciar
                  </button>
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsPlaying(!isPlaying); }}
                    className={`px-6 py-2 rounded-lg font-bold text-white shadow-md hover:shadow-lg transition-all transform active:scale-95 flex items-center gap-2
                      ${step >= protocols[activeProtocol].maxSteps ? 'bg-gray-400 cursor-not-allowed' : protocols[activeProtocol].color}
                    `}
                    disabled={step >= protocols[activeProtocol].maxSteps}
                  >
                    {isPlaying ? (
                      <>
                        <Activity className="w-4 h-4 animate-pulse" /> Simulando...
                      </>
                    ) : (
                      <>
                        {step === 0 ? 'Iniciar Simulação' : 'Próximo Passo'} <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkExplorer;