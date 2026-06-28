import React from "react";
import { Link } from "wouter";

export function DashboardMockup() {
  return (
    <div className="relative w-full max-w-2xl mx-auto animate-float">
      {/* Outer glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[var(--lm-blue)] to-[var(--lm-blue-highlight)] rounded-2xl blur-xl opacity-20" />
      
      {/* Window */}
      <div 
        className="relative flex flex-col rounded-2xl overflow-hidden border shadow-2xl"
        style={{ 
          backgroundColor: 'var(--lm-bg-secondary)', 
          borderColor: 'var(--lm-border-default)' 
        }}
      >
        {/* Top bar */}
        <div 
          className="h-10 px-4 flex items-center border-b"
          style={{ borderColor: 'var(--lm-border-subtle)' }}
        >
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div 
            className="flex-1 text-center text-xs font-medium"
            style={{ color: 'var(--lm-text-muted)' }}
          >
            Lava-me Dashboard
          </div>
        </div>

        {/* Content */}
        <div className="relative w-full overflow-hidden">
          <img 
            src="/dashboard.png" 
            alt="Lava-me Dashboard do Gestor" 
            className="w-full h-auto block"
          />
        </div>
      </div>
    </div>
  );
}
