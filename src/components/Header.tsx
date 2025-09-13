import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User, Settings } from 'lucide-react';
import alanCharacter from '@/assets/alan-character.png';
interface HeaderProps {
  className?: string;
}
const Header = ({
  className = ""
}: HeaderProps) => {
  const {
    user,
    signOut
  } = useAuth();
  const {
    profile
  } = useProfile();
  const navigate = useNavigate();
  const location = useLocation();
  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleTabClick = (value: string) => {
    // Navigate to the dashboard page and pass tab state via URL params
    const searchParams = new URLSearchParams();
    searchParams.set('tab', value);
    navigate(`/dashboard?${searchParams.toString()}`);
  };

  const getCurrentTab = () => {
    // Get current tab from URL params
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get('tab') || 'dashboard';
  };

  const getUserDisplayName = () => {
    if (profile?.display_name) return profile.display_name;
    if (user?.user_metadata?.display_name) return user.user_metadata.display_name;
    if (user?.email) return user.email.split('@')[0];
    return 'User';
  };

  const getUserInitials = () => {
    const displayName = getUserDisplayName();
    return displayName.slice(0, 2).toUpperCase();
  };
  if (!user) {
    return <header className={`bg-background/80 backdrop-blur border-b ${className}`}>
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/')}>
            <img src={alanCharacter} alt="Alan" className="w-8 h-8" />
            <span className="font-bold text-lg">Finance Buddy</span>
          </div>
          
          <Button onClick={() => navigate('/auth')} variant="outline">
            Sign In
          </Button>
        </div>
      </header>;
  }
  return <header className={`bg-background/80 backdrop-blur border-b ${className}`}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/')}>
          <img src={alanCharacter} alt="Alan" className="w-8 h-8" />
          <span className="font-bold text-lg">Finance Buddy</span>
        </div>
        
        {/* Navigation Tabs - only show for authenticated users */}
        {user && (
          <Tabs value={getCurrentTab()} onValueChange={handleTabClick} className="w-auto">
            <TabsList className="grid grid-cols-3 h-10 p-1 bg-card border shadow-sm">
              <TabsTrigger value="dashboard" className="flex items-center gap-2 h-8 px-4 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                🎯 Dashboard
              </TabsTrigger>
              <TabsTrigger value="education" className="flex items-center gap-2 h-8 px-4 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                📚 Education
              </TabsTrigger>
              <TabsTrigger value="badges" className="flex items-center gap-2 h-8 px-4 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                🏆 Badges
              </TabsTrigger>
            </TabsList>
          </Tabs>
        )}
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10">
                <AvatarImage src="" alt={getUserDisplayName()} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {getUserInitials()}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">
                  {getUserDisplayName()}
                </p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate('/dashboard')}>
              <User className="mr-2 h-4 w-4" />
              <span>Dashboard</span>
            </DropdownMenuItem>
            
            
            <DropdownMenuItem onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>;
};
export default Header;