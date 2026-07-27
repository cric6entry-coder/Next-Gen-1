import React from 'react';
import { Home, Menu, Icon } from "lucide-react";
import { cricketWicket } from '@lucide/lab';

export default function BottomNavbar() {
    return (
        <div className="fixed bottom-0 left-0 right-0 w-full bg-blue-900 flex justify-around items-center p-4">
        
            <Home className="h-6 w-6 text-white cursor-pointer hover:text-blue-300 transition-colors" />
            
            <Icon 
                iconNode={cricketWicket} 
                className="h-6 w-6 text-white cursor-pointer hover:text-blue-300 transition-colors" 
            />
            
            <Menu className="h-6 w-6 text-white cursor-pointer hover:text-blue-300 transition-colors" />
            
        </div>
    );
}
