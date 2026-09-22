import React from "react";
import {
  Smartphone,
  Layers,
  Database,
  Cloud,
  ShoppingBag,
  Activity,
  Landmark,
  GraduationCap,
  Compass,
  Cpu,
  Rocket,
  Mail,
  Calendar,
  FileText,
  ReceiptText,
  PlayCircle,
  Sparkles,
  LucideProps,
} from "lucide-react";

interface DynamicIconProps extends LucideProps {
  name: string;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, size = 22, className = "", ...props }) => {
  const normalized = (name || "").toLowerCase().trim();

  switch (normalized) {
    // =========================================================================
    // Real Technology Logos with Natural Brand Colors (Devicon / Official SVGs)
    // =========================================================================
    case "android":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#3DDC84"
            d="M17.523 15.3414c-.5511 0-.998-.4468-.998-.998 0-.5512.4469-.998.998-.998.5512 0 .998.4468.998.998 0 .5512-.4468.998-.998.998m-11.046 0c-.5512 0-.998-.4468-.998-.998 0-.5512.4468-.998.998-.998.5512 0 .998.4468.998.998 0 .5512-.4468.998-.998.998m11.4045-6.02l1.997-3.459a.416.416 0 00-.152-.567.416.416 0 00-.568.152l-2.023 3.504a11.238 11.238 0 00-5.135-1.229c-1.849 0-3.585.441-5.135 1.229L4.84 5.4474a.416.416 0 00-.568-.152.416.416 0 00-.152.567l1.997 3.459A11.399 11.399 0 001 17.654h22c0-3.535-1.606-6.697-4.1185-8.3326"
          />
        </svg>
      );

    case "kotlin":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="kotlin-grad" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7F52FF" />
              <stop offset="45%" stopColor="#C711E1" />
              <stop offset="100%" stopColor="#E44857" />
            </linearGradient>
          </defs>
          <path fill="url(#kotlin-grad)" d="M24 24H0V0h24L12 12Z" />
        </svg>
      );

    case "flutter":
      return (
        <svg
          viewBox="0 0 128 128"
          width={size}
          height={size}
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path fill="#3FB6D3" d="M12.3 64.2L76.3 0h39.4L32.1 83.6zM76.3 128h39.4L81.6 93.9l34.1-34.8H76.3L42.2 93.5z" />
          <path fill="#27AACD" d="M81.6 93.9l-20-20-19.4 19.6 19.4 19.6z" />
          <path fill="#19599A" d="M115.7 128L81.6 93.9l-20 19.2L76.3 128z" />
          <defs>
            <linearGradient id="flutter-grad" gradientUnits="userSpaceOnUse" x1="59.365" y1="116.36" x2="86.825" y2="99.399">
              <stop offset="0" stopColor="#1b4e94" />
              <stop offset=".63" stopColor="#1a5497" />
              <stop offset="1" stopColor="#195a9b" />
            </linearGradient>
          </defs>
          <path fill="url(#flutter-grad)" d="M61.6 113.1l30.8-8.4-10.8-10.8z" />
        </svg>
      );

    case "apple":
    case "ios":
      return (
        <svg
          viewBox="0 0 128 128"
          width={size}
          height={size}
          className={className}
          fill="#111827"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M97.905 67.885c.174 18.8 16.494 25.057 16.674 25.137-.138.44-2.607 8.916-8.597 17.669-5.178 7.568-10.553 15.108-19.018 15.266-8.318.152-10.993-4.934-20.504-4.934-9.508 0-12.479 4.776-20.354 5.086-8.172.31-14.395-8.185-19.616-15.724C15.822 94.961 7.669 66.8 18.616 47.791c5.438-9.44 15.158-15.417 25.707-15.571 8.024-.153 15.598 5.398 20.503 5.398 4.902 0 14.106-6.676 23.782-5.696 4.051.169 15.421 1.636 22.722 12.324-.587.365-13.566 7.921-13.425 23.639M82.272 21.719c4.338-5.251 7.258-12.563 6.462-19.836-6.254.251-13.816 4.167-18.301 9.416-4.02 4.647-7.54 12.087-6.591 19.216 6.971.54 14.091-3.542 18.43-8.796" />
        </svg>
      );

    case "api":
    case "rest api":
    case "rest apis":
      return (
        <svg
          viewBox="0 0 128 128"
          width={size}
          height={size}
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="64" cy="64" r="62" fill="#FF6C37" />
          <path
            fill="#FFFFFF"
            d="M93.8 38.6c-4.2 0-11.2 4.8-28.1 21.7l.1.1-.2 0-6.4 6.3a1 1 0 0 0 .9 1.8l10.9-2.3.1-.2.2.3-3.7 3.7h-.2L45.4 92.2l7.1 6.8a1.3 1.3 0 0 0 1.5.1 1.3 1.3 0 0 0 .6-1.4l-1-4.5.1-.6a117.3 117.3 0 0 0 26.7-17.6l-4.5-4.5.1 0-2.7-2.7.2-.2.2.2-.1.1 7.1 7.3c13.7-13 23.4-23.4 20.9-30.4a3.8 3.8 0 0 0-1.1-2.2l-.5-.3-.2-.3-.1.1a3.8 3.8 0 0 0-.6-.3l.3-.3c-1.8-1.6-3.3-2.9-5.5-2.9zM45.3 92.2l-5.2 5.2a1 1 0 0 0-.5 1.1 1 1 0 0 0 .9.8l12.7.9-7.9-8z"
          />
        </svg>
      );

    case "nodedotjs":
    case "node":
    case "node.js":
      return (
        <svg
          viewBox="0 0 128 128"
          width={size}
          height={size}
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#5FA04E"
            d="M64 0L6.7 33.1v66.2L64 132.4l57.3-33.1V33.1L64 0zm0 13.9l46.2 26.7v53.4L64 120.7 17.8 94V40.6L64 13.9z"
          />
          <path
            fill="#333333"
            d="M64 25.6L24.3 48.5v45.8L64 117.2l39.7-22.9V48.5L64 25.6z"
          />
          <path
            fill="#5FA04E"
            d="M64 36.8L34.1 54.1v34.6L64 106l29.9-17.3V54.1L64 36.8zm0 10.3l21 12.1v24.2L64 95.5 43 83.4V59.2L64 47.1z"
          />
        </svg>
      );

    case "postgresql":
    case "postgres":
    case "sql":
      return (
        <svg
          viewBox="0 0 128 128"
          width={size}
          height={size}
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#336791"
            d="M93.809 92.112c.785-6.533.55-7.492 5.416-6.433l1.235.108c3.742.17 8.637-.602 11.087-3.92 2.68-3.633 2.05-8.43 2.05-12.784 0-11.832-6.195-23.77-13.882-32.062-9.45-10.193-21.65-17.702-34.98-21.609-12.22-3.582-26.31-.692-36.216 7.378-6.142 5.006-10.749 12.025-13.23 19.648-2.613 8.026-2.585 16.924.316 24.877 2.802 7.683 8.448 13.916 14.808 19.043 5.404 4.357 11.516 7.915 17.659 11.199 4.795 2.563 9.774 4.804 14.86 6.814 1.83.724 3.738 1.157 5.714 1.082 1.488-.057 2.894-.78 4.195-1.455 2.946-1.53 5.787-3.266 8.528-5.143l1.96-1.344.75-.487c.758-.518 1.393-.974 1.957-1.399l1.109-.817.574-.423c1.782-1.325 3.324-2.825 4.67-4.526 1.44-1.82 2.766-3.87 1.284-4.79"
          />
          <path
            fill="#FFFFFF"
            d="M68.5 45.2c-3.1 0-5.8 2.2-6.4 5.3-.2.8.4 1.6 1.2 1.8.8.2 1.6-.4 1.8-1.2.4-1.9 2-3.2 3.9-3.2 2.2 0 4 1.8 4 4 0 2.2-1.8 4-4 4h-2c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5h2c3.9 0 7-3.1 7-7s-3.4-7.9-7.5-7.9z"
          />
        </svg>
      );

    case "supabase":
      return (
        <svg
          viewBox="0 0 128 128"
          width={size}
          height={size}
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="supabase-bolt" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3ECF8E" />
              <stop offset="100%" stopColor="#249666" />
            </linearGradient>
          </defs>
          <path
            fill="url(#supabase-bolt)"
            d="M112.5 50.4H65.8V2.5c0-1.8-2.2-2.7-3.4-1.3L4.2 75.3c-1.4 1.8-.1 4.5 2.1 4.5h46.7v47.9c0 1.8 2.2 2.7 3.4 1.3l58.2-74.1c1.4-1.8.1-4.5-2.1-4.5z"
          />
        </svg>
      );

    case "docker":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#2496ED"
            d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186h-2.12a.186.186 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m21.804 1.876c-.35-.23-.83-.343-1.423-.343-.455 0-.96.07-1.503.207a5.774 5.774 0 01-.734.133c-.114.01-.22-.057-.252-.168-.53-1.848-2.227-3.155-4.225-3.155H1.472a.66.66 0 00-.658.658c0 3.528 1.157 6.643 3.442 9.263 2.126 2.438 4.887 3.738 8.212 3.867 7.07.276 11.458-4.47 11.536-4.558.267-.294.27-.723.007-1.02-.007-.007-.087-.09-.207-.184"
          />
        </svg>
      );

    case "firebase":
      return (
        <svg
          viewBox="0 0 128 128"
          width={size}
          height={size}
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path fill="#FFA000" d="M17.474 103.276L33.229 2.462a2.91 2.91 0 015.44-.924l16.294 30.648z" />
          <path fill="#F57C00" d="M69.827 50.844L54.963 22.186a2.91 2.91 0 00-5.184 0L17.474 103.276l52.353-52.432z" />
          <path fill="#FFCA28" d="M110.526 103.276L95.539 34.618a2.91 2.91 0 00-5.44-.924L17.474 103.276l46.526 26.262a2.91 2.91 0 002.827 0l43.699-26.262z" />
        </svg>
      );

    case "server":
    case "custom vps":
    case "vps":
    case "linux":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="3" width="20" height="7" rx="2" fill="#0F172A" />
          <rect x="2" y="14" width="20" height="7" rx="2" fill="#0F172A" />
          <circle cx="6" cy="6.5" r="1.3" fill="#10B981" />
          <circle cx="9.5" cy="6.5" r="1.3" fill="#38BDF8" />
          <path d="M15 6.5h3" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="6" cy="17.5" r="1.3" fill="#10B981" />
          <circle cx="9.5" cy="17.5" r="1.3" fill="#F59E0B" />
          <path d="M15 17.5h3" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "bot":
    case "ai agents":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="ai-agent-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10A37F" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <path
            fill="url(#ai-agent-grad)"
            d="M12 2a1 1 0 0 1 1 1v1.07A8.001 8.001 0 0 1 20 12v3a3 3 0 0 1-3 3h-1v2a1 1 0 0 1-1.707.707L11.586 18H8a3 3 0 0 1-3-3v-3a8.001 8.001 0 0 1 7-7.93V3a1 1 0 0 1 1-1zm-4 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"
          />
        </svg>
      );

    case "brain":
    case "prompt engineering":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="prompt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <path
            fill="url(#prompt-grad)"
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
          />
        </svg>
      );

    // =========================================================================
    // Socials with Brand Colors
    // =========================================================================
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="#0A66C2"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0 0-3.34 1.67 1.67 0 0 0 0 3.34m1.4 9.74v-8.37H5.06v8.37h2.8z" />
        </svg>
      );

    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="currentColor"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );

    case "twitter":
    case "x":
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="currentColor"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );

    // =========================================================================
    // General Tags & Core Hardware / Architecture
    // =========================================================================
    case "smartphone":
      return <Smartphone size={size} className={className} {...props} />;
    case "database":
      return <Database size={size} className={className} {...props} />;
    case "cloud":
      return <Cloud size={size} className={className} {...props} />;
    case "layers":
      return <Layers size={size} className={className} {...props} />;

    // =========================================================================
    // Industries
    // =========================================================================
    case "ecommerce":
    case "e-commerce & retail":
      return <ShoppingBag size={size} className={className} {...props} />;
    case "health":
    case "health & fitness":
      return <Activity size={size} className={className} {...props} />;
    case "pos":
    case "accounting":
    case "accounting & pos softwares":
      return <ReceiptText size={size} className={className} {...props} />;
    case "video":
    case "streaming":
    case "video streaming & entertainment":
    case "entertainment":
      return <PlayCircle size={size} className={className} {...props} />;
    case "fintech":
    case "fintech & banking":
      return <Landmark size={size} className={className} {...props} />;
    case "edtech":
      return <GraduationCap size={size} className={className} {...props} />;

    // =========================================================================
    // Process & Actions
    // =========================================================================
    case "strategy":
    case "architecture":
    case "step 1":
      return <Compass size={size} className={className} {...props} />;
    case "design":
    case "build":
    case "step 2":
      return <Cpu size={size} className={className} {...props} />;
    case "testing":
    case "polish":
    case "deployment":
    case "step 3":
      return <Rocket size={size} className={className} {...props} />;

    // =========================================================================
    // UI Utilities & Fallbacks
    // =========================================================================
    case "mail":
      return <Mail size={size} className={className} {...props} />;
    case "calendar":
      return <Calendar size={size} className={className} {...props} />;
    case "resume":
      return <FileText size={size} className={className} {...props} />;

    default:
      return <Sparkles size={size} className={className} {...props} />;
  }
};

export default DynamicIcon;
