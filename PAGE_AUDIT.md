# Riders Rally Mobile App - Page Audit

## Summary
Total Pages: 40 | Routed: 29 | Unused/Duplicate: 11

---

## ✅ ACTIVE & ROUTED PAGES

### Authentication & Onboarding
- ✅ `/club/login` → ClubLogin
- ✅ `/club/onboarding` → ClubOnboarding

### Main Navigation
- ✅ `/club/dashboard` → DashboardMultiEvent (Main dashboard with event overview)
- ✅ `/club/events` → ClubEvents (Event listing page)
- ✅ `/club/events/:eventId` → EventDetailsWithTriggers (Event details/dashboard)
- ✅ `/club/riders` → RidersRouter (Riders management)
- ✅ `/club/scanner` → ClubScanner (QR scanner)
- ✅ `/club/wallet` → ClubWallet (Wallet/payment)
- ✅ `/club/profile` → ClubProfile (User profile)
- ✅ `/club/past-events` → ClubPastEvents (Past events)

### Event Management
- ✅ `/club/create-event-step1` → CreateEventStep1
- ✅ `/club/create-event-step2` → CreateEventStep2
- ✅ `/club/create-event-step3` → CreateEventStep3
- ✅ `/club/create-event-step4` → CreateEventStep4
- ✅ `/club/create-event-step5` → CreateEventStep5

### Bulk Operations
- ✅ `/club/bulk-message-step1-templates` → BulkMessageStep1Templates
- ✅ `/club/bulk-message-step2-preview` → BulkMessageStep2Preview
- ✅ `/club/bulk-message-step3-cost` → BulkMessageStep3Cost
- ✅ `/club/bulk-message-step4-success` → BulkMessageStep4Success
- ✅ `/club/bulk-invite-step1-rider-selection` → BulkInviteStep1RiderSelection
- ✅ `/club/bulk-invite-step2-template` → BulkInviteStep2Template
- ✅ `/club/bulk-invite-step3-preview` → BulkInviteStep3Preview
- ✅ `/club/bulk-invite-step4-cost` → BulkInviteStep4Cost
- ✅ `/club/bulk-invite-step5-success` → BulkInviteStep5Success

### Templates & Analytics
- ✅ `/club/templates` → MessageTemplates
- ✅ `/club/template-edit` → TemplateEdit
- ✅ `/club/link-analytics` → LinkAnalytics
- ✅ `/club/send-invite` → SendInvite
- ✅ `/club/event-insights` → EventInsights
- ✅ `/club/event-payments/:eventId` → EventPayments (Payment management)
- ✅ `/club/failed-qr/:eventId` → FailedQRRecipients (Failed QR delivery)
- ✅ `/club/view-all-activity` → ViewAllActivity (Activity log)

---

## ❌ UNUSED/DUPLICATE PAGES (Not Routed)

| Page File | Status | Notes |
|-----------|--------|-------|
| Dashboard.tsx | DUPLICATE | Replaced by DashboardMultiEvent |
| EventDetails.tsx | DUPLICATE | Replaced by EventDetailsWithTriggers |
| EventDetailsCommandCenter.tsx | UNUSED | Alternative event details view |
| Events.tsx | UNUSED | Alternative events listing (ClubEvents is used) |
| Riders.tsx | UNUSED | Replaced by RidersRouter |
| RidersContextAware.tsx | UNUSED | Alternative riders view |
| RidersEnhanced.tsx | ROUTED but UNUSED | Imported but no route defined in App.tsx |
| RidersEventMode.tsx | UNUSED | Alternative riders event mode view |
| BulkMessageStep1Templates.tsx | DUPLICATE? | Check if MessageTemplates replaces this |

---

## 🔴 ISSUES TO FIX

### 1. Navigation Flow Issue
**Problem**: Event listing page (ClubEvents) doesn't route to specific event dashboard
**Solution**: Update ClubEvents to navigate to `/club/events/:eventId` when clicking an event

### 2. Missing Payment Link for Paid Events
**Problem**: Removed quick actions but didn't add payment page link
**Solution**: Add "View Payments" button/link to EventDetailsWithTriggers for paid events

### 3. Unused Pages Should Be Deleted
- Dashboard.tsx
- EventDetails.tsx
- EventDetailsCommandCenter.tsx
- Events.tsx (if ClubEvents is the replacement)
- Riders.tsx (if RidersRouter is the replacement)
- RidersContextAware.tsx
- RidersEnhanced.tsx
- RidersEventMode.tsx

---

## 📋 RECOMMENDED CLEANUP PLAN

1. **Delete unused pages** (backup first)
2. **Fix event listing navigation** to route to event details
3. **Add payment link** to EventDetailsWithTriggers for paid events
4. **Consolidate duplicate pages** into single source of truth
5. **Update RidersRouter** to handle all rider views

