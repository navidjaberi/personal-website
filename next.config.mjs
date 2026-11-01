import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old resume links shared before the rename keep working
  async redirects() {
    return ["Navid-jaberi-international.pdf", "Navid-jaberi-july-visual.pdf"].map((file) => ({
      source: `/resume/${file}`,
      destination: "/resume/Navid-Jaberi-Resume-FullStack.pdf",
      permanent: true,
    }));
  },
};

export default withNextIntl(nextConfig);
