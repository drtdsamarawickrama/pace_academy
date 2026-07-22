import type { NextConfig } from "next";

// This configuration defines redirects for the application
const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        // Redirect standard login requests to external moodle LMS
        source: "/login",
        destination: "https://moodle.paceacademy.lk/login/index.php",
        permanent: false,
      },
      {
        // Redirect standard registration requests to contact form
        source: "/register",
        destination: "/contact",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
