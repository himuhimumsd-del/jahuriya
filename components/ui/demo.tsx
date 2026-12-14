import React from "react";
import Skiper39 from "@/components/ui/skiper39";
import { CloudShader } from "@/components/ui/cloud-shader";
import { LiquidNavbar, NimbusIcons } from "@/components/ui/liquid-glass-navbar";

export function Skiper39Demo() {
  return (
    <div className="relative h-screen w-full">
      <Skiper39 />
    </div>
  );
}

export function CloudShaderDemo() {
  return (
    <div className="w-full h-screen">
      <CloudShader className="h-full w-full" />
    </div>
  );
}

export function LiquidNavbarDemo() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        padding: "0 16px",
        background: "#DCEBF5",
      }}
    >
      <LiquidNavbar
        tone="light"
        defaultActive={0}
        sound={false}
        items={[
          { label: "Explore", icon: NimbusIcons.globe, fx: "spin" },
          { label: "Chats", icon: NimbusIcons.home, fx: "glow" },
          { label: "Hide", icon: NimbusIcons.drop, fx: "drop" },
          { label: "Profile", icon: NimbusIcons.user, fx: "wave" },
        ]}
      />
    </div>
  );
}

export default LiquidNavbarDemo;
