import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { EventProvider } from "./contexts/EventContext";
import { CreateEventProvider } from "./contexts/CreateEventContext";

/* Club Pages */
import ClubLogin from "./pages/club/Login";
import ClubOnboarding from "./pages/club/Onboarding";
import DashboardMultiEvent from "./pages/club/DashboardMultiEvent";
import ClubEvents from "./pages/club/Events";
import ClubEventDetails from "./pages/club/EventDetailsWithTriggers";
import ClubRiders from "./pages/club/Riders";
import ClubWallet from "./pages/club/Wallet";
import ClubProfile from "./pages/club/Profile";
import ClubScanner from "./pages/club/Scanner";
import ClubPastEvents from "./pages/club/PastEvents";
import CreateEventStep1 from "./pages/club/CreateEventStep1";
import CreateEventStep2 from "./pages/club/CreateEventStep2";
import CreateEventStep3 from "./pages/club/CreateEventStep3";
import CreateEventStep4 from "./pages/club/CreateEventStep4";
import CreateEventStep5 from "./pages/club/CreateEventStep5";
import LinkAnalytics from "./pages/club/LinkAnalytics";
import RidersEnhanced from "./pages/club/RidersEnhanced";
import SendInvite from "./pages/club/SendInvite";
import EventInsights from "./pages/club/EventInsights";
import RidersRouter from "./pages/club/RidersRouter";
import BulkMessageStep1Templates from "./pages/club/BulkMessageStep1Templates";
import BulkMessageStep2Preview from "./pages/club/BulkMessageStep2Preview";
import BulkMessageStep3Cost from "./pages/club/BulkMessageStep3Cost";
import BulkMessageStep4Success from "./pages/club/BulkMessageStep4Success";
import MessageTemplates from "./pages/club/MessageTemplates";
import BulkInviteStep1RiderSelection from "./pages/club/BulkInviteStep1RiderSelection";
import BulkInviteStep2Template from "./pages/club/BulkInviteStep2Template";
import BulkInviteStep3Preview from "./pages/club/BulkInviteStep3Preview";
import BulkInviteStep4Cost from "./pages/club/BulkInviteStep4Cost";
import BulkInviteStep5Success from "./pages/club/BulkInviteStep5Success";
import TemplateEdit from "./pages/club/TemplateEdit";
import EventPayments from "./pages/club/EventPayments";
import FailedQRRecipients from "./pages/club/FailedQRRecipients";
import ViewAllActivity from "./pages/club/ViewAllActivity";

/* Placeholder pages */
import Home from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      
      {/* Club Routes */}
      <Route path={"/club/login"} component={ClubLogin} />
      <Route path={"/club/onboarding"} component={ClubOnboarding} />
      <Route path={"/club/dashboard"} component={DashboardMultiEvent} />
      <Route path={"/club/events"} component={ClubEvents} />
      <Route path={"/club/events/:eventId"} component={ClubEventDetails} />
      <Route path={"/club/bulk-message-step1-templates"} component={BulkMessageStep1Templates} />
      <Route path={"/club/bulk-message-step2-preview"} component={BulkMessageStep2Preview} />
      <Route path={"/club/bulk-message-step3-cost"} component={BulkMessageStep3Cost} />
      <Route path={"/club/bulk-message-step4-success"} component={BulkMessageStep4Success} />
      <Route path={"/club/templates"} component={MessageTemplates} />
      <Route path={"/club/template-edit"} component={TemplateEdit} />
      <Route path={"/club/bulk-invite-step1-rider-selection/:eventId?"} component={BulkInviteStep1RiderSelection} />
      <Route path={"/club/bulk-invite-step2-template"} component={BulkInviteStep2Template} />
      <Route path={"/club/bulk-invite-step3-preview"} component={BulkInviteStep3Preview} />
      <Route path={"/club/bulk-invite-step4-cost"} component={BulkInviteStep4Cost} />
      <Route path={"/club/bulk-invite-step5-success"} component={BulkInviteStep5Success} />
      <Route path={"/club/riders"} component={RidersRouter} />
      <Route path={"/club/scanner"} component={ClubScanner} />
      <Route path={"/club/wallet"} component={ClubWallet} />
      <Route path={"/club/profile"} component={ClubProfile} />
      <Route path={"/club/past-events"} component={ClubPastEvents} />
      <Route path={"/club/create-event-step1"} component={CreateEventStep1} />
      <Route path={"/club/create-event-step2"} component={CreateEventStep2} />
      <Route path={"/club/create-event-step3"} component={CreateEventStep3} />
      <Route path={"/club/create-event-step4"} component={CreateEventStep4} />
      <Route path={"/club/create-event-step5"} component={CreateEventStep5} />
      <Route path={"/club/link-analytics"} component={LinkAnalytics} />
      <Route path={"/club/riders-enhanced"} component={RidersEnhanced} />
      <Route path={"/club/send-invite"} component={SendInvite} />
      <Route path={"/club/event-insights"} component={EventInsights} />
       <Route path={"club/event-payments/:eventId"} component={EventPayments} />
      <Route path={"club/failed-qr/:eventId"} component={FailedQRRecipients} />
      <Route path={"/club/view-all-activity"} component={ViewAllActivity} />

      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <EventProvider>
          <CreateEventProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
            </TooltipProvider>
          </CreateEventProvider>
        </EventProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
