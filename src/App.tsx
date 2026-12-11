/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CampusHeroPanel } from './components/CampusHeroPanel';
import { ForgotPasswordView } from './components/ForgotPasswordView';
import { LoginForm } from './components/LoginForm';
import { PortalFooter } from './components/PortalFooter';
import { SignUpView } from './components/SignUpView';
import { StudentDashboardView } from './components/StudentDashboardView';
import { SupportInfoView } from './components/SupportInfoView';
import { UniversityLogo } from './components/UniversityLogo';
import type { PortalView, SubmissionFeedback } from './types/auth';

export default function App() {
  const [currentView, setCurrentView] = useState<PortalView>('login');
  const [demoIdentifier, setDemoIdentifier] = useState<string>('');
  const [loginFeedback, setLoginFeedback] = useState<SubmissionFeedback | null>(
    null
  );

  const handleNavigate = (view: PortalView) => {
    if (view !== 'login') {
      setLoginFeedback(null);
    }
    setCurrentView(view);
  };

  const handleDemoSignIn = (identifier: string) => {
    setDemoIdentifier(identifier);
    setCurrentView('demo-portal');
  };

  const handleAccountActivated = (identifier: string) => {
    setLoginFeedback({
      type: 'success',
      title: 'Demo account activated',
      message: `Account ${identifier} is ready for demo sign-in. Enter your credentials below to preview the portal.`,
    });
    setCurrentView('login');
  };

  const handleDemoSignOut = () => {
    setDemoIdentifier('');
    setLoginFeedback({
      type: 'info',
      title: 'Signed out of demo session',
      message: 'You have safely returned to the Maasai Mara University login screen.',
    });
    setCurrentView('login');
  };

  // If user is successfully signed in, render the full student portal dashboard
  if (currentView === 'demo-portal') {
    return (
      <StudentDashboardView
        identifier={demoIdentifier}
        onSignOut={handleDemoSignOut}
        onNavigate={handleNavigate}
      />
    );
  }

  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-[#FCFAF7] lg:grid-cols-12">
      {/* Left Column: University Background Image + KNOWLEDGE FOR PROSPERITY */}
      <div className="lg:col-span-6 xl:col-span-7">
        <CampusHeroPanel />
      </div>

      {/* Right Column: University Logo, Welcome Heading, Interactive Form & Footer */}
      <main className="flex flex-col justify-between bg-[#FCFAF7] px-6 py-8 sm:px-10 sm:py-10 lg:col-span-6 lg:px-14 lg:py-12 xl:col-span-5 xl:px-16">
        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center">
          {/* University Logo Header */}
          <div className="mb-8 flex items-center justify-center border-b border-[#E7E5E4] pb-6">
            <UniversityLogo onClick={() => handleNavigate('login')} />
          </div>

          {/* Interactive View Container */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentView === 'login' && (
                <LoginForm
                  onNavigate={handleNavigate}
                  onDemoSignIn={handleDemoSignIn}
                  initialFeedback={loginFeedback}
                />
              )}

              {currentView === 'forgot-password' && (
                <ForgotPasswordView onNavigate={handleNavigate} />
              )}

              {currentView === 'signup' && (
                <SignUpView
                  onNavigate={handleNavigate}
                  onAccountActivated={handleAccountActivated}
                />
              )}

              {(currentView === 'help' || currentView === 'privacy') && (
                <SupportInfoView
                  mode={currentView}
                  onNavigate={handleNavigate}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Copyright Footer */}
        <div className="mx-auto mt-10 w-full max-w-[440px]">
          <PortalFooter
            currentView={currentView}
            onNavigate={handleNavigate}
          />
        </div>
      </main>
    </div>
  );
}
