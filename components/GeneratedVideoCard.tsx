import React, { useState, useRef } from 'react';
import { GeneratedVideo } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import PlayIcon from './icons/PlayIcon';
import DownloadIcon from './icons/DownloadIcon';
import SpeakerIcon from './icons/SpeakerIcon';

interface GeneratedVideoCardProps {
  video: GeneratedVideo;
}

// --- Audio Decoding Helpers (from @google/genai guidelines) ---
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
// --- End Audio Helpers ---

const VideoPlayerModal: React.FC<{ videoUrl: string, onClose: () => void }> = ({ videoUrl, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50" onClick={onClose}>
        <div className="relative" onClick={e => e.stopPropagation()}>
            <video src={videoUrl} controls autoPlay className="max-w-[30vw] max-h-[85vh] rounded-lg shadow-2xl" />
            <button onClick={onClose} className="absolute -top-3 -right-3 bg-white text-black rounded-full h-8 w-8 text-xl font-bold flex items-center justify-center">&times;</button>
        </div>
    </div>
);


const GeneratedVideoCard: React.FC<GeneratedVideoCardProps> = ({ video: initialVideo }) => {
  const [video, setVideo] = useState(initialVideo);
  const [showHooks, setShowHooks] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  const mockHooks = [
    "Bạn sẽ không tin món đồ Shopee này làm được gì đâu!",
    "TikTok khiến tôi phải mua nó, và đây là lý do...",
    "Dừng lại ngay nếu bạn muốn giải quyết [vấn đề]!",
  ];
  
  const playVoiceover = async () => {
    if (video.voiceOver?.audioData) {
        try {
            if (!audioContextRef.current) {
                // @ts-ignore
                audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 24000 });
            }
            const ctx = audioContextRef.current;
            const decodedData = decode(video.voiceOver.audioData);
            const audioBuffer = await decodeAudioData(decodedData, ctx, 24000, 1);
            const source = ctx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(ctx.destination);
            source.start();
        } catch (error) {
            console.error("Error playing audio:", error);
            alert("Could not play audio. See console for details.");
        }
    }
  }

  return (
    <Card>
        {isPlayingVideo && video.videoUrl && <VideoPlayerModal videoUrl={video.videoUrl} onClose={() => setIsPlayingVideo(false)} />}
      <div className="relative mb-4">
        <img src={video.thumbnailUrl} alt="Generated Ad Visual" className="w-full aspect-[9/16] object-cover rounded-lg" />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <button onClick={() => video.videoUrl && setIsPlayingVideo(true)} className="bg-white/20 backdrop-blur-sm text-white rounded-full p-4 hover:bg-white/40 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled={!video.videoUrl}>
                <PlayIcon />
            </button>
        </div>
      </div>
      
      <div>
        <h4 className="font-bold text-primary text-sm">Kịch bản AI:</h4>
        <div className="text-text-secondary text-sm space-y-1 mt-1 p-2 bg-slate-100 rounded-md">
            <p><strong>Mồi câu:</strong> {video.script.hook}</p>
            <p><strong>Chính:</strong> {video.script.main}</p>
            <p><strong>Kêu gọi:</strong> {video.script.cta}</p>
        </div>
        <Button onClick={() => setShowHooks(!showHooks)} size="sm" variant="secondary" className="w-full mt-2 text-xs">
          {showHooks ? 'Ẩn' : 'Tạo'} Biến thể Mồi câu
        </Button>
        {showHooks && (
          <div className="mt-2 p-2 bg-slate-100 rounded-md space-y-1">
            {mockHooks.map((hook, i) => (
              <p key={i} className="text-xs text-text-secondary border-b border-slate-200 pb-1 last:border-b-0">
                <strong>Lựa chọn {i+1}:</strong> {hook}
              </p>
            ))}
          </div>
        )}
      </div>
      
      <div className="mt-4 pt-4 border-t border-slate-200">
        <h4 className="font-bold text-primary text-sm mb-2">Giọng đọc AI:</h4>
        {video.voiceOver ? (
            <div className="flex items-center justify-between bg-slate-100 p-2 rounded-lg">
                <span className="text-sm text-text-primary">Giọng đọc: <span className="font-bold text-accent">{video.voiceOver.voice}</span></span>
                <button onClick={playVoiceover} className="p-2 rounded-full bg-primary text-white hover:bg-orange-600">
                    <SpeakerIcon />
                </button>
            </div>
        ) : (
             <div className="text-center text-sm text-text-secondary">Chưa có giọng đọc.</div>
        )}
      </div>

      <div className="flex space-x-2 mt-auto pt-4 mt-4">
        <a href={video.videoUrl} download={`${video.script.main.slice(0, 20)}.mp4`} className="w-full">
            <Button size="sm" variant="secondary" className="w-full flex items-center justify-center gap-2" disabled={!video.videoUrl}>
                <DownloadIcon />
                Tải xuống
            </Button>
        </a>
        <Button size="sm" variant="primary" className="w-full" disabled={!video.videoUrl}>Đẩy lên TikTok</Button>
      </div>
    </Card>
  );
};

export default GeneratedVideoCard;