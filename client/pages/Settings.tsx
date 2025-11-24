import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, LogOut, Zap, Copy, Check } from "lucide-react";
import LicenseDialog from "@/components/LicenseDialog";
import { copyToClipboard } from "@/lib/codeDisplay";

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [licenseDialogOpen, setLicenseDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleCopyLicenseKey = async () => {
    if (user?.licenseKey) {
      const success = await copyToClipboard(user.licenseKey);
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case "Plus":
        return "#FF9500";
      case "Entreprise":
        return "#34C759";
      case "Pro":
        return "#FF9500";
      case "Classic":
        return "#34C759";
      default:
        return "#0A84FF";
    }
  };

  const getPlanDescription = (plan: string) => {
    switch (plan) {
      case "Gratuit":
        return "100 messages per month";
      case "Plus":
      case "Classic":
        return "10,000 messages per month";
      case "Entreprise":
      case "Pro":
        return "Unlimited messages";
      default:
        return "Unknown plan";
    }
  };

  const getPlanMessageLimit = (plan: string): number => {
    switch (plan) {
      case "Gratuit":
        return 100;
      case "Plus":
        return 5000;
      case "Entreprise":
        return 100000;
      default:
        return 100;
    }
  };

  const messageLimit =
    user?.messageLimit || getPlanMessageLimit(user?.plan || "Gratuit");
  const messagePercentage = Math.min(
    ((user?.messageCount || 0) / messageLimit) * 100,
    100,
  );

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      {/* Header */}
      <div
        className="border-b px-6 py-3 flex items-center justify-between"
        style={{
          backgroundColor: "#000000",
          borderColor: "rgba(26, 26, 26, 0.5)",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="p-1.5 hover:bg-white/5 rounded-lg transition-colors"
            title="Back to chat"
          >
            <ArrowLeft size={18} color="#FFFFFF" />
          </button>
          <h1 className="text-lg font-semibold" style={{ color: "#FFFFFF" }}>
            Settings
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium text-xs transition-all"
          style={{
            backgroundColor: "transparent",
            color: "#666666",
            border: "1px solid rgba(102, 102, 102, 0.3)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor =
              "rgba(239, 68, 68, 0.1)";
            (e.currentTarget as HTMLElement).style.color = "#FF6B6B";
            (e.currentTarget as HTMLElement).style.borderColor =
              "rgba(239, 68, 68, 0.3)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor =
              "transparent";
            (e.currentTarget as HTMLElement).style.color = "#666666";
            (e.currentTarget as HTMLElement).style.borderColor =
              "rgba(102, 102, 102, 0.3)";
          }}
        >
          <LogOut size={14} />
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <div className="max-w-lg mx-auto space-y-4">
          {/* Account Card */}
          <div
            className="rounded-lg p-4 border"
            style={{
              backgroundColor: "#0D0D0D",
              borderColor: "rgba(26, 26, 26, 0.8)",
            }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p
                  className="text-xs font-medium mb-1"
                  style={{ color: "#666666" }}
                >
                  Name
                </p>
                <p
                  className="text-sm font-semibold truncate"
                  style={{ color: "#FFFFFF" }}
                >
                  {user?.name || "—"}
                </p>
              </div>
              <div>
                <p
                  className="text-xs font-medium mb-1"
                  style={{ color: "#666666" }}
                >
                  Email
                </p>
                <p
                  className="text-xs font-semibold truncate"
                  style={{ color: "#AAAAAA" }}
                >
                  {user?.email}
                </p>
              </div>
            </div>
          </div>

          {/* Plan Card */}
          <div
            className="rounded-lg p-4 border"
            style={{
              backgroundColor: "rgba(10, 132, 255, 0.08)",
              borderColor: getPlanColor(user?.plan || ""),
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p
                  className="text-xs font-medium mb-1"
                  style={{ color: "#888888" }}
                >
                  Plan
                </p>
                <h3
                  className="text-base font-bold"
                  style={{ color: getPlanColor(user?.plan || "") }}
                >
                  {user?.plan || "Unknown"}
                </h3>
              </div>
            </div>
            <p className="text-xs mb-3" style={{ color: "#888888" }}>
              {getPlanDescription(user?.plan || "")}
            </p>

            {/* Usage Bar */}
            <div
              className="pt-3 border-t"
              style={{ borderColor: "rgba(255,255,255,0.05)" }}
            >
              <p
                className="text-xs font-medium mb-2"
                style={{ color: "#FFFFFF" }}
              >
                {user?.messageCount || 0} / {messageLimit} messages
              </p>
              <div className="w-full bg-gray-800/50 rounded-full h-1.5">
                <div
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: `${messagePercentage}%`,
                    backgroundColor:
                      messagePercentage > 80 ? "#FF6B6B" : "#0A84FF",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Upgrade Button */}
          {user?.plan === "Gratuit" && (
            <button
              onClick={() => setLicenseDialogOpen(true)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium text-sm transition-all border"
              style={{
                backgroundColor: "rgba(10, 132, 255, 0.12)",
                color: "#0A84FF",
                borderColor: "rgba(10, 132, 255, 0.3)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  "rgba(10, 132, 255, 0.2)";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(10, 132, 255, 0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  "rgba(10, 132, 255, 0.12)";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(10, 132, 255, 0.3)";
              }}
            >
              <Zap size={16} />
              Upgrade Plan
            </button>
          )}

          {/* License Information */}
          {user?.licenseKey && (
            <div
              className="rounded-lg p-4 border"
              style={{
                backgroundColor: "#0D0D0D",
                borderColor: "rgba(26, 26, 26, 0.8)",
              }}
            >
              <p
                className="text-xs font-medium mb-2"
                style={{ color: "#666666" }}
              >
                License Key
              </p>
              <div className="flex items-center gap-2">
                <code
                  className="flex-1 px-3 py-2 rounded text-xs"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    color: "#0A84FF",
                    wordBreak: "break-all",
                  }}
                >
                  {user.licenseKey}
                </code>
                <button
                  onClick={handleCopyLicenseKey}
                  className="p-2 hover:bg-white/5 rounded transition-colors flex-shrink-0"
                >
                  {copied ? (
                    <Check size={16} style={{ color: "#34C759" }} />
                  ) : (
                    <Copy size={16} style={{ color: "#666666" }} />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* License Dialog */}
      <LicenseDialog
        isOpen={licenseDialogOpen}
        onClose={() => setLicenseDialogOpen(false)}
      />
    </div>
  );
}
