'use client';

import React from 'react';
import { Users, Shield, GraduationCap, Clock, FileText } from 'lucide-react';

interface OverviewTabProps {
    displayStats: {
        total_users: number;
        pending_users: number;
        total_credentials: number;
        total_students: number;
        total_issuers: number;
    };
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ displayStats }) => {
    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="bg-slate-800/50 backdrop-blur-sm border border-white/10 p-5 rounded-lg shadow-lg">
                    <div className="flex flex-col items-center text-center">
                        <Users className="h-7 w-7 text-blue-400 mb-3" />
                        <p className="text-xs font-medium text-slate-300 mb-2">Total Users</p>
                        <p className="text-2xl font-bold text-white">{displayStats.total_users}</p>
                    </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-white/10 p-5 rounded-lg shadow-lg">
                    <div className="flex flex-col items-center text-center">
                        <Shield className="h-7 w-7 text-indigo-400 mb-3" />
                        <p className="text-xs font-medium text-slate-300 mb-2">Issuers</p>
                        <p className="text-2xl font-bold text-white">{displayStats.total_issuers}</p>
                    </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-white/10 p-5 rounded-lg shadow-lg">
                    <div className="flex flex-col items-center text-center">
                        <GraduationCap className="h-7 w-7 text-cyan-400 mb-3" />
                        <p className="text-xs font-medium text-slate-300 mb-2">Students</p>
                        <p className="text-2xl font-bold text-white">{displayStats.total_students}</p>
                    </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-white/10 p-5 rounded-lg shadow-lg">
                    <div className="flex flex-col items-center text-center">
                        <Clock className="h-7 w-7 text-yellow-400 mb-3" />
                        <p className="text-xs font-medium text-slate-300 mb-2">Pending Approval</p>
                        <p className="text-2xl font-bold text-white">{displayStats.pending_users}</p>
                    </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-white/10 p-5 rounded-lg shadow-lg">
                    <div className="flex flex-col items-center text-center">
                        <FileText className="h-7 w-7 text-green-400 mb-3" />
                        <p className="text-xs font-medium text-slate-300 mb-2">Total Credentials</p>
                        <p className="text-2xl font-bold text-white">{displayStats.total_credentials}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

