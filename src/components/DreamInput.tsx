"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type SpeechRecognitionConstructor = new () => SpeechRecognition;

type DreamInputProps = {
  value: string;
  onChange: (nextText: string) => void;
};

export function DreamInput({ value, onChange }: DreamInputProps) {
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const valueRef = useRef(value);
  const [isRecording, setIsRecording] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [speechHint, setSpeechHint] = useState("点击麦克风开始语音输入梦境。");

  const recognitionFactory = useMemo<SpeechRecognitionConstructor | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }

    const withWebkit = window as Window & {
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };

    return window.SpeechRecognition ?? withWebkit.webkitSpeechRecognition ?? null;
  }, []);

  useEffect(() => {
    setSpeechSupported(Boolean(recognitionFactory));
  }, [recognitionFactory]);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const startVoiceDictation = () => {
    if (!recognitionFactory) {
      setSpeechHint(
        "当前浏览器不支持语音输入。你仍可以手动输入梦境内容。",
      );
      return;
    }

    const recognition = new recognitionFactory();
    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsRecording(true);
      setSpeechHint("正在聆听...请自然描述你的梦。");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim() ?? "";
      if (!transcript) {
        return;
      }
      const currentValue = valueRef.current;
      onChange(currentValue ? `${currentValue} ${transcript}` : transcript);
      setSpeechHint("已记录。可再次点击麦克风继续补充。");
    };

    recognition.onerror = () => {
      setSpeechHint("语音识别失败，请重试或改用手动输入。");
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
  };

  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">梦境细节</h2>
        <button
          type="button"
          onClick={startVoiceDictation}
          disabled={!speechSupported || isRecording}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
            !speechSupported
              ? "cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500"
              : isRecording
                ? "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200"
                : "bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/70"
          }`}
        >
          {isRecording ? "正在聆听..." : "使用麦克风"}
        </button>
      </div>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={8}
        placeholder="例如：我走在一条看不到尽头的走廊里，后来发现一扇漂浮在水面的门……"
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500 dark:focus:ring-blue-900/50"
      />

      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{speechHint}</p>
    </section>
  );
}
