import type { NextConfig } from "next";

const configuracionNext: NextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default configuracionNext;
