import { Button } from '@/components/ui/button';

export default function WelcomePage() {
  const handleViewProjects = () => {
    // You can add navigation logic here
    console.log('View My Projects clicked');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 text-center relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-pink-900/20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      {/* Hero content */}
      <div className="space-y-8 max-w-4xl z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        {/* Main heading with your name */}
        <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent leading-tight tracking-tight">
          Alex Chen
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed animate-in fade-in delay-300 duration-1000">
          Full-Stack Engineer & Game Developer
          <br />
          <span className="text-lg text-slate-400">Building innovative web applications and immersive gaming experiences</span>
        </p>

        {/* Call-to-action button */}
        <div className="pt-6 animate-in fade-in delay-500 duration-1000">
          <Button 
            onClick={handleViewProjects}
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-0"
          >
            View My Projects
          </Button>
        </div>

        {/* Additional accent elements */}
        <div className="flex justify-center space-x-6 pt-8 opacity-60">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse delay-150"></div>
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-300"></div>
        </div>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none"></div>
    </div>
  );
}
