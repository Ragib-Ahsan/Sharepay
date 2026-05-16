import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';

// Screens
import { Home } from './screens/Home';
import { SettlementOptions } from './screens/SettlementOptions';
import { PendingPayments } from './screens/PendingPayments';
import { SettlementSummary } from './screens/SettlementSummary';
import { SettlementRequestSent } from './screens/SettlementRequestSent';
import { NotificationFahim } from './screens/NotificationFahim';
import { CreateSplitStep1 } from './screens/CreateSplitStep1';
import { HomeSettlement } from './screens/HomeSettlement';
import { YoullReceiveRefined } from './screens/YoullReceiveRefined';
import { CreateSplitStep2 } from './screens/CreateSplitStep2';
import { CreateGroupDetails } from './screens/CreateGroupDetails';
import { PaymentConfirmation } from './screens/PaymentConfirmation';
import { QuickConfirmation } from './screens/QuickConfirmation';
import { ConfirmGroupCreation } from './screens/ConfirmGroupCreation';
import { SplitBreakdown } from './screens/SplitBreakdown';
import { ReviewRequestFahim } from './screens/ReviewRequestFahim';
import { GroupDashboardEmpty } from './screens/GroupDashboardEmpty';
import { AddMembers } from './screens/AddMembers';
import { PINVerification } from './screens/PINVerification';
import { RequestSentSuccess } from './screens/RequestSentSuccess';
import { SettlementSuccessful } from './screens/SettlementSuccessful';
import { GroupsPage } from './screens/GroupsPage';
import { PINEntry } from './screens/PINEntry';
import { ActivityPage } from './screens/ActivityPage';
import { SettlementDetails } from './screens/SettlementDetails';

// Screen identifiers
export enum Screen {
  Home = 'Home',
  SettlementOptions = 'SettlementOptions',
  PendingPayments = 'PendingPayments',
  SettlementSummary = 'SettlementSummary',
  SettlementRequestSent = 'SettlementRequestSent',
  NotificationFahim = 'NotificationFahim',
  CreateSplitStep1 = 'CreateSplitStep1',
  HomeSettlement = 'HomeSettlement',
  YoullReceiveRefined = 'YoullReceiveRefined',
  CreateSplitStep2 = 'CreateSplitStep2',
  CreateGroupDetails = 'CreateGroupDetails',
  PaymentConfirmation = 'PaymentConfirmation',
  QuickConfirmation = 'QuickConfirmation',
  ConfirmGroupCreation = 'ConfirmGroupCreation',
  SplitBreakdown = 'SplitBreakdown',
  ReviewRequestFahim = 'ReviewRequestFahim',
  GroupDashboardEmpty = 'GroupDashboardEmpty',
  AddMembers = 'AddMembers',
  PINVerification = 'PINVerification',
  RequestSentSuccess = 'RequestSentSuccess',
  SettlementSuccessful = 'SettlementSuccessful',
  GroupsPage = 'GroupsPage',
  PINEntry = 'PINEntry',
  ActivityPage = 'ActivityPage',
  SettlementDetails = 'SettlementDetails',
}

export interface Activity {
  id: string;
  type: 'request' | 'settlement' | 'received' | 'payment';
  subject: string;
  amount: number;
  date: string;
  category: string;
  status: 'Pending' | 'Completed';
  isPositive: boolean;
}

export interface PayablePayment {
  id: string;
  name: string;
  title: string;
  amount: number;
  due: string;
  avatar?: string;
}

export interface ReceivablePayment {
  id: string;
  name: string;
  amount: number;
  status: string;
  category: string;
}

export interface Group {
  id: string;
  name: string;
  members: number;
  balance: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Home);
  const [history, setHistory] = useState<Screen[]>([]);
  const [navDirection, setNavDirection] = useState<'forward' | 'backward'>('forward');

  // App State
  const [activities, setActivities] = useState<Activity[]>([
    { id: '1', type: 'request', subject: 'Sara', amount: 200, date: 'Today, 10:45 AM', category: 'Coffee Break', status: 'Pending', isPositive: true },
    { id: '2', type: 'settlement', subject: 'Tanvir', amount: 320, date: 'Yesterday, 08:20 PM', category: 'Lunch Split', status: 'Completed', isPositive: false },
    { id: '3', type: 'received', subject: 'Fahim', amount: 150, date: '2 days ago', category: 'Internet Bill', status: 'Completed', isPositive: true },
  ]);

  const [payablePayments, setPayablePayments] = useState<PayablePayment[]>([
    { id: '1', name: 'Farah Ahmed', title: "Dinner Split - Sultan's Dine", amount: 850, due: 'Today', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmsOEqj7kQt2mOpsqla34XlyIe_VvZ0RxsbGWU94FezM_hKkquFkwTDlC_ihniXEfQ3FF12IbkoASARGPB26QiqlO1zbyY-FCkY224v1Ao17M5sE3VJE33JchbGXYuG6OcJdxjMEnyH2Y0xDvxsi4os7tN4bcRp58-srRC279gv76U4eIOZtPujI70tYnru2nGWy6jY9_WnAn6LJ7N-yJ-4B_mFqS9K_8fioWAuum4fmSVUYisbQNKO-hTTRWezouvVSRuwdkHWpo7' },
    { id: '2', name: 'Rakib Ali', title: 'Uber Ride to Banani', amount: 400, due: 'Yesterday' },
    { id: '3', name: 'Tahmid Hasan', title: 'Futsal Turf Booking', amount: 1200, due: '3 days ago', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANG6a_dApJljYaDlS2UzweB3jkScq5SVMcSSKceIpvh5VHcue_QsfnqCFwOKM_--ScJ9oxSqcyMENL8x9FcMwAAFicRJLwb8Nrkp3f5eGxqsjBhu6lUtBs2YsCdiBxjNek5Puc-vxcnnqP44Cti8VYqFZ7LnnNCRf6wh8BzM8bqcCP1QmZe6am8GBnFkLXrplYCL_Y3WVUhvIWjLX9vxY6976hmHZvsvSIN4Q7xFVCTpbkIbgOGegZXx1HgQbl4GninFxqdIAeup7j' },
  ]);

  const [receivablePayments, setReceivablePayments] = useState<ReceivablePayment[]>([
    { id: '1', name: 'Sara Rahman', amount: 200, status: 'Active', category: 'Coffee' },
    { id: '2', name: 'Tanvir Ahmed', amount: 450, status: 'Active', category: 'Lunch' },
  ]);

  const [groups, setGroups] = useState<Group[]>([
    { id: '1', name: 'Bachelor Point', members: 4, balance: 1250 },
    { id: '2', name: 'Office Lunch', members: 8, balance: 450 },
    { id: '3', name: 'Trip to Sylhet', members: 5, balance: 0 },
  ]);

  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [paymentToProcess, setPaymentToProcess] = useState<PayablePayment | null>(null);

  const addActivity = useCallback((activity: Omit<Activity, 'id'>) => {
    setActivities(prev => [{ ...activity, id: Math.random().toString() }, ...prev]);
  }, []);

  const addReceivablePayment = useCallback((payment: Omit<ReceivablePayment, 'id'>) => {
    setReceivablePayments(prev => [{ ...payment, id: Math.random().toString() }, ...prev]);
  }, []);

  const payPayment = useCallback((id: string) => {
    const payment = payablePayments.find(p => p.id === id);
    if (!payment) return;

    setPayablePayments(prev => prev.filter(p => p.id !== id));
    addActivity({
      type: 'payment',
      subject: payment.name,
      amount: payment.amount,
      date: 'Just now',
      category: payment.title,
      status: 'Completed',
      isPositive: false
    });
    setPaymentToProcess(null);
  }, [payablePayments, addActivity]);

  const deleteGroup = useCallback((id: string) => {
    setGroups(prev => prev.filter(g => g.id !== id));
    goBack();
  }, []);

  const navigate = useCallback((to: Screen) => {
    setNavDirection('forward');
    setHistory(prev => [...prev, currentScreen]);
    setCurrentScreen(to);
  }, [currentScreen]);

  const goBack = useCallback(() => {
    if (history.length > 0) {
      setNavDirection('backward');
      const prev = history[history.length - 1];
      setHistory(prevHistory => prevHistory.slice(0, -1));
      setCurrentScreen(prev);
    }
  }, [history]);

  // Screen components mapping
  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.Home:
        return (
          <Home 
            onNavigate={navigate} 
            activities={activities}
            pendingBalance={payablePayments.reduce((acc, curr) => acc + curr.amount, 0)}
            receivingBalance={receivablePayments.reduce((acc, curr) => acc + curr.amount, 0)}
            pendingCount={payablePayments.length}
            receivingCount={receivablePayments.length}
          />
        );
      case Screen.SettlementOptions:
        return <SettlementOptions onNavigate={navigate} onBack={goBack} />;
      case Screen.PendingPayments:
        return (
          <PendingPayments 
            onNavigate={navigate} 
            onBack={goBack} 
            payments={payablePayments}
            onPay={(id) => {
              const p = payablePayments.find(pay => pay.id === id);
              if (p) {
                setPaymentToProcess(p);
                navigate(Screen.PINEntry);
              }
            }}
          />
        );
      case Screen.SettlementSummary:
        return <SettlementSummary onNavigate={navigate} onBack={goBack} />;
      case Screen.SettlementRequestSent:
        return <SettlementRequestSent onNavigate={navigate} />;
      case Screen.NotificationFahim:
        return <NotificationFahim onNavigate={navigate} onBack={goBack} />;
      case Screen.CreateSplitStep1:
        return <CreateSplitStep1 onNavigate={navigate} onBack={goBack} />;
      case Screen.HomeSettlement:
        return <HomeSettlement onNavigate={navigate} />;
      case Screen.YoullReceiveRefined:
        return <YoullReceiveRefined onNavigate={navigate} onBack={goBack} payments={receivablePayments} />;
      case Screen.CreateSplitStep2:
        return (
          <CreateSplitStep2 
            onNavigate={navigate} 
            onBack={goBack} 
            onRequestComplete={(amount, name, category) => {
              addReceivablePayment({
                name,
                amount,
                status: 'Pending',
                category
              });
              addActivity({
                type: 'request',
                subject: name,
                amount,
                date: 'Just now',
                category,
                status: 'Pending',
                isPositive: true
              });
              navigate(Screen.RequestSentSuccess);
            }} 
          />
        );
      case Screen.CreateGroupDetails:
        return <CreateGroupDetails onNavigate={navigate} onBack={goBack} />;
      case Screen.PaymentConfirmation:
        return <PaymentConfirmation onNavigate={navigate} onBack={goBack} />;
      case Screen.QuickConfirmation:
        return <QuickConfirmation onNavigate={navigate} onBack={goBack} />;
      case Screen.ConfirmGroupCreation:
        return <ConfirmGroupCreation onNavigate={navigate} onBack={goBack} />;
      case Screen.SplitBreakdown:
        return <SplitBreakdown onNavigate={navigate} onBack={goBack} />;
      case Screen.ReviewRequestFahim:
        return <ReviewRequestFahim onNavigate={navigate} onBack={goBack} />;
      case Screen.GroupDashboardEmpty: {
        const group = groups.find(g => g.id === selectedGroupId) || groups[0];
        return (
          <GroupDashboardEmpty 
            onNavigate={navigate} 
            onBack={goBack} 
            group={group} 
            onDelete={() => deleteGroup(group.id)}
          />
        );
      }
      case Screen.AddMembers:
        return <AddMembers onNavigate={navigate} onBack={goBack} />;
      case Screen.PINVerification:
        return <PINVerification onNavigate={navigate} onBack={goBack} />;
      case Screen.RequestSentSuccess:
        return <RequestSentSuccess onNavigate={navigate} />;
      case Screen.SettlementSuccessful:
        return <SettlementSuccessful onNavigate={navigate} onBack={goBack} />;
      case Screen.GroupsPage:
        return (
          <GroupsPage 
            onNavigate={navigate} 
            onBack={goBack} 
            groups={groups} 
            onSelectGroup={(id) => {
              setSelectedGroupId(id);
              navigate(Screen.GroupDashboardEmpty);
            }}
          />
        );
      case Screen.PINEntry:
        return (
          <PINEntry 
            onNavigate={navigate} 
            onBack={goBack} 
            amount={paymentToProcess?.amount || 850}
            onComplete={() => {
              if (paymentToProcess) {
                payPayment(paymentToProcess.id);
              }
            }} 
          />
        );
      case Screen.ActivityPage:
        return <ActivityPage onNavigate={navigate} onBack={goBack} activities={activities} />;
      case Screen.SettlementDetails:
        return <SettlementDetails onNavigate={navigate} onBack={goBack} />;
      default:
        return <div className="p-4">Screen: {currentScreen} <button onClick={goBack}>Back</button></div>;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-surface relative overflow-hidden shadow-2xl flex flex-col">
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: navDirection === 'forward' ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: navDirection === 'forward' ? -50 : 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full h-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
