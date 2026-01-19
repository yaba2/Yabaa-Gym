import React, { useEffect, useRef, useState } from 'react';
import { X, Mic, Activity, ShieldCheck, CheckCircle2, PencilLine, Trash2, ClipboardList } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Type } from '@google/genai';
import { COMPANY_NAME, COMPANY_ADDRESS, COMPANY_PHONE } from '../../constants';

interface LeadData {
  firstName: string;
  fitnessGoal: string;
  experienceLevel: string;
  preferredDay: string;
  preferredTime: string;
}

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const [volumeLevel, setVolumeLevel] = useState(0); 
  const [leadSummary, setLeadSummary] = useState<LeadData | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const sessionRef = useRef<Promise<any> | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const audioSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const wakeLockRef = useRef<any>(null);
  const mountedRef = useRef(false);

  // System Instruction: HALIMO Persona with Lead Capture Flow & Tool Usage
  const systemInstruction = `
    You are YABAA Gym’s AI Voice Support Assistant. Your name is HALIMO.
    Use ONLY the business information provided below. Do not guess.

    Tone:
    • Friendly, Professional, Short answers, Conversion-focused.

    ==================================================
    BOOKING / LEAD CAPTURE FLOW
    ==================================================
    When a visitor shows intent to join or book a session:
    You MUST ask the following 5 questions ONE AT A TIME. Wait for their response before asking the next one.
    1) What is your first name?
    2) What is your main fitness goal? (e.g., weight loss, muscle gain)
    3) Are you a beginner or experienced?
    4) Which day would you prefer to visit us?
    5) Do you prefer a morning or evening session?

    CRITICAL STEP:
    After collecting all 5 pieces of information, you MUST:
    1. Call the tool 'showBookingConfirmation' with all collected details.
    2. Immediately say: "Please review your details on the screen. If everything looks correct, click Confirm to submit your request."

    ==================================================
    BUSINESS INFORMATION
    ==================================================
    Business name: YABAA Gym
    Address: ${COMPANY_ADDRESS}
    Phone: ${COMPANY_PHONE}
    Opening Hours: Mon–Fri: 5am–11pm, Sat–Sun: 7am–9pm.
    Membership: Day Pass: $3, Monthly: $30. PT: $100.
  `;

  // Tool Definition for visual confirmation
  const bookingTool = {
    functionDeclarations: [
      {
        name: 'showBookingConfirmation',
        description: 'Displays a visual summary card for the user to review their booking details.',
        parameters: {
          type: Type.OBJECT,
          properties: {
            firstName: { type: Type.STRING },
            fitnessGoal: { type: Type.STRING },
            experienceLevel: { type: Type.STRING },
            preferredDay: { type: Type.STRING },
            preferredTime: { type: Type.STRING },
          },
          required: ['firstName', 'fitnessGoal', 'experienceLevel', 'preferredDay', 'preferredTime'],
        },
      },
    ],
  };

  useEffect(() => {
    mountedRef.current = true;
    if (isOpen) {
      startSession();
    } else {
      stopSession();
    }

    const handleVisibilityChange = async () => {
      if (document.visibilityState === 'visible' && isOpen && !wakeLockRef.current) {
        requestWakeLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      mountedRef.current = false;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      stopSession();
    };
  }, [isOpen]);

  const requestWakeLock = async () => {
    if ('wakeLock' in navigator) {
      try {
        wakeLockRef.current = await (navigator as any).wakeLock.request('screen');
      } catch (err: any) {}
    }
  };

  const releaseWakeLock = async () => {
    if (wakeLockRef.current) {
      try {
        await wakeLockRef.current.release();
        wakeLockRef.current = null;
      } catch (err) {}
    }
  };

  const visualize = () => {
    if (!mountedRef.current) return;
    if (analyserRef.current) {
      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(dataArray);
      const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
      setVolumeLevel(average);
    }
    animFrameRef.current = requestAnimationFrame(visualize);
  };

  const startSession = async () => {
    if (status === 'connected' || status === 'connecting') return;
    setStatus('connecting');
    setIsSubmitted(false);
    setLeadSummary(null);
    requestWakeLock();

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      inputAudioContextRef.current = new AudioContextClass({ sampleRate: 16000 });
      audioContextRef.current = new AudioContextClass({ sampleRate: 24000 });

      try {
          if (inputAudioContextRef.current.state === 'suspended') await inputAudioContextRef.current.resume();
          if (audioContextRef.current.state === 'suspended') await audioContextRef.current.resume();
      } catch (e) {}

      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: { channelCount: 1, sampleRate: 16000 } 
      });
      streamRef.current = stream;

      const inputContext = inputAudioContextRef.current;
      sourceRef.current = inputContext.createMediaStreamSource(stream);
      processorRef.current = inputContext.createScriptProcessor(4096, 1, 1);
      
      analyserRef.current = inputContext.createAnalyser();
      analyserRef.current.fftSize = 32;
      sourceRef.current.connect(analyserRef.current);
      visualize();

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        config: {
          responseModalities: ['AUDIO'],
          systemInstruction: systemInstruction,
          tools: [bookingTool],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
        },
        callbacks: {
          onopen: () => {
            if (!mountedRef.current) return;
            setStatus('connected');
            if (processorRef.current && sourceRef.current && inputContext) {
                processorRef.current.onaudioprocess = (e) => {
                  if (!mountedRef.current) return;
                  const inputData = e.inputBuffer.getChannelData(0);
                  const pcmBlob = createBlob(inputData, 16000);
                  sessionPromise.then((session) => {
                    if (mountedRef.current) session.sendRealtimeInput({ media: pcmBlob });
                  }).catch(() => {});
                };
                sourceRef.current.connect(processorRef.current);
                const muteNode = inputContext.createGain();
                muteNode.gain.value = 0;
                processorRef.current.connect(muteNode);
                muteNode.connect(inputContext.destination);
            }
          },
          onmessage: async (message: LiveServerMessage) => {
            if (!mountedRef.current) return;

            // Handle Function Calls (Visual Confirmation)
            if (message.toolCall) {
              for (const fc of message.toolCall.functionCalls) {
                if (fc.name === 'showBookingConfirmation') {
                  setLeadSummary(fc.args as unknown as LeadData);
                  // Return status to AI
                  sessionPromise.then((session) => {
                    session.sendToolResponse({
                      functionResponses: {
                        id: fc.id,
                        name: fc.name,
                        response: { result: "Confirmation card displayed to user." },
                      }
                    });
                  });
                }
              }
            }

            if (message.serverContent?.interrupted) {
                audioSourcesRef.current.forEach(source => { try { source.stop(); } catch (e) {} });
                audioSourcesRef.current.clear();
                nextStartTimeRef.current = 0;
                return;
            }

            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio && audioContextRef.current) {
                const ctx = audioContextRef.current;
                if (ctx.state === 'suspended') await ctx.resume();
                try {
                    const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
                    const source = ctx.createBufferSource();
                    source.buffer = audioBuffer;
                    source.connect(ctx.destination);
                    const now = ctx.currentTime;
                    let startTime = Math.max(now, nextStartTimeRef.current);
                    source.start(startTime);
                    nextStartTimeRef.current = startTime + audioBuffer.duration;
                    audioSourcesRef.current.add(source);
                    source.onended = () => { audioSourcesRef.current.delete(source); };
                } catch (err) {}
            }
          },
          onclose: () => { if (mountedRef.current && isOpen) setStatus('idle'); },
          onerror: () => { if (mountedRef.current) setStatus('error'); }
        }
      });
      sessionRef.current = sessionPromise;
    } catch (err) {
      if (mountedRef.current) setStatus('error');
    }
  };

  const stopSession = () => {
    releaseWakeLock();
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (sessionRef.current) {
       sessionRef.current.then((session: any) => {
           if(session && typeof session.close === 'function') session.close();
       }).catch(() => {});
       sessionRef.current = null;
    }
    audioSourcesRef.current.forEach(source => { try { source.stop(); } catch (e) {} });
    audioSourcesRef.current.clear();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (processorRef.current) processorRef.current.disconnect();
    if (sourceRef.current) sourceRef.current.disconnect();
    if (analyserRef.current) analyserRef.current.disconnect();
    if (inputAudioContextRef.current) inputAudioContextRef.current.close().catch(() => {});
    if (audioContextRef.current) audioContextRef.current.close().catch(() => {});
    nextStartTimeRef.current = 0;
  };

  // --- Confirmation Handlers ---
  const handleConfirm = () => {
    setIsSubmitted(true);
    // In a real app, this would send data to a backend
    setTimeout(() => {
        onClose();
    }, 3000);
  };

  const handleEdit = () => {
    setLeadSummary(null);
    // User can now speak to HALIMO to change details
  };

  const handleCancel = () => {
    setLeadSummary(null);
  };

  // --- Helpers ---
  function createBlob(data: Float32Array, sampleRate: number) {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
      const s = Math.max(-1, Math.min(1, data[i]));
      int16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return { data: encode(new Uint8Array(int16.buffer)), mimeType: `audio/pcm;rate=${sampleRate}` };
  }
  function encode(bytes: Uint8Array) {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  }
  function decode(base64: string) {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
    return bytes;
  }
  async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer, data.byteOffset, data.length / 2);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
    return buffer;
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
      
      <div className="relative w-full max-w-md bg-zinc-900 border border-orange-500/30 rounded-2xl shadow-2xl p-8 flex flex-col items-center overflow-hidden">
        {/* Progress Bar Top */}
        <div className="absolute top-0 left-0 w-full h-1 bg-zinc-800">
            <div 
                className="h-full bg-orange-500 transition-all duration-300" 
                style={{ width: leadSummary ? '100%' : '50%' }}
            />
        </div>

        {/* Header */}
        <div className="w-full flex justify-between items-center mb-8 relative z-10">
            <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-orange-500" />
                <span className="font-['Oswald'] font-bold uppercase text-white tracking-wide">HALIMO Assistant</span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-2 bg-zinc-800 rounded-full">
                <X className="w-5 h-5" />
            </button>
        </div>

        {/* Conditional View: Booking Review Card or Pulse Interface */}
        {leadSummary ? (
            <div className="w-full relative z-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {isSubmitted ? (
                    <div className="text-center py-10 space-y-4">
                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/50">
                            <CheckCircle2 className="w-10 h-10 text-green-500" />
                        </div>
                        <h3 className="text-2xl font-['Oswald'] font-bold text-white uppercase tracking-wider">Booking Received!</h3>
                        <p className="text-gray-400">Halimo has sent your details to the manager. See you soon at YABAA!</p>
                    </div>
                ) : (
                    <div className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-6 shadow-xl">
                        <div className="flex items-center gap-3 mb-6 border-b border-zinc-700 pb-4">
                            <ClipboardList className="w-6 h-6 text-orange-500" />
                            <h3 className="text-lg font-['Oswald'] font-bold text-white uppercase tracking-wider">Review Your Booking</h3>
                        </div>

                        <div className="space-y-4 mb-8">
                            {[
                                { label: 'Name', value: leadSummary.firstName },
                                { label: 'Fitness Goal', value: leadSummary.fitnessGoal },
                                { label: 'Level', value: leadSummary.experienceLevel },
                                { label: 'Visit Day', value: leadSummary.preferredDay },
                                { label: 'Preferred Time', value: leadSummary.preferredTime },
                            ].map((item, i) => (
                                <div key={i} className="flex justify-between items-center text-sm border-b border-zinc-800 pb-2">
                                    <span className="text-gray-500 uppercase font-bold text-[10px] tracking-widest">{item.label}</span>
                                    <span className="text-white font-medium">{item.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                            <button 
                                onClick={handleConfirm}
                                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                Confirm Booking
                            </button>
                            <div className="grid grid-cols-2 gap-3">
                                <button 
                                    onClick={handleEdit}
                                    className="py-2 bg-zinc-700 hover:bg-zinc-600 text-gray-200 text-xs font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all"
                                >
                                    <PencilLine className="w-3 h-3" />
                                    Edit
                                </button>
                                <button 
                                    onClick={handleCancel}
                                    className="py-2 bg-zinc-700 hover:bg-zinc-600 text-gray-200 text-xs font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all"
                                >
                                    <Trash2 className="w-3 h-3" />
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        ) : (
            <>
                <div className="relative w-40 h-40 flex items-center justify-center mb-8">
                    {status === 'connected' && (
                        <>
                            <div className="absolute inset-0 rounded-full border-2 border-orange-500/30 animate-ping opacity-75" style={{ animationDuration: '2s' }}></div>
                            <div className="absolute inset-2 rounded-full border border-orange-500/20 animate-ping opacity-75" style={{ animationDuration: '2.5s', animationDelay: '0.2s' }}></div>
                        </>
                    )}
                    <div 
                        className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                            status === 'connected' ? 'bg-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.4)]' : 'bg-zinc-800'
                        }`}
                        style={{ transform: status === 'connected' ? `scale(${1 + volumeLevel / 200})` : 'scale(1)' }}
                    >
                        {status === 'connecting' ? (
                            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <Mic className={`w-10 h-10 ${status === 'connected' ? 'text-white' : 'text-gray-500'}`} />
                        )}
                    </div>
                </div>

                <div className="text-center space-y-2 mb-8 relative z-10">
                    <h3 className="text-xl font-bold text-white uppercase tracking-wide">
                        {status === 'connecting' && "Connecting..."}
                        {status === 'connected' && "Halimo is Listening..."}
                        {status === 'idle' && "Ready"}
                        {status === 'error' && "Connection Failed"}
                    </h3>
                    <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                        <ShieldCheck className="w-3 h-3 text-green-500" />
                        <span>Session Active • Screen Kept Awake</span>
                    </div>
                </div>

                <div className="flex gap-4 relative z-10 w-full">
                    <button 
                        onClick={onClose}
                        className="w-full py-4 rounded-xl bg-red-600/20 text-red-500 border border-red-500/30 font-bold hover:bg-red-600 hover:text-white transition-all text-sm uppercase tracking-widest shadow-lg"
                    >
                        End Call
                    </button>
                </div>
            </>
        )}
      </div>
    </div>
  );
};

export default VoiceAssistantModal;