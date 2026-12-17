"use client";

import { Component, type ReactNode } from "react";
import { markWebGLFailed } from "./webgl";

/**
 * Keeps a failing WebGL canvas from taking the page down with it. If the 3D
 * throws (no context, a lost one, a driver that refuses), this renders the
 * fallback and tells every other 3D slot to show its still picture too.
 */
export default class GLBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("3D is unavailable, showing still pictures instead.", error);
    markWebGLFailed();
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
