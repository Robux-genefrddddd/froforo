import { useState } from "react";
import {
  Plus,
  LogOut,
  Trash2,
  Clock,
  UserCircle,
  Edit2,
  Check,
  X,
  Settings,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import AvatarModal from "./AvatarModal";

interface Conversation {
  id: string;
  title: string;
  timestamp: Date;
}

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  onDeleteConversation: (id: string) => void;
  onRenameConversation: (id: string, newTitle: string) => void;
}

export default function Sidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
  onRenameConversation,
}: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/register");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const formatTimestamp = (date: Date): string => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div
      className="hidden lg:flex w-[280px] h-screen flex-col border-r shadow-2xl"
      style={{
        backgroundColor: "#101010",
        borderColor: "#1A1A1A",
      }}
    >
      {/* Header Section - User Profile */}
      <div className="px-6 py-6 border-b" style={{ borderColor: "#1A1A1A" }}>
        <button
          onClick={() => setShowAvatarModal(true)}
          className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-all duration-200 group"
          title="Click to customize avatar"
        >
          {/* Avatar */}
          <div
            className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl transition-transform group-hover:scale-105 relative overflow-hidden"
            style={{
              backgroundColor: "#1A1A1A",
              border: "1.5px solid rgba(10, 132, 255, 0.4)",
            }}
          >
            {user?.avatarType === "image" || user?.avatarType === "url" ? (
              <img
                src={user.avatar}
                alt="avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              user?.avatar || "👤"
            )}
          </div>

          {/* User Info */}
          <div className="flex-1 min-w-0 text-left">
            <div className="flex items-center gap-1.5">
              <p
                className="text-xs font-semibold truncate"
                style={{ color: "#FFFFFF" }}
              >
                {user?.name || "User"}
              </p>
              <span
                className="text-xs font-medium flex-shrink-0 px-1 py-0.5 rounded"
                style={{
                  backgroundColor: "rgba(10, 132, 255, 0.12)",
                  color: "#0A84FF",
                }}
              >
                {Math.round(
                  ((user?.messageCount || 0) /
                    (user?.messageLimit ||
                      (user?.plan === "Gratuit" ? 10 : 1000))) *
                    100,
                )}
                %
              </span>
            </div>
            <p className="text-xs" style={{ color: "#555555" }}>
              {user?.email || "Account"}
            </p>
          </div>
        </button>

        {/* New Conversation Button */}
        <button
          onClick={onNewConversation}
          className="w-full mt-3 flex items-center justify-center gap-2 px-3 py-2.5 text-xs rounded-lg transition-all duration-200 font-medium group hover:gap-3"
          style={{
            backgroundColor: "rgba(10, 132, 255, 0.1)",
            color: "#0A84FF",
            border: "1px solid rgba(10, 132, 255, 0.2)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor =
              "rgba(10, 132, 255, 0.15)";
            (e.currentTarget as HTMLElement).style.borderColor =
              "rgba(10, 132, 255, 0.4)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor =
              "rgba(10, 132, 255, 0.1)";
            (e.currentTarget as HTMLElement).style.borderColor =
              "rgba(10, 132, 255, 0.2)";
          }}
        >
          <Plus size={16} />
          Nouvelle Conversation
        </button>
      </div>

      {/* Middle Section - Conversations List */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <h3
          className="text-xs font-semibold uppercase tracking-wider px-2 mb-3"
          style={{ color: "#666666" }}
        >
          Conversations
        </h3>
        <div className="space-y-2">
          {conversations.length > 0 ? (
            conversations.map((conv) => (
              <div key={conv.id}>
                {editingId === conv.id ? (
                  <div
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg"
                    style={{ backgroundColor: "rgba(10, 132, 255, 0.1)" }}
                  >
                    <input
                      type="text"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          if (editingTitle.trim()) {
                            onRenameConversation(conv.id, editingTitle);
                          }
                          setEditingId(null);
                        } else if (e.key === "Escape") {
                          setEditingId(null);
                        }
                      }}
                      autoFocus
                      className="flex-1 px-2 py-1 rounded text-sm bg-black/30 border border-blue-500"
                      style={{ color: "#FFFFFF" }}
                    />
                    <button
                      onClick={() => {
                        if (editingTitle.trim()) {
                          onRenameConversation(conv.id, editingTitle);
                        }
                        setEditingId(null);
                      }}
                      className="p-1 rounded hover:bg-blue-500/20"
                      style={{ color: "#0A84FF" }}
                    >
                      <Check size={16} />
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="p-1 rounded hover:bg-red-500/20"
                      style={{ color: "#EF4444" }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div
                    className="group relative flex items-start gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200"
                    style={
                      activeConversationId === conv.id
                        ? {
                            backgroundColor: "rgba(10, 132, 255, 0.15)",
                            border: "1px solid #0A84FF",
                            boxShadow: "0 0 12px rgba(10, 132, 255, 0.2)",
                          }
                        : {
                            border: "1px solid transparent",
                          }
                    }
                    onClick={() => onSelectConversation(conv.id)}
                  >
                    <Clock
                      size={16}
                      className="flex-shrink-0 mt-1"
                      style={{
                        color:
                          activeConversationId === conv.id
                            ? "#0A84FF"
                            : "#666666",
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm truncate font-medium"
                        style={{ color: "#FFFFFF" }}
                      >
                        {conv.title}
                      </p>
                      <p className="text-xs" style={{ color: "#666666" }}>
                        {formatTimestamp(conv.timestamp)}
                      </p>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingId(conv.id);
                          setEditingTitle(conv.title);
                        }}
                        className="p-1 rounded-md"
                        title="Rename conversation"
                        style={{
                          backgroundColor: "rgba(59, 130, 246, 0.1)",
                          color: "#3B82F6",
                        }}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteConversation(conv.id);
                        }}
                        className="p-1 rounded-md"
                        title="Delete conversation"
                        style={{
                          backgroundColor: "rgba(239, 68, 68, 0.1)",
                          color: "#EF4444",
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="text-sm px-2" style={{ color: "#666666" }}>
              No conversations yet
            </p>
          )}
        </div>
      </div>

      {/* Bottom Section - Plan & Logout */}
      <div className="px-4 py-4 border-t" style={{ borderColor: "#1A1A1A" }}>
        {/* Plan Badge */}
        <div
          className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium mb-3"
          style={{
            backgroundColor: "rgba(10, 132, 255, 0.1)",
            color: "#0A84FF",
            border: "1px solid rgba(10, 132, 255, 0.2)",
          }}
        >
          {user?.plan || "Gratuit"}
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 text-xs font-medium group hover:gap-3"
          style={{
            color: "#666666",
            backgroundColor: "transparent",
            border: "1px solid rgba(255, 255, 255, 0.05)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor =
              "rgba(255, 255, 255, 0.03)";
            (e.currentTarget as HTMLElement).style.color = "#999999";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor =
              "transparent";
            (e.currentTarget as HTMLElement).style.color = "#666666";
          }}
        >
          <LogOut size={16} />
          <span>Déconnexion</span>
        </button>
      </div>

      {/* Avatar Modal */}
      <AvatarModal
        isOpen={showAvatarModal}
        onClose={() => setShowAvatarModal(false)}
      />
    </div>
  );
}
