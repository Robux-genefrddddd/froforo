import { useState, useRef, useEffect } from "react";
import { Send, Paperclip, Smile, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface InputAreaProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export default function InputArea({
  value,
  onChange,
  onSend,
  disabled = false,
  isLoading = false,
}: InputAreaProps) {
  const { user } = useAuth();
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [value]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 lg:left-[280px] border-t px-3 py-3 sm:px-4"
      style={{
        backgroundColor: "#000000",
        borderColor: "rgba(26, 26, 26, 0.5)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        <div
          className={`transition-all duration-300 ${
            isFocused ? "shadow-sm" : "shadow-xs"
          }`}
          style={{
            backgroundColor: "#0D0D0D",
            border: "1px solid rgba(42, 42, 42, 0.6)",
            borderRadius: "16px",
            boxShadow: isFocused
              ? "0 0 12px rgba(10, 132, 255, 0.2)"
              : "0 2px 8px rgba(0, 0, 0, 0.2)",
          }}
        >
          <div className="flex items-center gap-2 px-4 py-2.5">
            {/* Left Icons */}
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                className="p-1.5 hover:bg-white/5 rounded-md transition-colors duration-200 text-gray-500 hover:text-gray-400"
                title="Attach file"
                type="button"
              >
                <Paperclip size={16} />
              </button>

              <button
                className="p-1.5 hover:bg-white/5 rounded-md transition-colors duration-200 text-gray-500 hover:text-gray-400"
                title="Add emoji"
                type="button"
              >
                <Smile size={16} />
              </button>
            </div>

            {/* Textarea */}
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Message..."
              className="flex-1 bg-transparent text-white focus:outline-none resize-none text-sm"
              style={{
                color: "#CCCCCC",
                lineHeight: "1.4",
                minHeight: "20px",
              }}
              rows={1}
            />

            {/* Send Button with Avatar */}
            <button
              onClick={onSend}
              disabled={!value.trim() || disabled || isLoading}
              className="flex-shrink-0 relative p-0.5 rounded-full transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                backgroundColor:
                  !value.trim() || disabled || isLoading
                    ? "rgba(10, 132, 255, 0.15)"
                    : "rgba(10, 132, 255, 0.25)",
                boxShadow:
                  !value.trim() || disabled || isLoading
                    ? "none"
                    : "0 0 8px rgba(10, 132, 255, 0.2)",
              }}
              onMouseEnter={(e) => {
                if (!(!value.trim() || disabled || isLoading)) {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 12px rgba(10, 132, 255, 0.3)";
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "rgba(10, 132, 255, 0.35)";
                }
              }}
              onMouseLeave={(e) => {
                if (!(!value.trim() || disabled || isLoading)) {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 8px rgba(10, 132, 255, 0.2)";
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "rgba(10, 132, 255, 0.25)";
                }
              }}
              title="Send message"
            >
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm bg-blue-600 relative group overflow-hidden">
                {user?.avatarType === "image" || user?.avatarType === "url" ? (
                  <img
                    src={user.avatar}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  user?.avatar || "👤"
                )}
                <div
                  className="absolute inset-0 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    backgroundColor: "rgba(10, 132, 255, 0.3)",
                  }}
                >
                  <ArrowRight size={14} style={{ color: "#FFFFFF" }} />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
