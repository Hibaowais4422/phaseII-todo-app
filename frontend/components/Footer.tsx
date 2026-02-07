import GlassContainer from './GlassContainer';

export default function Footer() {
  return (
    <footer className="mt-8">
      <GlassContainer className="p-4 text-center">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} GIAIC Hackathon II - Phase II Todo Application. All rights reserved.
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Built with Next.js, FastAPI, and Neon PostgreSQL
        </p>
      </GlassContainer>
    </footer>
  );
}