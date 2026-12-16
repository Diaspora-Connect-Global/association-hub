import { Language } from "@/types/settings";

type TranslationKeys = {
  // Navigation
  dashboard: string;
  members: string;
  posts: string;
  events: string;
  marketplace: string;
  orders: string;
  groups: string;
  opportunities: string;
  tickets: string;
  auditLogs: string;
  settings: string;
  profile: string;
  logout: string;
  analytics: string;
  associationProfile: string;
  supportTickets: string;

  // Quick Actions
  quickActions: string;
  newPost: string;
  newEvent: string;
  newOpportunity: string;
  newListing: string;

  // Settings page
  settingsTitle: string;
  settingsSubtitle: string;
  languageAppearance: string;
  languageAppearanceDesc: string;
  language: string;
  theme: string;
  notifications: string;
  notificationsDesc: string;
  emailNotifications: string;
  pushNotifications: string;
  smsNotifications: string;
  accessibility: string;
  accessibilityDesc: string;
  fontSize: string;
  highContrastMode: string;
  screenReaderSupport: string;
  securityPrivacy: string;
  securityPrivacyDesc: string;
  changePassword: string;
  twoFactorAuth: string;
  sessionTimeout: string;
  idleTitle: string;
  idleBodyOne: string;
  idleBodyOther: string;
  idleStay: string;
  idleSignedOutTitle: string;
  idleSignedOutBody: string;
  sessionEndedTitle: string;
  sessionEndedBody: string;
  saveSettings: string;
  cancel: string;
  settingsSaved: string;

  // Common actions
  save: string;
  search: string;
  filter: string;
  create: string;
  edit: string;
  delete: string;
  view: string;
  confirm: string;
  loading: string;
  refresh: string;
  viewAll: string;
  saveChanges: string;
  actions: string;
  status: string;
  type: string;
  time: string;
  name: string;
  role: string;
  phone: string;
  all: string;
  active: string;
  inactive: string;
  pending: string;
  suspended: string;
  rejected: string;
  remove: string;
  add: string;
  update: string;
  success: string;
  error: string;
  warning: string;
  info: string;
  clearFilters: string;
  sortBy: string;
  ascending: string;
  descending: string;
  newest: string;
  oldest: string;

  // Dashboard
  welcomeBack: string;
  totalMembers: string;
  activeMembers: string;
  activePosts: string;
  activeOpportunities: string;
  upcomingEvents: string;
  activeListings: string;
  totalOrders: string;
  revenue: string;
  recentActivity: string;
  last7Days: string;
  last30Days: string;
  last90Days: string;
  lastYear: string;
  engagementTrend: string;
  comments: string;
  likes: string;

  // Activity Feed
  newMemberJoined: string;
  newPostPublished: string;
  newOrderReceived: string;
  eventRegistration: string;
  membershipPending: string;

  // Profile page
  associationProfileSettings: string;
  associationProfileSubtitle: string;
  basicInfo: string;
  contactInfo: string;
  membership: string;
  payment: string;
  communities: string;
  admins: string;
  associationIdentity: string;
  associationName: string;
  associationType: string;
  privacyType: string;
  description: string;
  logo: string;
  bannerImage: string;
  uploadLogo: string;
  uploadBanner: string;
  primaryContactDetails: string;
  contactEmail: string;
  contactPhone: string;
  website: string;
  address: string;
  countriesServed: string;
  memberPolicies: string;
  joinPolicy: string;
  whoCanPost: string;
  paidAssociation: string;
  paymentType: string;
  paymentAmount: string;
  linkedCommunities: string;
  adminAssignments: string;
  manageAdmins: string;
  assignNewAdmin: string;
  linkCommunities: string;
  communityName: string;
  unlink: string;
  linkRequestSent: string;
  linkRequestLinked: string;
  linkFailed: string;
  outgoingLinkRequests: string;
  outgoingLinkRequestsDesc: string;
  noOutgoingLinkRequests: string;
  linkRequestStatusPending: string;
  linkRequestStatusApproved: string;
  linkRequestStatusDeclined: string;
  withdrawRequest: string;
  withdrawRequestAria: string;
  linkRequestWithdrawn: string;
  withdrawFailed: string;
  linkRequestsLoadError: string;
  unknownCommunity: string;
  requestedOn: string;
  linkRequestsRetry: string;
  linkCommunityTitle: string;
  linkCommunityHelp: string;
  communityPickerLabel: string;
  communityPickerPlaceholder: string;
  pickerMinChars: string;
  pickerSearching: string;
  communityPickerNoResults: string;
  pickerError: string;
  communityPickerResultsOne: string;
  communityPickerResultsOther: string;
  pickerSelected: string;
  pickerClear: string;
  communityAlreadyLinked: string;
  communityRequestPending: string;
  communityMembersCount: string;
  sendLinkRequest: string;
  sendingLinkRequest: string;
  pageLoadFailed: string;
  pageLoadFailedHint: string;
  reloadPage: string;
  personPickerLabel: string;
  personPickerPlaceholder: string;
  personPickerNoResults: string;
  personPickerResultsOne: string;
  personPickerResultsOther: string;
  invitePersonLabel: string;
  inviteSentTitle: string;
  inviteSentDesc: string;
  inviteAlreadyMemberTitle: string;
  inviteAlreadyMemberDesc: string;
  inviteAlreadyRequestedTitle: string;
  inviteAlreadyRequestedDesc: string;
  inviteFailed: string;
  groupInviteDescription: string;
  assignAdminMemberHint: string;
  assignAdminFailed: string;
  roleChangeRefusedTitle: string;
  roleChangeRefusedDesc: string;
  removeAdminFailed: string;
  applicantsSearchPlaceholder: string;
  analyticsNotAvailable: string;
  analyticsThisPeriod: string;
  trendMembers: string;
  seriesNotAvailable: string;
  memberTrendNoData: string;
  chartLegend: string;
  primaryAdmin: string;
  admin: string;
  subscriptionPeriod: string;
  paymentCurrency: string;
  oneTime: string;
  subscription: string;
  monthly: string;
  quarterly: string;
  yearly: string;
  openAnyone: string;
  approvalRequired: string;
  adminsOnly: string;
  publicType: string;
  privateType: string;

  // Members page
  membersTitle: string;
  membersSubtitle: string;
  inviteMember: string;
  totalMembersCount: string;
  pendingApprovals: string;
  activeThisMonth: string;
  memberSince: string;
  member: string;
  subAdmin: string;
  viewProfile: string;
  changeRole: string;
  removeMember: string;
  noMembersYet: string;
  inviteFirstMembers: string;
  searchByNamePhoneEmail: string;
  membershipStatus: string;
  paymentStatus: string;
  allStatus: string;
  allPayment: string;
  allRoles: string;
  paidStatus: string;
  unpaidStatus: string;
  expiredStatus: string;
  subscriptionActive: string;
  subscriptionFailed: string;
  pendingApproval: string;
  leftAssociation: string;
  nameAZ: string;
  nameZA: string;
  joinDateNewest: string;
  joinDateOldest: string;
  joinDate: string;

  // Posts page
  postsTitle: string;
  postsSubtitle: string;
  createPost: string;
  publishedPosts: string;
  draftPosts: string;
  scheduledPosts: string;
  published: string;
  draft: string;
  scheduled: string;
  allMedia: string;
  text: string;
  image: string;
  video: string;
  allVisibility: string;
  membersOnly: string;
  public: string;
  postActions: string;
  drafts: string;
  pinned: string;
  filters: string;
  mediaType: string;
  visibility: string;
  pickDateRange: string;
  clearAllFilters: string;
  archived: string;
  removed: string;
  link: string;
  noPostsYet: string;
  createFirstPost: string;
  selectAll: string;
  select: string;
  titleExcerpt: string;
  media: string;
  author: string;
  engagement: string;
  publishedAt: string;
  schedule: string;
  unpin: string;
  pinToTop: string;

  // Opportunities
  noOpportunitiesYet: string;
  createFirstOpportunity: string;
  opportunityActions: string;
  closed: string;
  openDetails: string;
  closeApplications: string;
  viewApplicants: string;
  applicants: string;
  deadline: string;
  open: string;
  other: string;
  quickTips: string;
  tipScreeningQuestions: string;
  tipDeadline: string;
  tipCVUploads: string;

  // Dashboard
  vsLastMonth: string;

  // Modal translations
  editEventLabel: string;
  basicInformation: string;
  scheduleLocation: string;
  ticketingCapacity: string;
  visibilitySettings: string;
  eventTitle: string;
  enterEventTitle: string;
  eventDescription: string;
  enterEventDescription: string;
  bannerImageLabel: string;
  clickToUpload: string;
  dragAndDrop: string;
  imageFormat: string;
  eventDate: string;
  pickDate: string;
  startTime: string;
  endTime: string;
  eventTypeLabel: string;
  inPerson: string;
  virtual: string;
  location: string;
  enterVenueAddress: string;
  eventLocationLegend: string;
  eventVenue: string;
  eventVenuePh: string;
  eventAddress: string;
  eventAddressPh: string;
  eventCity: string;
  eventCityPh: string;
  eventCountry: string;
  eventCountryPh: string;
  eventLocationRequired: string;
  eventLocationTooLong: string;
  coverNoImage: string;
  coverTypeError: string;
  coverSizeError: string;
  virtualLinkLabel: string;
  addVirtualLink: string;
  isPaidEvent: string;
  enableTicketPrice: string;
  currency: string;
  ticketPrice: string;
  limitParticipants: string;
  setMaxAttendees: string;
  maxParticipants: string;
  publishEventNow: string;
  makeEventVisible: string;
  sendNotification: string;
  notifyAllMembers: string;
  allowCommentsLabel: string;
  letMembersComment: string;
  back: string;
  next: string;

  // Delete modal translations
  deleteEventTitle: string;
  deleteEventConfirm: string;
  allRegistrationsLost: string;
  eventRemovedFromFeeds: string;

  // Post modal translations
  editPost: string;
  draftSavedAt: string;
  content: string;
  options: string;
  moderation: string;
  title: string;
  titlePlaceholder: string;
  body: string;
  bodyPlaceholder: string;
  tags: string;
  addTag: string;
  membersLimitVisibility: string;
  allowComments: string;
  letMembersCommentPost: string;
  uploadImagesVideo: string;
  maxMediaSize: string;
  uploadImages: string;
  uploadVideo: string;
  accessibilityRequirement: string;
  accessibilityNote: string;
  pinToTopLabel: string;
  pinToTopNote: string;
  allowReactions: string;
  letMembersReact: string;
  notifyMembersLabel: string;
  notifyMembersNote: string;
  schedulePublish: string;
  setScheduleOptional: string;
  autoPublishNote: string;
  requireReview: string;
  requireReviewNote: string;
  contentWarning: string;
  contentWarningNone: string;
  contentWarningSensitive: string;
  contentWarningAge: string;
  contentWarningNote: string;
  preview: string;
  saveDraft: string;
  composerInsertHashtag: string;
  composerHashtagSuggestions: string;
  composerMentionSuggestions: string;
  composerSearching: string;
  composerPlaceholder: string;
  composerDraftRestored: string;
  composerDraftRestoredDesc: string;
  composerDiscardDraft: string;
  composerDraftSaved: string;
  composerDraftSavedDesc: string;
  composerDraftDiscarded: string;
  composerAttachmentsNotSaved: string;
  composerOppHint: string;
  composerOppAddDetails: string;
  composerOppNotNow: string;
  composerOppToolbar: string;
  composerOppAttached: string;
  composerOppEdit: string;
  composerOppRemove: string;
  composerOppBadge: string;
  composerOppBadgeLink: string;
  composerOppDlgTitle: string;
  composerOppDlgDesc: string;
  composerOppFTitle: string;
  composerOppFDescription: string;
  composerOppFType: string;
  composerOppFAudience: string;
  composerOppAudPublic: string;
  composerOppAudMembers: string;
  composerOppFApply: string;
  composerOppApplyForm: string;
  composerOppApplyLink: string;
  composerOppApplyEmail: string;
  composerOppFLink: string;
  composerOppFEmail: string;
  composerOppFLocation: string;
  composerOppFDelivery: string;
  composerOppFCommitment: string;
  composerOppNotSet: string;
  composerOppFPayMin: string;
  composerOppFPayMax: string;
  composerOppFCurrency: string;
  composerOppFDeadline: string;
  composerOppPayHint: string;
  composerOppSave: string;
  composerOppCancel: string;
  composerOppErrTitle: string;
  composerOppErrDescription: string;
  composerOppErrLink: string;
  composerOppErrEmail: string;
  composerOppErrPay: string;
  composerOppErrPayRange: string;
  composerOppErrDeadline: string;
  composerOppErrOwnerMismatch: string;
  composerOppErrFailed: string;
  composerOppErrRateLimited: string;
  composerOppPostedTitle: string;
  composerOppPostedDesc: string;
  composerOppType_EMPLOYMENT: string;
  composerOppType_INTERNSHIP: string;
  composerOppType_CONTRACT: string;
  composerOppType_VOLUNTEER: string;
  composerOppType_SCHOLARSHIP: string;
  composerOppType_GRANT: string;
  composerOppType_FELLOWSHIP: string;
  composerOppType_PROGRAM: string;
  composerOppType_INVESTMENT: string;
  composerOppType_INITIATIVE: string;
  composerOppDel_REMOTE: string;
  composerOppDel_IN_PERSON: string;
  composerOppDel_HYBRID: string;
  composerOppDel_ONLINE: string;
  composerOppCom_FULL_TIME: string;
  composerOppCom_PART_TIME: string;
  composerOppCom_CONTRACT: string;
  composerOppCom_ONE_TIME: string;
  composerOppCom_FLEXIBLE: string;
  composerOppCom_PROJECT_BASED: string;
  composerOppCom_ONGOING: string;
  titleRequired: string;
  titleRequiredDesc: string;
  contentRequired: string;
  contentRequiredDesc: string;

  // Delete post modal
  deletePost: string;
  deletePostConfirm: string;
  commentsReactionsRemoved: string;
  auditRecordKept: string;

  // Member modals
  inviteVia: string;
  emailAddress: string;
  phoneNumber: string;
  shareableLink: string;
  joinLink: string;
  shareLinkNote: string;
  sendInvite: string;
  sending: string;
  invitationSent: string;
  inviteSentTo: string;
  selectRole: string;
  roleUpdated: string;
  roleChangedTo: string;
  updateRole: string;
  updating: string;
  promotingToAdmin: string;
  demotingAdmin: string;
  removeConfirm: string;
  loseAccessImmediately: string;
  removingAdminWarning: string;
  activeSubscriptionWarning: string;
  memberRemoved: string;
  memberRemovedDesc: string;
  removing: string;
  eventsTitle: string;
  eventsSubtitle: string;
  createEvent: string;
  upcomingEventsCount: string;
  totalRegistrations: string;
  ticketRevenue: string;
  avgAttendance: string;
  allTypes: string;
  free: string;
  paid: string;
  viewDetails: string;
  editEvent: string;
  manageRegistrations: string;
  unpublish: string;
  publish: string;
  deleteEvent: string;
  registered: string;
  virtualEvent: string;

  // Opportunities page
  opportunitiesTitle: string;
  opportunitiesSubtitle: string;
  createOpportunity: string;
  openOpportunities: string;
  totalApplicants: string;
  shortlisted: string;
  job: string;
  volunteer: string;
  training: string;
  funding: string;
  scholarship: string;

  // Marketplace page
  marketplaceTitle: string;
  marketplaceSubtitle: string;
  addProductService: string;
  lowStockItems: string;
  product: string;
  service: string;

  // Orders page

  // Groups page
  groupsTitle: string;
  groupsSubtitle: string;
  createGroup: string;
  activeGroups: string;
  totalGroupMembers: string;

  // Tickets page
  ticketsTitle: string;
  ticketsSubtitle: string;
  createTicket: string;
  openTickets: string;
  resolvedTickets: string;
  avgResponseTime: string;

  // Audit Logs page
  auditLogsTitle: string;
  auditLogsSubtitle: string;
  exportLogs: string;
  totalActions: string;
  todayActions: string;
  thisWeekActions: string;

  // Analytics page
  analyticsTitle: string;
  analyticsSubtitle: string;
  exportReport: string;
  dateRange: string;
  today: string;
  thisWeek: string;
  thisMonth: string;
  thisQuarter: string;
  thisYear: string;
  customRange: string;

  // Login page
  adminLogin: string;
  loginSubtitle: string;
  email: string;
  password: string;
  rememberMe: string;
  forgotPassword: string;
  login: string;
  loggingIn: string;
  sendResetLink: string;

  // Themes
  lightMode: string;
  darkMode: string;
  systemDefault: string;

  // Font sizes
  small: string;
  medium: string;
  large: string;
  extraLarge: string;

  // Time periods
  minutes15: string;
  minutes30: string;
  hour1: string;
  hours4: string;
  never: string;

  // Association Admin label
  associationAdmin: string;
  switchAssociation: string;

  // Orders page translations
  refundedStatus: string;
  fulfilledStatus: string;
  cancelledStatus: string;

  // Tickets page translations
  ticketId: string;
  user: string;
  category: string;
  subject: string;
  priority: string;
  assignedTo: string;
  created: string;
  totalTickets: string;
  inProgress: string;
  resolved: string;
  hideAnalytics: string;
  showAnalytics: string;
  searchByIdUserSubject: string;
  allPriority: string;
  allCategories: string;
  low: string;
  high: string;
  urgent: string;
  technical: string;
  billing: string;
  productInquiry: string;
  general: string;
  unassigned: string;
  assignTo: string;
  changeStatus: string;
  addReply: string;
  closeTicket: string;
  noTicketsYet: string;

  // Groups page translations
  privacy: string;
  privateGroup: string;
  publicGroup: string;
  createdOn: string;
  editGroup: string;
  deleteGroup: string;
  manageMembers: string;
  inviteLink: string;

  // Marketplace translations
  featured: string;
  unlimited: string;
  outOfStock: string;
  inStock: string;
  editListing: string;
  deleteListing: string;
  unpublishListing: string;
  publishListing: string;
  addListing: string;
  basicInformationStep: string;
  pricingInventory: string;
  visibilityOptions: string;
  enterProductServiceName: string;
  enterDetailedDescription: string;
  selectCategory: string;
  typeAndPressEnter: string;
  mainImageRequired: string;
  clickUploadOrDrag: string;
  unlimitedInventory: string;
  noStockLimit: string;
  inventoryQuantity: string;
  quantityAvailable: string;
  allowPreorders: string;
  acceptOrdersBeforeStock: string;
  publishNow: string;
  makeListingVisible: string;
  allowReviews: string;
  letCustomersReview: string;
  featuredListing: string;
  highlightListing: string;
  saveDraftListing: string;
  saveAndPublish: string;
  listingDetails: string;
  unlimitedStock: string;
  overview: string;
  reviews: string;
  statistics: string;
  views: string;
  noReviewsYet: string;
  reviewsDisabled: string;

  // Order/Marketplace modals
  deleteListingTitle: string;
  deleteListingConfirm: string;
  ordersWillRemain: string;

  // Ticket modals
  createSupportTicket: string;
  userName: string;
  enterUserName: string;
  enterUserEmail: string;
  briefSummary: string;
  detailedExplanation: string;
  attachments: string;
  addFiles: string;
  ticketCreated: string;
  ticketCreatedDesc: string;
  validationError: string;
  fillRequiredFields: string;
  ticketDetails: string;
  lastUpdated: string;
  issueDescription: string;
  assign: string;
  notifyUser: string;
  noCommentsYet: string;
  writeComment: string;
  internalNote: string;
  internalNoteNotVisible: string;
  commentAdded: string;
  internalNoteAdded: string;
  commentSentToUser: string;
  userNotifiedDesc: string;
  assignTicket: string;
  selectAdmin: string;
  noteOptional: string;
  noteToAdmin: string;
  ticketAssigned: string;
  ticketAssignedTo: string;
  updateStatusTitle: string;
  selectStatus: string;
  statusUpdated: string;
  statusUpdatedTo: string;
  closeTicketTitle: string;
  closeTicketConfirm: string;
  ticketClosed: string;
  ticketClosedDesc: string;

  // Card labels
  applicantsLabel: string;
  noOpportunitiesYetDesc: string;

  // PostsCardView
  noPostsYetDesc: string;
  createFirstPostToEngage: string;

  // RegistrationsDrawer
  registrations: string;
  forEvent: string;
  searchAttendees: string;
  allPayments: string;
  allCheckInStatus: string;
  checkedIn: string;
  notCheckedIn: string;
  refundedPayment: string;
  attendee: string;
  contact: string;
  registeredAt: string;
  markAsCheckedIn: string;
  resendTicket: string;
  removeAttendee: string;
  noRegistrationsYet: string;
  shareEventToAttract: string;

  // ApplicantsDrawer
  forOpportunity: string;
  searchByNameEmailPhone: string;
  bulkActions: string;
  shortlistSelected: string;
  messageSelected: string;
  rejectSelected: string;
  noApplicantsYet: string;
  applicantsWillAppear: string;
  appliedAt: string;
  score: string;
  viewApplication: string;
  shortlist: string;
  message: string;
  reject: string;
  markHired: string;
  hired: string;
  withdrawn: string;

  // Analytics page
  totalUsersLabel: string;
  activePostsLabel: string;
  eventsCreated: string;
  productsServices: string;
  ordersCompleted: string;
  activeGroupsLabel: string;
  supportTicketsLabel: string;
  userGrowthOverTime: string;
  opportunitiesByStatus: string;
  postsByCategory: string;
  eventsParticipation: string;
  overviewTab: string;
  usersTab: string;
  contentTab: string;
  commerceTab: string;
  refreshButton: string;
  exportReportButton: string;

  // Audit Logs page
  totalLogsLabel: string;
  todaysActivity: string;
  uniqueUsers: string;
  criticalActions: string;
  analyticsButton: string;
  hideAnalyticsButton: string;
  refreshLogsButton: string;
  exportLogsButton: string;
  searchLogsPlaceholder: string;
  userTypeFilter: string;
  allUsersLabel: string;
  individualUser: string;
  allActionsLabel: string;
  allModulesLabel: string;
  dateRangeLabel: string;
  logsSelected: string;
  exportSelectedButton: string;
  timestampColumn: string;
  userColumn: string;
  actionColumn: string;
  moduleColumn: string;
  objectAffectedColumn: string;
  ipAddressColumn: string;
  noLogsFound: string;
  noLogsFoundDesc: string;
  
  // Additional page labels
  totalPosts: string;
  totalOpportunities: string;
  showingXOfYPosts: string;
  showingXOfYOpportunities: string;
  loadMore: string;
  loadingMore: string;
  showingXOfYMembers: string;
  showingXOfYRequests: string;
  revenueAllTime: string;
  listings: string;
  
  // Search placeholders
  searchPosts: string;
  searchOpportunities: string;
  searchEvents: string;
  searchListings: string;
  
  // Filter labels and options
  statusPlaceholder: string;
  mediaPlaceholder: string;
  visibilityPlaceholder: string;
  typePlaceholder: string;
  sortPlaceholder: string;
  unpublished: string;
  ongoing: string;
  completed: string;
  cancelled: string;
  newestFirst: string;
  oldestFirst: string;
  dateSoonest: string;
  dateLatest: string;
  priceLowToHigh: string;
  priceHighToLow: string;

  // Vendor / Escrow translations
  vendor: string;
  escrow: string;
  escrowSettings: string;
  escrowProtection: string;
  escrowMilestones: string;
  milestones: string;
  milestone: string;
  milestoneName: string;
  milestoneDescription: string;
  milestonePercentage: string;
  addMilestone: string;
  deleteMilestone: string;
  editMilestone: string;
  totalAllocation: string;
  buyerProtected: string;
  fundsHeldUntilDelivery: string;
  disputeWindow: string;
  timeToRaiseIssues: string;
  escrowFee: string;
  perTransaction: string;
  defaultMilestoneTemplate: string;
  setUpStandardMilestones: string;
  escrowConfiguration: string;
  fineTuneEscrowSettings: string;
  preferredCurrency: string;
  currencyForEscrow: string;
  minimumOrderAmount: string;
  ordersBelowSkipEscrow: string;
  autoReleaseAfterDays: string;
  autoReleaseNote: string;
  manualReleaseOnly: string;
  disputeWindowDays: string;
  daysToDispute: string;
  requireBuyerConfirmation: string;
  buyerMustConfirm: string;
  escrowFeeInfo: string;
  escrowFeeDescription: string;
  inEscrow: string;
  escrowStatus: string;
  releaseMilestone: string;
  currencyRates: string;
  exchangeRates: string;
  refreshRates: string;
  ratesUpdated: string;
  currencyConverter: string;
  convertAmounts: string;
  convertedAmount: string;
  platformDefaultCurrency: string;
  allNewOrdersUseCurrency: string;
  manualRateOverride: string;
  manualRateNote: string;
  secureTransactions: string;
  milestoneBasedPayments: string;
  // Services panel
  servicesTitle: string;
  servicesDescription: string;
  servicesSelectAll: string;
  servicesClearAll: string;
  servicesSave: string;
  servicesSaving: string;
  servicesSaved: string;
  servicesSavedDesc: string;
  servicesSaveFailed: string;

  // Roles & Admins
  rolesAdminsNav: string;
  rolesAdminsTitle: string;
  rolesAdminsSubtitle: string;
  rolesAdminsNoAccessTitle: string;
  rolesAdminsNoAccessDesc: string;
  rolesTabRoles: string;
  rolesTabAdmins: string;
  rolesDescription: string;
  rolesCreate: string;
  rolesEmpty: string;
  rolesSystem: string;
  rolesNoPermissions: string;
  rolesErrorLoad: string;
  rolesErrorCreate: string;
  rolesFormTitle: string;
  rolesFormSubtitle: string;
  rolesFormName: string;
  rolesFormNamePlaceholder: string;
  rolesFormDescriptionLabel: string;
  rolesFormDescriptionPlaceholder: string;
  rolesFormPermissions: string;
  rolesFormNameRequired: string;
  rolesFormPermissionsRequired: string;
  rolesFormSubmit: string;
  rolesFormCreated: string;
  adminsDescription: string;
  adminsCreate: string;
  adminsLookup: string;
  adminsLookupPlaceholder: string;
  adminsEmpty: string;
  adminsColAdmin: string;
  adminsColType: string;
  adminsColRoles: string;
  adminsColStatus: string;
  adminsNoRoles: string;
  adminsRevoke: string;
  adminsAssignRole: string;
  adminsActivate: string;
  adminsDeactivate: string;
  adminsRoleAssigned: string;
  adminsRoleRevoked: string;
  adminsStatusUpdated: string;
  adminsErrorLoad: string;
  adminsErrorLookup: string;
  adminsErrorRevoke: string;
  adminsErrorStatus: string;
  adminsErrorCreate: string;
  adminsErrorAssign: string;
  adminsFormTitle: string;
  adminsFormSubtitle: string;
  adminsFormEmail: string;
  adminsFormPassword: string;
  adminsFormPasswordHint: string;
  adminsFormType: string;
  adminsFormSubmit: string;
  adminsFormCreated: string;
  adminsFormEmailRequired: string;
  adminsFormPasswordRequired: string;
  adminsFormTypeRequired: string;
  adminsAssignFormTitle: string;
  adminsAssignFormSubtitle: string;
  adminsAssignFormRole: string;
  adminsAssignFormSubmit: string;

  // People — shown instead of a user id, which is never displayed
  unknownUser: string;
  errorTryAgain: string;
  profileLoadFailed: string;
  profileUpdateFailed: string;
  uploadStartFailed: string;
  passwordUpdateFailed: string;
  avatarUploadFailed: string;
  avatarTypeInvalid: string;
  avatarTooLarge: string;
  twoFactorPromptTitle: string;
  twoFactorPromptBody: string;
  twoFactorPromptTurnOn: string;
  twoFactorPromptLater: string;
  adminsColTwoStep: string;
  adminsTwoStepOn: string;
  adminsTwoStepOff: string;
  adminsResetTwoStep: string;
  adminsResetTwoStepTitle: string;
  adminsResetTwoStepBody: string;
  adminsResetTwoStepReason: string;
  adminsResetTwoStepConfirm: string;
  adminsResetTwoStepDone: string;
  adminsResetTwoStepNotFound: string;
  adminsResetTwoStepNotAllowed: string;
  adminsResetTwoStepSelf: string;
  adminsResetTwoStepRateLimited: string;
  adminsResetTwoStepFailed: string;
  twoFactorEnableFailed: string;
  twoFactorVerifyFailed: string;
  twoFactorDisableFailed: string;
  analyticsLoadFailed: string;
  ordersUnavailableTitle: string;
  ordersUnavailableDesc: string;
  yourAssociation: string;
  adminNotifTitle: string;
  adminNotifEmpty: string;
  adminNotifMarkAllRead: string;
  adminNotifLoadError: string;
  adminNotifUnread: string;
  adminNotifRefresh: string;
  unknownOrganisation: string;
  opportunityAmountInvalid: string;
  analyticsUnavailableTitle: string;
  analyticsUnavailableDesc: string;
  evRegTitle: string;
  evRegWhere: string;
  evRegInApp: string;
  evRegExternal: string;
  evRegUrlLabel: string;
  evRegUrlPlaceholder: string;
  evRegUrlHelp: string;
  evRegUrlInvalid: string;
  evRegAlreadyOne: string;
  evRegAlreadyOther: string;
  evRegFormTitle: string;
  evRegFormHelp: string;
  evRegDefaultBadge: string;
  evRegRequired: string;
  evRegRemove: string;
  evRegMoveUp: string;
  evRegMoveDown: string;
  evRegRestore: string;
  evRegAddDefaults: string;
  evRegAddQuestion: string;
  evRegQuestion: string;
  evRegQuestionPlaceholder: string;
  evRegAnswerType: string;
  evRegOptions: string;
  evRegOptionN: string;
  evRegAddOption: string;
  evRegRemoveOption: string;
  evRegExistingNote: string;
  evRegEmptyForm: string;
  evRegTypeText: string;
  evRegTypeTextarea: string;
  evRegTypeEmail: string;
  evRegTypePhone: string;
  evRegTypeNumber: string;
  evRegTypeDate: string;
  evRegTypeSelect: string;
  evRegTypeMultiselect: string;
  evRegTypeCheckbox: string;
  evRegDefaultFullName: string;
  evRegDefaultEmail: string;
  evRegDefaultPhone: string;
  evRegDefaultJobTitle: string;
  evRegErrLabelRequired: string;
  evRegErrLabelTooLong: string;
  evRegErrOptionsRequired: string;
  evRegErrOptionsTooMany: string;
  evRegErrOptionTooLong: string;
  evRegErrOptionsDuplicate: string;
  evRegErrTooMany: string;
  evRegErrForm: string;
  evRegSaveFormFailed: string;
  evRegViewAnswers: string;
  evRegAnswersTitle: string;
  evRegAnswersFor: string;
  evRegNoAnswers: string;
  evRegYes: string;
  evRegNo: string;
  evRegCsvQuantity: string;
  evRegExportCsv: string;
  evRegClose: string;
  evRegNothingToExport: string;
  evRegExportFailed: string;
  evRegColName: string;
  evRegColEmail: string;
  evRegColRegistered: string;
  evRegColTicket: string;
  evRegColRegistration: string;
  evRegColPayment: string;
  evRegColCheckIn: string;
  evRegLoadFailed: string;

  // Sidebar groups (merged menu) + Profile join policy
  navMenu: string;
  openMenu: string;
  navContent: string;
  navPeople: string;
  navSupport: string;
  inviteOnlyOption: string;
  paidSetOnPaymentTab: string;

  // Set-password page (email + one-time code)
  setPasswordTitle: string;
  setPasswordDescRequest: string;
  setPasswordDescReset: string;
  setPasswordEmail: string;
  setPasswordSendCode: string;
  setPasswordSending: string;
  setPasswordHaveCode: string;
  setPasswordCodeSent: string;
  setPasswordCode: string;
  setPasswordNewPassword: string;
  setPasswordConfirmPassword: string;
  setPasswordRules: string;
  setPasswordShow: string;
  setPasswordHide: string;
  setPasswordSubmit: string;
  setPasswordSubmitting: string;
  setPasswordResend: string;
  setPasswordDifferentEmail: string;
  setPasswordBackToLogin: string;
  setPasswordErrEmail: string;
  setPasswordErrCode: string;
  setPasswordErrTooShort: string;
  setPasswordErrTooLong: string;
  setPasswordErrUpper: string;
  setPasswordErrLower: string;
  setPasswordErrNumber: string;
  setPasswordErrSpecial: string;
  setPasswordErrMismatch: string;
  setPasswordErrInvalidCode: string;
  setPasswordErrWeak: string;
  setPasswordErrGeneric: string;
  setPasswordErrSend: string;
  setPasswordSuccessTitle: string;
  setPasswordSuccessBody: string;
  adminSecCodeLabel: string;
  adminSecRetry: string;
  adminSecCurrentPassword: string;
  adminSecLoginTitle: string;
  adminSecLoginSubtitle: string;
  adminSecLoginEmailPrompt: string;
  adminSecLoginTotpPrompt: string;
  adminSecLoginVerify: string;
  adminSecLoginVerifying: string;
  adminSecLoginBack: string;
  adminSecLoginResend: string;
  adminSecLoginResendIn: string;
  adminSecLoginResent: string;
  adminSecErrorsGeneric: string;
  adminSecErrorsCodeFormat: string;
  adminSecErrorsPasswordRequired: string;
  adminSecErrorsProfileFailed: string;
  adminSecErrorsPasswordFailed: string;
  adminSecErrorsADMIN_2FA_CODE_INVALID: string;
  adminSecErrorsADMIN_2FA_CODE_EXPIRED: string;
  adminSecErrorsADMIN_2FA_TOO_MANY_ATTEMPTS: string;
  adminSecErrorsADMIN_2FA_RESEND_COOLDOWN: string;
  adminSecErrorsADMIN_2FA_ALREADY_ENABLED: string;
  adminSecErrorsADMIN_2FA_NOT_ENABLED: string;
  adminSecErrorsADMIN_2FA_SETUP_NOT_STARTED: string;
  adminSecErrorsADMIN_2FA_UNAVAILABLE: string;
  adminSecErrorsADMIN_PASSWORD_INCORRECT: string;
  adminSecErrorsADMIN_PASSWORD_WEAK: string;
  adminSecErrorsADMIN_PROFILE_INVALID: string;
  adminSecErrorsADMIN_RESET_CODE_INVALID: string;
  adminSecErrorsADMIN_ACCOUNT_LOCKED: string;
  adminSecErrorsRATE_LIMITED: string;
  adminSecPasswordChangedTitle: string;
  adminSecPasswordChangedBody: string;
  adminSecProfileNameTooLong: string;
  adminSecProfilePhoneFormat: string;
  adminSecProfileSavedNote: string;
  adminSecTwoFactorTitle: string;
  adminSecTwoFactorDescription: string;
  adminSecTwoFactorStatusLabel: string;
  adminSecTwoFactorMethodOff: string;
  adminSecTwoFactorMethodApp: string;
  adminSecTwoFactorMethodEmail: string;
  adminSecTwoFactorLoading: string;
  adminSecTwoFactorTurnOff: string;
  adminSecTwoFactorUseApp: string;
  adminSecTwoFactorSwitchToApp: string;
  adminSecTwoFactorAppExplain: string;
  adminSecTwoFactorUseEmail: string;
  adminSecTwoFactorEmailExplain: string;
  adminSecTwoFactorAppTitle: string;
  adminSecTwoFactorAppSteps: string;
  adminSecTwoFactorPreparing: string;
  adminSecTwoFactorQrAlt: string;
  adminSecTwoFactorSecretHelp: string;
  adminSecTwoFactorSecretLabel: string;
  adminSecTwoFactorCopy: string;
  adminSecTwoFactorCopied: string;
  adminSecTwoFactorCopyFailed: string;
  adminSecTwoFactorConfirmEnable: string;
  adminSecTwoFactorEnabledTitle: string;
  adminSecTwoFactorEnabledApp: string;
  adminSecTwoFactorEnabledEmail: string;
  adminSecTwoFactorDisabledTitle: string;
  adminSecTwoFactorDisabledBody: string;
  adminSecTwoFactorEmailTitle: string;
  adminSecTwoFactorEmailSent: string;
  adminSecTwoFactorEmailSending: string;
  adminSecTwoFactorDisableTitle: string;
  adminSecTwoFactorDisableAppHelp: string;
  adminSecTwoFactorDisableEmailHelp: string;
  adminSecTwoFactorSendCode: string;
  setPasswordErrRateLimited: string;
};

const translations: Record<Language, TranslationKeys> = {
  en: {
    // Navigation
    dashboard: "Dashboard",
    members: "Members",
    posts: "Posts",
    events: "Events",
    marketplace: "Marketplace",
    orders: "Orders",
    groups: "Groups",
    opportunities: "Opportunities",
    tickets: "Support Tickets",
    auditLogs: "Audit Logs",
    settings: "Settings",
    profile: "Profile",
    logout: "Logout",
    analytics: "Analytics",
    associationProfile: "Association Profile",
    supportTickets: "Reports & complaints",

    // Quick Actions
    quickActions: "Quick Actions",
    newPost: "Post",
    newEvent: "Event",
    newOpportunity: "Opportunity",
    newListing: "Listing",

    // Settings
    settingsTitle: "Settings",
    settingsSubtitle: "Manage your preferences and account settings",
    languageAppearance: "Language & Appearance",
    languageAppearanceDesc: "Control the interface language and theme of your dashboard.",
    language: "Language",
    theme: "Theme",
    notifications: "Notifications",
    notificationsDesc: "Manage notification preferences for your account.",
    emailNotifications: "Email Notifications",
    pushNotifications: "Push Notifications",
    smsNotifications: "SMS Notifications",
    accessibility: "Accessibility",
    accessibilityDesc: "Accessibility settings to improve usability.",
    fontSize: "Font Size",
    highContrastMode: "High Contrast Mode",
    screenReaderSupport: "Screen Reader Support",
    securityPrivacy: "Security & Privacy",
    securityPrivacyDesc: "Manage account security settings.",
    changePassword: "Change Password",
    twoFactorAuth: "Two-Factor Authentication",
    sessionTimeout: "Session Timeout",
    idleTitle: "Still there?",
    idleBodyOne: "You'll be signed out in {{count}} second because of inactivity.",
    idleBodyOther: "You'll be signed out in {{count}} seconds because of inactivity.",
    idleStay: "Stay signed in",
    idleSignedOutTitle: "Signed out",
    idleSignedOutBody: "You were signed out after a period of inactivity. Sign in again to continue.",
    sessionEndedTitle: "Session ended",
    sessionEndedBody: "Your session could not be extended. Please sign in again.",
    saveSettings: "Save Settings",
    cancel: "Cancel",
    settingsSaved: "Settings saved successfully",

    // Common
    save: "Save",
    search: "Search",
    filter: "Filter",
    create: "Create",
    edit: "Edit",
    delete: "Delete",
    view: "View",
    confirm: "Confirm",
    loading: "Loading...",
    refresh: "Refresh",
    viewAll: "View all",
    saveChanges: "Save Changes",

    // Dashboard
    welcomeBack: "Welcome back",
    totalMembers: "Total Members",
    activeMembers: "Active Members (30d)",
    activePosts: "Posts (30d)",
    activeOpportunities: "Active Opportunities",
    upcomingEvents: "Upcoming Events",
    activeListings: "Active Listings",
    totalOrders: "Orders (30d)",
    revenue: "Revenue (30d)",
    recentActivity: "Recent Activity",
    last7Days: "Last 7 days",
    last30Days: "Last 30 days",
    last90Days: "Last 90 days",
    lastYear: "Last year",

    // Activity Feed
    newMemberJoined: "New member joined",
    newPostPublished: "New post published",
    newOrderReceived: "New order received",
    eventRegistration: "Event registration",
    membershipPending: "Membership pending",

    // Profile
    associationProfileSettings: "Association Profile & Settings",
    associationProfileSubtitle: "Manage your association's identity, privacy, monetization, branding, admin assignments and linked communities.",
    basicInfo: "Basic Info",
    contactInfo: "Contact",
    membership: "Membership",
    payment: "Payment",
    communities: "Communities",
    admins: "Admins",
    associationIdentity: "Association Identity",
    associationName: "Association Name",
    associationType: "Type of Association",
    privacyType: "Privacy Type",
    description: "Description",
    logo: "Logo",
    bannerImage: "Banner Image",
    uploadLogo: "Upload Logo",
    uploadBanner: "Upload Banner",
    primaryContactDetails: "Primary Contact Details",
    contactEmail: "Contact Email",
    contactPhone: "Contact Phone",
    website: "Website",
    address: "Address / Location",
    countriesServed: "Countries Served",
    memberPolicies: "Member Policies",
    joinPolicy: "Join Policy",
    whoCanPost: "Who Can Post",
    paidAssociation: "Paid Association",
    paymentType: "Payment Type",
    paymentAmount: "Payment Amount",
    linkedCommunities: "Linked Communities",
    adminAssignments: "Admin Assignments",

    // Members
    membersTitle: "Members",
    membersSubtitle: "Manage your association members",
    inviteMember: "Invite Member",
    totalMembersCount: "Total Members",
    pendingApprovals: "Pending Approvals",
    activeThisMonth: "Active This Month",
    memberSince: "Member Since",

    // Posts
    postsTitle: "Posts",
    postsSubtitle: "Create and manage association posts",
    createPost: "New Post",
    publishedPosts: "Published",
    draftPosts: "Drafts",
    scheduledPosts: "Scheduled",
    allStatus: "All Status",
    published: "Published",
    draft: "Draft",
    scheduled: "Scheduled",
    allMedia: "All Media",
    text: "Text",
    image: "Image",
    video: "Video",
    allVisibility: "All",
    membersOnly: "Members",
    public: "Public",

    // Events
    eventsTitle: "Events",
    eventsSubtitle: "Create and manage association events",
    createEvent: "Create Event",
    upcomingEventsCount: "Upcoming Events",
    totalRegistrations: "Total Registrations",
    ticketRevenue: "Ticket Revenue",
    avgAttendance: "Avg. Attendance",
    allTypes: "All Types",
    free: "Free",
    paid: "Paid",

    // Opportunities
    opportunitiesTitle: "Opportunities",
    opportunitiesSubtitle: "Manage job postings, volunteer roles, and funding opportunities",
    createOpportunity: "New Opportunity",
    openOpportunities: "Open",
    totalApplicants: "Total Applicants",
    shortlisted: "Shortlisted",
    job: "Job",
    volunteer: "Volunteer",
    training: "Training",
    funding: "Funding",
    scholarship: "Scholarship",

    // Marketplace
    marketplaceTitle: "Marketplace",
    marketplaceSubtitle: "Manage your association's products and services",
    addProductService: "Add Product/Service",
    lowStockItems: "Low Stock Items",
    product: "Product",
    service: "Service",

    // Orders

    // Groups
    groupsTitle: "Groups",
    groupsSubtitle: "Manage association chat groups",
    createGroup: "Create Group",
    activeGroups: "Active Groups",
    totalGroupMembers: "Total Members",

    // Tickets
    ticketsTitle: "Reports & complaints",
    ticketsSubtitle: "Manage support requests from members",
    createTicket: "Create Ticket",
    openTickets: "Open Tickets",
    resolvedTickets: "Resolved",
    avgResponseTime: "Avg. Response Time",

    // Audit Logs
    auditLogsTitle: "Audit Logs",
    auditLogsSubtitle: "View all user and admin actions within your association",
    exportLogs: "Export Logs",
    totalActions: "Total Actions",
    todayActions: "Today",
    thisWeekActions: "This Week",

    // Analytics
    analyticsTitle: "Analytics & Reports",
    analyticsSubtitle: "View comprehensive analytics for your association",
    exportReport: "Export Report",
    dateRange: "Date Range",
    today: "Today",
    thisWeek: "This Week",
    thisMonth: "This Month",
    thisQuarter: "This Quarter",
    thisYear: "This Year",
    customRange: "Custom Range",

    // Login
    adminLogin: "Admin Login",
    loginSubtitle: "Sign in to access your admin dashboard",
    email: "Email",
    password: "Password",
    rememberMe: "Remember Me",
    forgotPassword: "Forgot Password?",
    login: "Login",
    loggingIn: "Logging in...",
    sendResetLink: "Send Reset Link",

    // Themes
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
    systemDefault: "System Default",

    // Font sizes
    small: "Small",
    medium: "Medium",
    large: "Large",
    extraLarge: "Extra Large",

    // Time periods
    minutes15: "15 minutes",
    minutes30: "30 minutes",
    hour1: "1 hour",
    hours4: "4 hours",
    never: "Never",

    // Association Admin
    associationAdmin: "Association Admin",
    switchAssociation: "Switch Association",

    // Additional common
    actions: "Actions",
    status: "Status",
    type: "Type",
    time: "Time",
    name: "Name",
    role: "Role",
    phone: "Phone",
    all: "All",
    active: "Active",
    inactive: "Inactive",
    pending: "Pending",
    suspended: "Suspended",
    rejected: "Rejected",
    remove: "Remove",
    add: "Add",
    update: "Update",
    success: "Success",
    error: "Error",
    warning: "Warning",
    info: "Info",
    clearFilters: "Clear Filters",
    sortBy: "Sort By",
    ascending: "Ascending",
    descending: "Descending",
    newest: "Newest",
    oldest: "Oldest",
    engagementTrend: "Engagement Trend",
    comments: "Comments",
    likes: "Likes",
    manageAdmins: "Manage Association Admins",
    assignNewAdmin: "Assign New Admin",
    linkCommunities: "Link Communities",
    communityName: "Community Name",
    unlink: "Unlink",
    linkRequestSent: "Request sent: waiting for the community's approval",
    linkRequestLinked: "Linked",
    linkFailed: "Couldn't link the community",
    outgoingLinkRequests: "Outgoing link requests",
    outgoingLinkRequestsDesc: "Requests this association has sent to be linked to a community.",
    noOutgoingLinkRequests: "No link requests yet.",
    linkRequestStatusPending: "Pending",
    linkRequestStatusApproved: "Approved",
    linkRequestStatusDeclined: "Declined",
    withdrawRequest: "Withdraw request",
    withdrawRequestAria: "Withdraw link request to {name}",
    linkRequestWithdrawn: "Request withdrawn",
    withdrawFailed: "Couldn't withdraw the request",
    linkRequestsLoadError: "Couldn't load link requests.",
    unknownCommunity: "Unknown community",
    requestedOn: "Requested {date}",
    linkRequestsRetry: "Try again",
    linkCommunityTitle: "Link a community",
    linkCommunityHelp: "Only public communities can be requested. The community's admins approve the link.",
    communityPickerLabel: "Community",
    communityPickerPlaceholder: "Search public communities by name",
    pickerMinChars: "Type at least {count} characters to search.",
    pickerSearching: "Searching…",
    communityPickerNoResults: "No public communities match. Try another name.",
    pickerError: "Search isn't available right now. Try again in a moment.",
    communityPickerResultsOne: "{count} community found",
    communityPickerResultsOther: "{count} communities found",
    pickerSelected: "Selected: {name}",
    pickerClear: "Clear selection",
    communityAlreadyLinked: "Already linked",
    communityRequestPending: "Request pending",
    communityMembersCount: "{count} members",
    sendLinkRequest: "Send link request",
    sendingLinkRequest: "Sending…",
    pageLoadFailed: "This page couldn't be loaded",
    pageLoadFailedHint: "The app may have been updated while it was open. Reload to get the latest version.",
    reloadPage: "Reload",
    personPickerLabel: "Find a person",
    personPickerPlaceholder: "Search by name or @username",
    personPickerNoResults: "No people found. Try another name or @username.",
    personPickerResultsOne: "{count} person found",
    personPickerResultsOther: "{count} people found",
    invitePersonLabel: "Invite a person",
    inviteSentTitle: "Invitation sent",
    inviteSentDesc: "{name} has been invited to join.",
    inviteAlreadyMemberTitle: "Already a member",
    inviteAlreadyMemberDesc: "{name} is already a member, so no invitation was sent.",
    inviteAlreadyRequestedTitle: "Already asked to join",
    inviteAlreadyRequestedDesc: "{name} has a join request waiting. Review it under Pending.",
    inviteFailed: "Couldn't send the invitation",
    groupInviteDescription: "Search for a person by name or @username. They'll appear under the Invitations tab until they accept.",
    assignAdminMemberHint: "Only existing members of this association can be made admins or moderators.",
    assignAdminFailed: "Couldn't assign the admin",
    roleChangeRefusedTitle: "Role change not allowed yet",
    roleChangeRefusedDesc: "The server doesn't yet accept role changes from this console. Nothing was changed. Ask a platform admin to make this change for now.",
    removeAdminFailed: "Couldn't remove the admin",
    applicantsSearchPlaceholder: "Search applicants by name",
    analyticsNotAvailable: "Not available",
    analyticsThisPeriod: "+{count} this period",
    trendMembers: "Members",
    seriesNotAvailable: "{series}: not available",
    memberTrendNoData: "Member growth isn't available right now.",
    chartLegend: "Chart legend",
    primaryAdmin: "Primary Admin",
    admin: "Admin",
    subscriptionPeriod: "Subscription Period",
    paymentCurrency: "Payment Currency",
    oneTime: "One-time",
    subscription: "Subscription",
    monthly: "Monthly",
    quarterly: "Quarterly",
    yearly: "Yearly",
    openAnyone: "Open (Anyone Can Join)",
    approvalRequired: "Approval Required",
    adminsOnly: "Admins Only",
    publicType: "Public",
    privateType: "Private",
    member: "Member",
    subAdmin: "Sub-admin",
    viewProfile: "View Profile",
    changeRole: "Change Role",
    removeMember: "Remove Member",
    noMembersYet: "No members yet",
    inviteFirstMembers: "Invite your first members to start building your association.",
    searchByNamePhoneEmail: "Search by name, phone, or email",
    membershipStatus: "Membership Status",
    paymentStatus: "Payment Status",
    allPayment: "All Payment",
    allRoles: "All Roles",
    paidStatus: "Paid",
    unpaidStatus: "Unpaid",
    expiredStatus: "Expired",
    subscriptionActive: "Subscription Active",
    subscriptionFailed: "Subscription Failed",
    pendingApproval: "Pending Approval",
    leftAssociation: "Left Association",
    nameAZ: "Name A-Z",
    nameZA: "Name Z-A",
    joinDateNewest: "Join Date (Newest)",
    joinDateOldest: "Join Date (Oldest)",
    joinDate: "Join Date",
    postActions: "Post Actions",
    drafts: "Drafts",
    pinned: "Pinned",
    filters: "Filters",
    mediaType: "Media Type",
    visibility: "Visibility",
    pickDateRange: "Pick a date range",
    clearAllFilters: "Clear All Filters",
    archived: "Archived",
    removed: "Removed",
    link: "Link",
    noPostsYet: "No posts yet",
    createFirstPost: "Create your first post to engage members",
    selectAll: "Select all",
    select: "Select",
    titleExcerpt: "Title / Excerpt",
    media: "Media",
    author: "Author",
    engagement: "Engagement",
    publishedAt: "Published At",
    schedule: "Schedule",
    unpin: "Unpin",
    pinToTop: "Pin to Top",
    viewDetails: "View Details",
    editEvent: "Edit Event",
    manageRegistrations: "Manage Registrations",
    unpublish: "Unpublish",
    publish: "Publish",
    deleteEvent: "Delete Event",
    registered: "registered",
    virtualEvent: "Virtual Event",

    // Opportunities
    noOpportunitiesYet: "No opportunities yet",
    createFirstOpportunity: "Create your first opportunity to start receiving applicants",
    opportunityActions: "Opportunity Actions",
    closed: "Closed",
    openDetails: "Open Details",
    closeApplications: "Close Applications",
    viewApplicants: "View Applicants",
    applicants: "Applicants",
    deadline: "Deadline",
    open: "Open",
    other: "Other",
    quickTips: "Quick Tips",
    tipScreeningQuestions: "Use screening questions to reduce irrelevant applications.",
    tipDeadline: "Set an application deadline to automatically close applications.",
    tipCVUploads: "Require CV uploads for job applications.",

    // Dashboard
    vsLastMonth: "vs last month",

    // Modal translations
    editEventLabel: "Edit Event",
    basicInformation: "Basic Information",
    scheduleLocation: "Schedule & Location",
    ticketingCapacity: "Ticketing & Capacity",
    visibilitySettings: "Visibility & Settings",
    eventTitle: "Event Title",
    enterEventTitle: "Enter event title",
    eventDescription: "Description",
    enterEventDescription: "Enter a detailed description of the event",
    bannerImageLabel: "Banner Image",
    clickToUpload: "Click to upload or drag and drop",
    dragAndDrop: "drag and drop",
    imageFormat: "PNG, JPG up to 5MB",
    eventDate: "Event Date",
    pickDate: "Pick a date",
    startTime: "Start Time",
    endTime: "End Time",
    eventTypeLabel: "Event Type",
    inPerson: "In-Person",
    virtual: "Virtual",
    location: "Location",
    enterVenueAddress: "Enter physical venue address",
    eventLocationLegend: "Event location",
    eventVenue: "Venue name",
    eventVenuePh: "e.g. Town Hall",
    eventAddress: "Street address",
    eventAddressPh: "Street and number",
    eventCity: "City",
    eventCityPh: "e.g. Accra",
    eventCountry: "Country",
    eventCountryPh: "e.g. Ghana",
    eventLocationRequired: "This field is required.",
    eventLocationTooLong: "Too long (200 characters at most).",
    coverNoImage: "No cover image",
    coverTypeError: "Use a PNG, JPG, WebP or GIF image.",
    coverSizeError: "The image must be 5MB or smaller.",
    virtualLinkLabel: "Virtual Link",
    addVirtualLink: "Add Zoom/Google Meet link",
    isPaidEvent: "Is this a paid event?",
    enableTicketPrice: "Enable to set a ticket price",
    currency: "Currency",
    ticketPrice: "Ticket Price",
    limitParticipants: "Limit Participants?",
    setMaxAttendees: "Set a maximum number of attendees",
    maxParticipants: "Max Participants",
    publishEventNow: "Publish Event Now?",
    makeEventVisible: "Make the event visible to members immediately",
    sendNotification: "Send Notification to Members?",
    notifyAllMembers: "Notify all association members about this event",
    allowCommentsLabel: "Allow Comments",
    letMembersComment: "Let members comment on this event",
    back: "Back",
    next: "Next",

    // Delete modal translations
    deleteEventTitle: "Delete Event",
    deleteEventConfirm: "Are you sure you want to delete",
    allRegistrationsLost: "All registrations will be lost.",
    eventRemovedFromFeeds: "Event will be removed from member feeds.",

    // Post modal translations
    editPost: "Edit Post",
    draftSavedAt: "Draft saved at",
    content: "Content",
    options: "Options",
    moderation: "Moderation",
    title: "Title",
    titlePlaceholder: "Short, descriptive title (max 150 chars)",
    body: "Body",
    bodyPlaceholder: "Write your post here... Use @ to mention, # for tags",
    tags: "Tags",
    addTag: "Add a tag",
    membersLimitVisibility: "Members limits visibility to association members only",
    allowComments: "Allow Comments",
    letMembersCommentPost: "Let members comment on this post",
    uploadImagesVideo: "Upload Images or Video",
    maxMediaSize: "Max 8 images (10MB each) or 1 video (500MB). Cannot mix both.",
    uploadImages: "Upload Images",
    uploadVideo: "Upload Video",
    accessibilityRequirement: "Accessibility Requirement",
    accessibilityNote: "All images require alt text for accessibility. You'll be prompted to add descriptions after upload.",
    pinToTopLabel: "Pin to Top",
    pinToTopNote: "Only one pinned post allowed. Pinning will unpin previous.",
    allowReactions: "Allow Reactions",
    letMembersReact: "Let members react to this post",
    notifyMembersLabel: "Notify Members",
    notifyMembersNote: "Send in-app & email notifications based on preferences",
    schedulePublish: "Schedule Publish",
    setScheduleOptional: "Set schedule (optional)",
    autoPublishNote: "Set a future date/time to auto-publish",
    requireReview: "Require Review Before Publish",
    requireReviewNote: "Post will be pending until approved",
    contentWarning: "Content Warning",
    contentWarningNone: "None",
    contentWarningSensitive: "Contains Sensitive Content",
    contentWarningAge: "Age 18+",
    contentWarningNote: "Posts with content warnings will display a warning before showing content",
    preview: "Preview",
    saveDraft: "Save Draft",
    composerInsertHashtag: "Insert a hashtag",
    composerHashtagSuggestions: "Hashtag suggestions",
    composerMentionSuggestions: "Mention suggestions",
    composerSearching: "Searching…",
    composerPlaceholder: "Write your post content... Type @ to mention a user, community or association, or # to add a hashtag.",
    composerDraftRestored: "Draft restored",
    composerDraftRestoredDesc: "We restored your unpublished text from this browser.",
    composerDiscardDraft: "Discard draft",
    composerDraftSaved: "Draft saved",
    composerDraftSavedDesc: "Kept in this browser only. It is removed when you sign out.",
    composerDraftDiscarded: "Draft discarded",
    composerAttachmentsNotSaved: "Attachments are not kept in drafts.",
    composerOppHint: "Looks like you're sharing an opportunity. Add details so members can find it and apply.",
    composerOppAddDetails: "Add details",
    composerOppNotNow: "Not now",
    composerOppToolbar: "Add job or opportunity",
    composerOppAttached: "Opportunity attached",
    composerOppEdit: "Edit details",
    composerOppRemove: "Remove opportunity",
    composerOppBadge: "Opportunity",
    composerOppBadgeLink: "View in Opportunities",
    composerOppDlgTitle: "Opportunity details",
    composerOppDlgDesc: "These details create a listing people can find and apply to. Applications are reviewed under Opportunities.",
    composerOppFTitle: "Title",
    composerOppFDescription: "Description",
    composerOppFType: "Type",
    composerOppFAudience: "Who can see it",
    composerOppAudPublic: "Everyone",
    composerOppAudMembers: "Members only",
    composerOppFApply: "How to apply",
    composerOppApplyForm: "Apply in the platform",
    composerOppApplyLink: "External link",
    composerOppApplyEmail: "By email",
    composerOppFLink: "Application link",
    composerOppFEmail: "Application email",
    composerOppFLocation: "Location",
    composerOppFDelivery: "Work mode",
    composerOppFCommitment: "Commitment",
    composerOppNotSet: "Not specified",
    composerOppFPayMin: "Pay from",
    composerOppFPayMax: "Pay up to",
    composerOppFCurrency: "Currency",
    composerOppFDeadline: "Application deadline",
    composerOppPayHint: "Enter amounts as normal figures, e.g. 2500.50.",
    composerOppSave: "Save details",
    composerOppCancel: "Cancel",
    composerOppErrTitle: "Enter a title (up to 200 characters).",
    composerOppErrDescription: "Enter a description.",
    composerOppErrLink: "Enter a valid link starting with https://",
    composerOppErrEmail: "Enter a valid email address.",
    composerOppErrPay: "Enter pay as a number, e.g. 2500 or 2500.50.",
    composerOppErrPayRange: "The minimum pay cannot be higher than the maximum.",
    composerOppErrDeadline: "The deadline cannot be in the past.",
    composerOppErrOwnerMismatch: "This opportunity doesn't belong to the account you are posting as. Nothing was posted.",
    composerOppErrFailed: "The post and opportunity could not be published. Nothing was posted. Please try again.",
    composerOppErrRateLimited: "You're posting too quickly. Please wait a moment and try again.",
    composerOppPostedTitle: "Post and opportunity published",
    composerOppPostedDesc: "Applications will appear under Opportunities.",
    composerOppType_EMPLOYMENT: "Employment",
    composerOppType_INTERNSHIP: "Internship",
    composerOppType_CONTRACT: "Contract",
    composerOppType_VOLUNTEER: "Volunteer",
    composerOppType_SCHOLARSHIP: "Scholarship",
    composerOppType_GRANT: "Grant",
    composerOppType_FELLOWSHIP: "Fellowship",
    composerOppType_PROGRAM: "Programme",
    composerOppType_INVESTMENT: "Investment",
    composerOppType_INITIATIVE: "Initiative",
    composerOppDel_REMOTE: "Remote",
    composerOppDel_IN_PERSON: "In person",
    composerOppDel_HYBRID: "Hybrid",
    composerOppDel_ONLINE: "Online",
    composerOppCom_FULL_TIME: "Full-time",
    composerOppCom_PART_TIME: "Part-time",
    composerOppCom_CONTRACT: "Contract",
    composerOppCom_ONE_TIME: "One-time",
    composerOppCom_FLEXIBLE: "Flexible",
    composerOppCom_PROJECT_BASED: "Project-based",
    composerOppCom_ONGOING: "Ongoing",
    titleRequired: "Title Required",
    titleRequiredDesc: "Please enter a title before publishing.",
    contentRequired: "Content Required",
    contentRequiredDesc: "Please add body text or media before publishing.",

    // Delete post modal
    deletePost: "Delete Post",
    deletePostConfirm: "Are you sure you want to delete",
    commentsReactionsRemoved: "All comments and reactions will be removed",
    auditRecordKept: "An audit record will be kept for compliance",

    // Member modals
    inviteVia: "Invite Via",
    emailAddress: "Email Address",
    phoneNumber: "Phone Number",
    shareableLink: "Shareable Link",
    joinLink: "Join Link",
    shareLinkNote: "Share this link with anyone you want to invite.",
    sendInvite: "Send Invite",
    sending: "Sending...",
    invitationSent: "Invitation sent successfully",
    inviteSentTo: "Invite sent to",
    selectRole: "Select Role",
    roleUpdated: "Role updated",
    roleChangedTo: "'s role has been changed to",
    updateRole: "Update Role",
    updating: "Updating...",
    promotingToAdmin: "Promoting a member to Admin gives them full control over the association.",
    demotingAdmin: "Demoting an Admin may lock you out if no admins remain.",
    removeConfirm: "Are you sure you want to remove",
    loseAccessImmediately: "from the association? They will lose access immediately.",
    removingAdminWarning: "Removing an admin requires confirmation. Make sure there is at least one admin remaining.",
    activeSubscriptionWarning: "This member has an active subscription. It will be automatically canceled upon removal.",
    memberRemoved: "Member removed",
    memberRemovedDesc: "has been removed from the association.",
    removing: "Removing...",

    // Orders page translations
    refundedStatus: "Refunded",
    fulfilledStatus: "Fulfilled",
    cancelledStatus: "Cancelled",

    // Tickets page translations
    ticketId: "Ticket ID",
    user: "User",
    category: "Category",
    subject: "Subject",
    priority: "Priority",
    assignedTo: "Assigned To",
    created: "Created",
    totalTickets: "Total Tickets",
    inProgress: "In Progress",
    resolved: "Resolved",
    hideAnalytics: "Hide Analytics",
    showAnalytics: "Analytics",
    searchByIdUserSubject: "Search by ID, user, or subject",
    allPriority: "All Priority",
    allCategories: "All Categories",
    low: "Low",
    high: "High",
    urgent: "Urgent",
    technical: "Technical",
    billing: "Billing",
    productInquiry: "Product Inquiry",
    general: "General",
    unassigned: "Unassigned",
    assignTo: "Assign",
    changeStatus: "Change Status",
    addReply: "Add Comment",
    closeTicket: "Close Ticket",
    noTicketsYet: "Tickets will appear here when users submit issues or inquiries.",

    // Groups page translations
    privacy: "Privacy",
    privateGroup: "Private",
    publicGroup: "Public",
    createdOn: "Created",
    editGroup: "Edit Group",
    deleteGroup: "Delete Group",
    manageMembers: "Manage Members",
    inviteLink: "Invite Link",

    // Marketplace translations
    featured: "Featured",
    unlimited: "Unlimited",
    outOfStock: "Out of stock",
    inStock: "in stock",
    editListing: "Edit Listing",
    deleteListing: "Delete Listing",
    unpublishListing: "Unpublish",
    publishListing: "Publish",
    addListing: "Add Product/Service",
    basicInformationStep: "Basic Information",
    pricingInventory: "Pricing & Inventory",
    visibilityOptions: "Visibility & Options",
    enterProductServiceName: "Enter product/service name",
    enterDetailedDescription: "Enter a detailed description",
    selectCategory: "Select category",
    typeAndPressEnter: "Type and press Enter to add tags",
    mainImageRequired: "Main Image",
    clickUploadOrDrag: "Click to upload or drag and drop",
    unlimitedInventory: "Unlimited Inventory",
    noStockLimit: "No stock limit for this product",
    inventoryQuantity: "Inventory Quantity",
    quantityAvailable: "Quantity available",
    allowPreorders: "Allow Pre-orders",
    acceptOrdersBeforeStock: "Accept orders before stock is available",
    publishNow: "Publish Now?",
    makeListingVisible: "Make listing visible in the marketplace immediately",
    allowReviews: "Allow Reviews?",
    letCustomersReview: "Let customers leave reviews on this listing",
    featuredListing: "Featured Listing?",
    highlightListing: "Highlight this listing in the marketplace",
    saveDraftListing: "Save Draft",
    saveAndPublish: "Save & Publish",
    listingDetails: "Listing Details",
    unlimitedStock: "Unlimited stock",
    overview: "Overview",
    reviews: "Reviews",
    statistics: "Statistics",
    views: "Views",
    noReviewsYet: "No reviews yet",
    reviewsDisabled: "Reviews are disabled for this listing",

    // Order/Marketplace modals
    deleteListingTitle: "Delete Listing",
    deleteListingConfirm: "Are you sure you want to delete",
    ordersWillRemain: "All orders for this listing will remain, but listing will not be visible to users.",

    // Ticket modals
    createSupportTicket: "Create Support Ticket",
    userName: "User Name",
    enterUserName: "Enter user's name",
    enterUserEmail: "Enter user's email",
    briefSummary: "Brief summary of the issue",
    detailedExplanation: "Detailed explanation of the issue",
    attachments: "Attachments",
    addFiles: "Add Files",
    ticketCreated: "Ticket Created",
    ticketCreatedDesc: "Support ticket has been created successfully.",
    validationError: "Validation Error",
    fillRequiredFields: "Please fill in all required fields.",
    ticketDetails: "Ticket Details",
    lastUpdated: "Last Updated",
    issueDescription: "Issue Description",
    assign: "Assign",
    notifyUser: "Notify User",
    noCommentsYet: "No comments yet",
    writeComment: "Write a comment...",
    internalNote: "Internal",
    internalNoteNotVisible: "Internal note (not visible to user)",
    commentAdded: "Comment Added",
    internalNoteAdded: "Internal note added.",
    commentSentToUser: "Comment sent to user.",
    userNotifiedDesc: "A notification has been sent to the user.",
    assignTicket: "Assign Ticket",
    selectAdmin: "Select admin",
    noteOptional: "Note (Optional)",
    noteToAdmin: "Optional note to assigned admin",
    ticketAssigned: "Ticket Assigned",
    ticketAssignedTo: "Ticket has been assigned to",
    updateStatusTitle: "Update Status",
    selectStatus: "Select status",
    statusUpdated: "Status Updated",
    statusUpdatedTo: "Ticket status has been updated to",
    closeTicketTitle: "Close Ticket",
    closeTicketConfirm: "Are you sure you want to close this ticket? User will be notified.",
    ticketClosed: "Ticket Closed",
    ticketClosedDesc: "The ticket has been closed and user has been notified.",

    // Card labels
    applicantsLabel: "applicants",
    noOpportunitiesYetDesc: "Create your first opportunity to start receiving applicants",

    // PostsCardView
    noPostsYetDesc: "No posts yet",
    createFirstPostToEngage: "Create your first post to engage members",

    // RegistrationsDrawer
    registrations: "Registrations",
    forEvent: "For",
    searchAttendees: "Search attendees...",
    allPayments: "All Payments",
    allCheckInStatus: "All Status",
    checkedIn: "Checked In",
    notCheckedIn: "Not Checked In",
    refundedPayment: "Refunded",
    attendee: "Attendee",
    contact: "Contact",
    registeredAt: "Registered",
    markAsCheckedIn: "Mark as Checked In",
    resendTicket: "Resend Ticket",
    removeAttendee: "Remove Attendee",
    noRegistrationsYet: "No registrations yet",
    shareEventToAttract: "Share this event to attract participants.",

    // ApplicantsDrawer
    forOpportunity: "For",
    searchByNameEmailPhone: "Search by name, email, phone",
    bulkActions: "Bulk Actions",
    shortlistSelected: "Shortlist Selected",
    messageSelected: "Message Selected",
    rejectSelected: "Reject Selected",
    noApplicantsYet: "No applicants yet",
    applicantsWillAppear: "Applicants will appear here after your opportunity is published",
    appliedAt: "Applied At",
    score: "Score",
    viewApplication: "View Application",
    shortlist: "Shortlist",
    message: "Message",
    reject: "Reject",
    markHired: "Mark Hired",
    hired: "Hired",
    withdrawn: "Withdrawn",

    // Analytics page
    totalUsersLabel: "Total Users",
    activePostsLabel: "Active Posts",
    eventsCreated: "Events Created",
    productsServices: "Products/Services",
    ordersCompleted: "Orders Completed",
    activeGroupsLabel: "Active Groups",
    supportTicketsLabel: "Support Tickets",
    userGrowthOverTime: "User Growth Over Time",
    opportunitiesByStatus: "Opportunities by Status",
    postsByCategory: "Posts by Category",
    eventsParticipation: "Events Participation Over Time",
    overviewTab: "Overview",
    usersTab: "Users",
    contentTab: "Content",
    commerceTab: "Commerce",
    refreshButton: "Refresh",
    exportReportButton: "Export Report",

    // Audit Logs page
    totalLogsLabel: "Total Logs",
    todaysActivity: "Today's Activity",
    uniqueUsers: "Unique Users",
    criticalActions: "Critical Actions",
    analyticsButton: "Analytics",
    hideAnalyticsButton: "Hide Analytics",
    refreshLogsButton: "Refresh",
    exportLogsButton: "Export Logs",
    searchLogsPlaceholder: "Search logs by user, action, or object",
    userTypeFilter: "User Type",
    allUsersLabel: "All Users",
    individualUser: "Individual",
    allActionsLabel: "All Actions",
    allModulesLabel: "All Modules",
    dateRangeLabel: "Date Range",
    logsSelected: "log(s) selected",
    exportSelectedButton: "Export Selected",
    timestampColumn: "Timestamp",
    userColumn: "User",
    actionColumn: "Action",
    moduleColumn: "Module",
    objectAffectedColumn: "Object Affected",
    ipAddressColumn: "IP Address",
    noLogsFound: "No logs found",
    noLogsFoundDesc: "No audit log entries match your current filters.",
    
    // Additional page labels
    totalPosts: "Total Posts",
    totalOpportunities: "Total Opportunities",
    showingXOfYPosts: "Showing {filtered} of {total} posts",
    showingXOfYOpportunities: "Showing {filtered} of {total} opportunities",
    loadMore: "Load more",
    loadingMore: "Loading more…",
    showingXOfYMembers: "Showing {loaded} of {total} members",
    showingXOfYRequests: "Showing {loaded} of {total} requests",
    revenueAllTime: "Revenue (All Time)",
    listings: "Listings",
    
    // Search placeholders
    searchPosts: "Search posts...",
    searchOpportunities: "Search opportunities...",
    searchEvents: "Search events...",
    searchListings: "Search listings...",
    
    // Filter labels and options
    statusPlaceholder: "Status",
    mediaPlaceholder: "Media",
    visibilityPlaceholder: "Visibility",
    typePlaceholder: "Type",
    sortPlaceholder: "Sort",
    unpublished: "Unpublished",
    ongoing: "Ongoing",
    completed: "Completed",
    cancelled: "Cancelled",
    newestFirst: "Newest First",
    oldestFirst: "Oldest First",
    dateSoonest: "Date (Soonest)",
    dateLatest: "Date (Latest)",
    priceLowToHigh: "Price: Low to High",
    priceHighToLow: "Price: High to Low",

    // Vendor / Escrow translations
    vendor: "Vendor",
    escrow: "Escrow",
    escrowSettings: "Escrow Settings",
    escrowProtection: "Escrow Protection",
    escrowMilestones: "Escrow & Milestones",
    milestones: "Milestones",
    milestone: "Milestone",
    milestoneName: "Milestone Name",
    milestoneDescription: "Description (optional)",
    milestonePercentage: "Percentage",
    addMilestone: "Add Milestone",
    deleteMilestone: "Delete Milestone",
    editMilestone: "Edit Milestone",
    totalAllocation: "Total Allocation",
    buyerProtected: "Buyer Protected",
    fundsHeldUntilDelivery: "Funds held until delivery",
    disputeWindow: "Dispute Window",
    timeToRaiseIssues: "Time to raise issues",
    escrowFee: "Escrow Fee",
    perTransaction: "Per transaction",
    defaultMilestoneTemplate: "Default Milestone Template",
    setUpStandardMilestones: "Set up your standard payment milestones for new orders",
    escrowConfiguration: "Escrow Configuration",
    fineTuneEscrowSettings: "Fine-tune your escrow and release settings",
    preferredCurrency: "Preferred Currency",
    currencyForEscrow: "Currency for your escrow transactions",
    minimumOrderAmount: "Minimum Order Amount",
    ordersBelowSkipEscrow: "Orders below this amount skip escrow",
    autoReleaseAfterDays: "Auto-Release After (Days)",
    autoReleaseNote: "Days to auto-release funds if buyer doesn't confirm. Set 0 for manual only.",
    manualReleaseOnly: "Manual release only - buyer must confirm each milestone",
    disputeWindowDays: "Dispute Window (Days)",
    daysToDispute: "Days buyer can dispute after delivery",
    requireBuyerConfirmation: "Require Buyer Confirmation",
    buyerMustConfirm: "Buyer must explicitly confirm each milestone before funds release",
    escrowFeeInfo: "Escrow Fee Information",
    escrowFeeDescription: "A fee is applied to each transaction to cover payment processing and dispute resolution services.",
    inEscrow: "In Escrow",
    escrowStatus: "Escrow Status",
    releaseMilestone: "Release Milestone",
    currencyRates: "Currency & Exchange Rates",
    exchangeRates: "Exchange Rates",
    refreshRates: "Refresh Rates",
    ratesUpdated: "Exchange rates have been refreshed from the latest market data.",
    currencyConverter: "Currency Converter",
    convertAmounts: "Convert amounts between currencies using current rates",
    convertedAmount: "Converted Amount",
    platformDefaultCurrency: "Platform Default Currency",
    allNewOrdersUseCurrency: "All new orders will use this currency by default",
    manualRateOverride: "Manual Rate Override",
    manualRateNote: "Manually edited rates will not update when refreshing. Use this for custom rates or when API rates are unavailable.",
    secureTransactions: "Secure your transactions with milestone-based payments",
    milestoneBasedPayments: "Milestone-based payments",
    // Services panel
    servicesTitle: "Services",
    servicesDescription:
      "Choose which member-facing modules are enabled for your association. All services are enabled by default — uncheck the ones you don't want.",
    servicesSelectAll: "Select all",
    servicesClearAll: "Clear all",
    servicesSave: "Save services",
    servicesSaving: "Saving...",
    servicesSaved: "Services updated",
    servicesSavedDesc: "Your enabled services were saved successfully.",
    servicesSaveFailed: "Unable to save services.",

    // Roles & Admins
    rolesAdminsNav: "Roles & Admins",
    rolesAdminsTitle: "Roles & Admins",
    rolesAdminsSubtitle: "Manage roles and admin accounts for your association",
    rolesAdminsNoAccessTitle: "Access restricted",
    rolesAdminsNoAccessDesc:
      "You don't have permission to manage roles and admins for this association.",
    rolesTabRoles: "Roles",
    rolesTabAdmins: "Admins",
    rolesDescription:
      "Define custom roles and the permissions they grant within your association.",
    rolesCreate: "Create role",
    rolesEmpty: "No roles yet. Create your first role to get started.",
    rolesSystem: "System",
    rolesNoPermissions: "No permissions",
    rolesErrorLoad: "Unable to load roles.",
    rolesErrorCreate: "Unable to create role.",
    rolesFormTitle: "Create a role",
    rolesFormSubtitle: "Name the role and choose which permissions it grants.",
    rolesFormName: "Role name",
    rolesFormNamePlaceholder: "e.g. Content Moderator",
    rolesFormDescriptionLabel: "Description (optional)",
    rolesFormDescriptionPlaceholder: "What is this role for?",
    rolesFormPermissions: "Permissions",
    rolesFormNameRequired: "Please enter a role name.",
    rolesFormPermissionsRequired: "Select at least one permission.",
    rolesFormSubmit: "Create role",
    rolesFormCreated: "Role created",
    adminsDescription:
      "Manage admin accounts and their role assignments within your association.",
    adminsCreate: "Add admin",
    adminsLookup: "Look up",
    adminsLookupPlaceholder: "Look up an admin by ID",
    adminsEmpty: "No admins to show yet. Add an admin or look one up by ID.",
    adminsColAdmin: "Admin",
    adminsColType: "Type",
    adminsColRoles: "Roles",
    adminsColStatus: "Status",
    adminsNoRoles: "No roles",
    adminsRevoke: "Revoke role",
    adminsAssignRole: "Assign role",
    adminsActivate: "Activate",
    adminsDeactivate: "Deactivate",
    adminsRoleAssigned: "Role assigned",
    adminsRoleRevoked: "Role revoked",
    adminsStatusUpdated: "Status updated",
    adminsErrorLoad: "Unable to load admins.",
    adminsErrorLookup: "Admin not found.",
    adminsErrorRevoke: "Unable to revoke role.",
    adminsErrorStatus: "Unable to update status.",
    adminsErrorCreate: "Unable to create admin.",
    adminsErrorAssign: "Unable to assign role.",
    adminsFormTitle: "Add an admin",
    adminsFormSubtitle: "Create an admin account scoped to your association.",
    adminsFormEmail: "Email",
    adminsFormPassword: "Password",
    adminsFormPasswordHint: "At least 8 characters.",
    adminsFormType: "Admin type",
    adminsFormSubmit: "Create admin",
    adminsFormCreated: "Admin created",
    adminsFormEmailRequired: "Please enter an email address.",
    adminsFormPasswordRequired: "Password must be at least 8 characters.",
    adminsFormTypeRequired: "Please choose an admin type.",
    adminsAssignFormTitle: "Assign a role",
    adminsAssignFormSubtitle: "Assign a role to",
    adminsAssignFormRole: "Role",
    adminsAssignFormSubmit: "Assign role",
    unknownUser: "Unknown user",
    errorTryAgain: "Something went wrong. Please try again.",
    profileLoadFailed: "Couldn't load your profile.",
    profileUpdateFailed: "Couldn't save your profile.",
    uploadStartFailed: "Couldn't start the upload.",
    passwordUpdateFailed: "Couldn't update your password.",
    avatarUploadFailed: "Couldn't upload the photo.",
    avatarTypeInvalid: "Use a JPG, PNG or WebP photo.",
    avatarTooLarge: "The photo is too large. The limit is 5 MB.",
    twoFactorPromptTitle: "Protect your admin account",
    twoFactorPromptBody: "Two-step verification adds a second check when you sign in, so a stolen password alone cannot open this console. It takes about a minute to set up.",
    twoFactorPromptTurnOn: "Turn on two-step verification",
    twoFactorPromptLater: "Remind me later",
    adminsColTwoStep: "Two-step",
    adminsTwoStepOn: "Two-step on",
    adminsTwoStepOff: "Two-step off",
    adminsResetTwoStep: "Reset two-step verification",
    adminsResetTwoStepTitle: "Reset two-step verification?",
    adminsResetTwoStepBody: "This turns off two-step verification for this admin. They will sign in with their password only, and should set it up again from their profile.",
    adminsResetTwoStepReason: "Reason (optional)",
    adminsResetTwoStepConfirm: "Reset two-step",
    adminsResetTwoStepDone: "Two-step verification was reset.",
    adminsResetTwoStepNotFound: "That admin could not be found.",
    adminsResetTwoStepNotAllowed: "You are not allowed to reset this admin's two-step verification.",
    adminsResetTwoStepSelf: "You cannot reset your own two-step verification here. Use your profile.",
    adminsResetTwoStepRateLimited: "Too many attempts. Try again in a few minutes.",
    adminsResetTwoStepFailed: "Could not reset two-step verification.",
    twoFactorEnableFailed: "Couldn't start two-factor setup.",
    twoFactorVerifyFailed: "Couldn't verify the code.",
    twoFactorDisableFailed: "Couldn't turn off two-factor authentication.",
    analyticsLoadFailed: "Couldn't load analytics.",
    ordersUnavailableTitle: "Orders aren't available for associations yet",
    ordersUnavailableDesc: "Orders placed for your association's listings can't be shown here yet.",
    yourAssociation: "Your association",
    adminNotifTitle: "Notifications",
    adminNotifEmpty: "Nothing needs your attention right now.",
    adminNotifMarkAllRead: "Mark all read",
    adminNotifLoadError: "Couldn't load notifications. Try again.",
    adminNotifUnread: "unread",
    adminNotifRefresh: "Refresh",
    unknownOrganisation: "Unknown organisation",
    opportunityAmountInvalid: "Enter a valid amount with at most 2 decimals (for example 1500.50). It cannot be negative or too large.",
    analyticsUnavailableTitle: "Analytics aren't available yet",
    analyticsUnavailableDesc: "There's no data source for these charts yet, so none are shown.",
    evRegTitle: "Registration",
    evRegWhere: "Where do people register?",
    evRegInApp: "On DiaspoPlug",
    evRegExternal: "On another website",
    evRegUrlLabel: "Registration website",
    evRegUrlPlaceholder: "https://example.com/register",
    evRegUrlHelp: "People see a short notice that they are leaving DiaspoPlug, then the page opens in a new tab.",
    evRegUrlInvalid: "Enter a valid web address starting with http:// or https://.",
    evRegAlreadyOne: "{{count}} person already registered here and keeps their registration.",
    evRegAlreadyOther: "{{count}} people already registered here and keep their registration.",
    evRegFormTitle: "Registration form",
    evRegFormHelp: "The questions people answer when they register.",
    evRegDefaultBadge: "Default",
    evRegRequired: "Required",
    evRegRemove: "Remove {{name}}",
    evRegMoveUp: "Move {{name}} up",
    evRegMoveDown: "Move {{name}} down",
    evRegRestore: "Restore default fields",
    evRegAddDefaults: "Add default fields",
    evRegAddQuestion: "Add question",
    evRegQuestion: "Question",
    evRegQuestionPlaceholder: "e.g. Dietary requirements",
    evRegAnswerType: "Answer type",
    evRegOptions: "Options",
    evRegOptionN: "Option {{index}}",
    evRegAddOption: "Add option",
    evRegRemoveOption: "Remove option {{index}}",
    evRegExistingNote: "People who already registered won't be asked new questions.",
    evRegEmptyForm: "No questions yet.",
    evRegTypeText: "Short text",
    evRegTypeTextarea: "Long text",
    evRegTypeEmail: "Email",
    evRegTypePhone: "Phone",
    evRegTypeNumber: "Number",
    evRegTypeDate: "Date",
    evRegTypeSelect: "Single choice",
    evRegTypeMultiselect: "Multiple choice",
    evRegTypeCheckbox: "Checkbox",
    evRegDefaultFullName: "Full name",
    evRegDefaultEmail: "Email address",
    evRegDefaultPhone: "Phone number",
    evRegDefaultJobTitle: "Job title",
    evRegErrLabelRequired: "Enter the question.",
    evRegErrLabelTooLong: "Keep the question under 150 characters.",
    evRegErrOptionsRequired: "Add at least one option.",
    evRegErrOptionsTooMany: "Use at most 30 options.",
    evRegErrOptionTooLong: "Keep each option under 80 characters.",
    evRegErrOptionsDuplicate: "Options must be different from each other.",
    evRegErrTooMany: "A form can have at most 25 questions.",
    evRegErrForm: "Please fix the registration form questions first.",
    evRegSaveFormFailed: "The event was saved, but its registration form could not be saved: {{message}} Open Edit to try again.",
    evRegViewAnswers: "View answers",
    evRegAnswersTitle: "Registration answers",
    evRegAnswersFor: "Answers from {{name}}",
    evRegNoAnswers: "No answers were recorded for this registration.",
    evRegYes: "Yes",
    evRegNo: "No",
    evRegCsvQuantity: "Quantity",
    evRegExportCsv: "Export CSV",
    evRegClose: "Close",
    evRegNothingToExport: "There are no registrations to export yet.",
    evRegExportFailed: "The registrations could not be exported. Please try again.",
    evRegColName: "Name",
    evRegColEmail: "Email",
    evRegColRegistered: "Registered",
    evRegColTicket: "Ticket",
    evRegColRegistration: "Registration",
    evRegColPayment: "Payment",
    evRegColCheckIn: "Check-in",
    evRegLoadFailed: "The registration settings could not be loaded, so they can't be changed right now. Close this window and open the event again to retry.",

    // Sidebar groups (merged menu) + Profile join policy
    navMenu: "Main menu",
    openMenu: "Open menu",
    navContent: "Content",
    navPeople: "People",
    navSupport: "Support",
    inviteOnlyOption: "Invite Only",
    paidSetOnPaymentTab: "Paid (set on the Payment tab)",
    // Set-password page (email + one-time code)
    setPasswordTitle: "Set your password",
    setPasswordDescRequest: "Enter your email address and we will send you a one-time code to set your password.",
    setPasswordDescReset: "Enter the code we sent to {{email}} and choose your password.",
    setPasswordEmail: "Email address",
    setPasswordSendCode: "Send me a code",
    setPasswordSending: "Sending…",
    setPasswordHaveCode: "I already have a code",
    setPasswordCodeSent: "If an admin account uses this email, we've sent a code.",
    setPasswordCode: "One-time code",
    setPasswordNewPassword: "New password",
    setPasswordConfirmPassword: "Confirm new password",
    setPasswordRules: "At least 12 characters, with an uppercase letter, a lowercase letter, a number and a symbol.",
    setPasswordShow: "Show password",
    setPasswordHide: "Hide password",
    setPasswordSubmit: "Set password",
    setPasswordSubmitting: "Saving…",
    setPasswordResend: "Send a new code",
    setPasswordDifferentEmail: "Use a different email address",
    setPasswordBackToLogin: "Back to sign in",
    setPasswordErrEmail: "Enter a valid email address.",
    setPasswordErrCode: "Enter the code from your email.",
    setPasswordErrTooShort: "The password must be at least 12 characters long.",
    setPasswordErrTooLong: "The password cannot be longer than 128 characters.",
    setPasswordErrUpper: "Add at least one uppercase letter.",
    setPasswordErrLower: "Add at least one lowercase letter.",
    setPasswordErrNumber: "Add at least one number.",
    setPasswordErrSpecial: "Add at least one symbol, for example ! or #.",
    setPasswordErrMismatch: "The two passwords do not match.",
    setPasswordErrInvalidCode: "This code is invalid, has expired or was already used. Send a new code and try again.",
    setPasswordErrWeak: "That password is too common or has appeared in a data breach. Choose a different one.",
    setPasswordErrGeneric: "We could not set your password. Please try again.",
    setPasswordErrSend: "We could not send the code. Please try again.",
    setPasswordSuccessTitle: "Password set",
    setPasswordSuccessBody: "Your password has been set. Sign in with your new password.",
    adminSecCodeLabel: "6-digit code",
    adminSecRetry: "Try again",
    adminSecCurrentPassword: "Current password",
    adminSecLoginTitle: "Two-step verification",
    adminSecLoginSubtitle: "One more step to finish signing in.",
    adminSecLoginEmailPrompt: "We sent a code to {{email}}",
    adminSecLoginTotpPrompt: "Enter the 6-digit code from your authenticator app",
    adminSecLoginVerify: "Verify and sign in",
    adminSecLoginVerifying: "Verifying…",
    adminSecLoginBack: "Back to password",
    adminSecLoginResend: "Send a new code",
    adminSecLoginResendIn: "Send a new code in {{seconds}}s",
    adminSecLoginResent: "A new code is on its way.",
    adminSecErrorsGeneric: "Something went wrong. Please try again.",
    adminSecErrorsCodeFormat: "Enter the 6-digit code.",
    adminSecErrorsPasswordRequired: "Enter your current password.",
    adminSecErrorsProfileFailed: "We could not save your details. Please try again.",
    adminSecErrorsPasswordFailed: "We could not change your password. Please try again.",
    adminSecErrorsADMIN_2FA_CODE_INVALID: "That code is not correct. Check it and try again.",
    adminSecErrorsADMIN_2FA_CODE_EXPIRED: "This sign-in expired. Enter your password again.",
    adminSecErrorsADMIN_2FA_TOO_MANY_ATTEMPTS: "Too many wrong codes. Wait a few minutes, then sign in again.",
    adminSecErrorsADMIN_2FA_RESEND_COOLDOWN: "Please wait a moment before asking for another code.",
    adminSecErrorsADMIN_2FA_ALREADY_ENABLED: "Two-factor sign-in is already on. Turn it off first to change the method.",
    adminSecErrorsADMIN_2FA_NOT_ENABLED: "Two-factor sign-in is not turned on.",
    adminSecErrorsADMIN_2FA_SETUP_NOT_STARTED: "Setup has not been started or it timed out. Start again.",
    adminSecErrorsADMIN_2FA_UNAVAILABLE: "Two-step verification is not available right now. Please try again shortly.",
    adminSecErrorsADMIN_PASSWORD_INCORRECT: "The current password is not correct.",
    adminSecErrorsADMIN_PASSWORD_WEAK: "That password is too weak or too common. Choose a different one.",
    adminSecErrorsADMIN_PROFILE_INVALID: "Check your name and phone number. Use an international number like +233201234567.",
    adminSecErrorsADMIN_RESET_CODE_INVALID: "This code is invalid, has expired or was already used. Send a new code and try again.",
    adminSecErrorsADMIN_ACCOUNT_LOCKED: "This account is temporarily locked after too many attempts. Try again later.",
    adminSecErrorsRATE_LIMITED: "Too many attempts. Please wait a minute and try again.",
    adminSecPasswordChangedTitle: "Password changed",
    adminSecPasswordChangedBody: "Please sign in again with your new password.",
    adminSecProfileNameTooLong: "Names can be at most 60 characters.",
    adminSecProfilePhoneFormat: "Enter the phone number in international format, for example +233201234567.",
    adminSecProfileSavedNote: "Your name and phone are saved to your admin account. The other details on this page stay in this browser only.",
    adminSecTwoFactorTitle: "Two-factor authentication",
    adminSecTwoFactorDescription: "Asks for a second code when you sign in, so a stolen password alone is not enough.",
    adminSecTwoFactorStatusLabel: "Current method",
    adminSecTwoFactorMethodOff: "Off",
    adminSecTwoFactorMethodApp: "Authenticator app",
    adminSecTwoFactorMethodEmail: "Email codes",
    adminSecTwoFactorLoading: "Checking…",
    adminSecTwoFactorTurnOff: "Turn off",
    adminSecTwoFactorUseApp: "Use an authenticator app",
    adminSecTwoFactorSwitchToApp: "Switch to an authenticator app",
    adminSecTwoFactorAppExplain: "A free app on your phone (Google Authenticator, Authy, Microsoft Authenticator) shows a new code every 30 seconds. Works without a signal.",
    adminSecTwoFactorUseEmail: "Use email codes",
    adminSecTwoFactorEmailExplain: "We email a 6-digit code to your admin address each time you sign in. Simple, but needs your inbox.",
    adminSecTwoFactorAppTitle: "Set up an authenticator app",
    adminSecTwoFactorAppSteps: "Scan the QR code with your app, then enter the 6-digit code it shows.",
    adminSecTwoFactorPreparing: "Preparing your code…",
    adminSecTwoFactorQrAlt: "QR code to scan with your authenticator app",
    adminSecTwoFactorSecretHelp: "Can't scan? Type this key into your app instead.",
    adminSecTwoFactorSecretLabel: "Setup key",
    adminSecTwoFactorCopy: "Copy",
    adminSecTwoFactorCopied: "Copied",
    adminSecTwoFactorCopyFailed: "Could not copy. Select the key and copy it by hand.",
    adminSecTwoFactorConfirmEnable: "Confirm and turn on",
    adminSecTwoFactorEnabledTitle: "Two-factor sign-in is on",
    adminSecTwoFactorEnabledApp: "From now on you will need a code from your authenticator app to sign in.",
    adminSecTwoFactorEnabledEmail: "From now on we will email you a code each time you sign in.",
    adminSecTwoFactorDisabledTitle: "Two-factor sign-in is off",
    adminSecTwoFactorDisabledBody: "Your account is now protected by your password alone.",
    adminSecTwoFactorEmailTitle: "Turn on email codes",
    adminSecTwoFactorEmailSent: "We sent a code to {{email}}. Enter it below.",
    adminSecTwoFactorEmailSending: "Sending a code to your email…",
    adminSecTwoFactorDisableTitle: "Turn off two-factor sign-in",
    adminSecTwoFactorDisableAppHelp: "Enter your password and the current code from your authenticator app.",
    adminSecTwoFactorDisableEmailHelp: "Enter your password, ask for a code by email, then enter that code.",
    adminSecTwoFactorSendCode: "Send code",
    setPasswordErrRateLimited: "Too many attempts. Please wait a minute and try again.",
  },
  fr: {
    // Navigation
    dashboard: "Tableau de bord",
    members: "Membres",
    posts: "Publications",
    events: "Événements",
    marketplace: "Marché",
    orders: "Commandes",
    groups: "Groupes",
    opportunities: "Opportunités",
    tickets: "Tickets de support",
    auditLogs: "Journaux d'audit",
    settings: "Paramètres",
    profile: "Profil",
    logout: "Déconnexion",
    analytics: "Analytique",
    associationProfile: "Profil de l'Association",
    supportTickets: "Signalements et plaintes",

    // Quick Actions
    quickActions: "Actions rapides",
    newPost: "Publication",
    newEvent: "Événement",
    newOpportunity: "Opportunité",
    newListing: "Annonce",

    // Settings
    settingsTitle: "Paramètres",
    settingsSubtitle: "Gérez vos préférences et paramètres de compte",
    languageAppearance: "Langue et Apparence",
    languageAppearanceDesc: "Contrôlez la langue et le thème de votre tableau de bord.",
    language: "Langue",
    theme: "Thème",
    notifications: "Notifications",
    notificationsDesc: "Gérez vos préférences de notification.",
    emailNotifications: "Notifications par email",
    pushNotifications: "Notifications push",
    smsNotifications: "Notifications SMS",
    accessibility: "Accessibilité",
    accessibilityDesc: "Paramètres d'accessibilité pour améliorer l'utilisation.",
    fontSize: "Taille de police",
    highContrastMode: "Mode contraste élevé",
    screenReaderSupport: "Support lecteur d'écran",
    securityPrivacy: "Sécurité et Confidentialité",
    securityPrivacyDesc: "Gérez les paramètres de sécurité de votre compte.",
    changePassword: "Changer le mot de passe",
    twoFactorAuth: "Authentification à deux facteurs",
    sessionTimeout: "Délai d'expiration de session",
    idleTitle: "Vous êtes toujours là ?",
    idleBodyOne: "Vous serez déconnecté dans {{count}} seconde pour cause d'inactivité.",
    idleBodyOther: "Vous serez déconnecté dans {{count}} secondes pour cause d'inactivité.",
    idleStay: "Rester connecté",
    idleSignedOutTitle: "Déconnecté",
    idleSignedOutBody: "Vous avez été déconnecté après une période d'inactivité. Reconnectez-vous pour continuer.",
    sessionEndedTitle: "Session terminée",
    sessionEndedBody: "Votre session n'a pas pu être prolongée. Veuillez vous reconnecter.",
    saveSettings: "Enregistrer",
    cancel: "Annuler",
    settingsSaved: "Paramètres enregistrés avec succès",

    // Common
    save: "Enregistrer",
    search: "Rechercher",
    filter: "Filtrer",
    create: "Créer",
    edit: "Modifier",
    delete: "Supprimer",
    view: "Voir",
    confirm: "Confirmer",
    loading: "Chargement...",
    refresh: "Actualiser",
    viewAll: "Voir tout",
    saveChanges: "Enregistrer les modifications",

    // Dashboard
    welcomeBack: "Bon retour",
    totalMembers: "Total des membres",
    activeMembers: "Membres actifs (30j)",
    activePosts: "Publications (30j)",
    activeOpportunities: "Opportunités actives",
    upcomingEvents: "Événements à venir",
    activeListings: "Annonces actives",
    totalOrders: "Commandes (30j)",
    revenue: "Revenus (30j)",
    recentActivity: "Activité récente",
    last7Days: "7 derniers jours",
    last30Days: "30 derniers jours",
    last90Days: "90 derniers jours",
    lastYear: "Année dernière",

    // Activity Feed
    newMemberJoined: "Nouveau membre inscrit",
    newPostPublished: "Nouvelle publication",
    newOrderReceived: "Nouvelle commande reçue",
    eventRegistration: "Inscription à un événement",
    membershipPending: "Adhésion en attente",

    // Profile
    associationProfileSettings: "Profil et Paramètres de l'Association",
    associationProfileSubtitle: "Gérez l'identité, la confidentialité, la monétisation, l'image de marque de votre association.",
    basicInfo: "Infos de base",
    contactInfo: "Contact",
    membership: "Adhésion",
    payment: "Paiement",
    communities: "Communautés",
    admins: "Admins",
    associationIdentity: "Identité de l'Association",
    associationName: "Nom de l'Association",
    associationType: "Type d'Association",
    privacyType: "Type de Confidentialité",
    description: "Description",
    logo: "Logo",
    bannerImage: "Image de bannière",
    uploadLogo: "Télécharger le logo",
    uploadBanner: "Télécharger la bannière",
    primaryContactDetails: "Coordonnées principales",
    contactEmail: "Email de contact",
    contactPhone: "Téléphone de contact",
    website: "Site web",
    address: "Adresse / Emplacement",
    countriesServed: "Pays desservis",
    memberPolicies: "Politiques des membres",
    joinPolicy: "Politique d'adhésion",
    whoCanPost: "Qui peut publier",
    paidAssociation: "Association payante",
    paymentType: "Type de paiement",
    paymentAmount: "Montant du paiement",
    linkedCommunities: "Communautés liées",
    adminAssignments: "Affectations des administrateurs",

    // Members
    membersTitle: "Membres",
    membersSubtitle: "Gérer les membres de votre association",
    inviteMember: "Inviter un membre",
    totalMembersCount: "Total des membres",
    pendingApprovals: "Approbations en attente",
    activeThisMonth: "Actifs ce mois",
    memberSince: "Membre depuis",

    // Posts
    postsTitle: "Publications",
    postsSubtitle: "Créer et gérer les publications de l'association",
    createPost: "Nouvelle publication",
    publishedPosts: "Publiées",
    draftPosts: "Brouillons",
    scheduledPosts: "Programmées",
    allStatus: "Tous les statuts",
    published: "Publié",
    draft: "Brouillon",
    scheduled: "Programmé",
    allMedia: "Tous les médias",
    text: "Texte",
    image: "Image",
    video: "Vidéo",
    allVisibility: "Tous",
    membersOnly: "Membres",
    public: "Public",

    // Events
    eventsTitle: "Événements",
    eventsSubtitle: "Créer et gérer les événements de l'association",
    createEvent: "Créer un événement",
    upcomingEventsCount: "Événements à venir",
    totalRegistrations: "Total des inscriptions",
    ticketRevenue: "Revenus des billets",
    avgAttendance: "Participation moy.",
    allTypes: "Tous les types",
    free: "Gratuit",
    paid: "Payant",

    // Opportunities
    opportunitiesTitle: "Opportunités",
    opportunitiesSubtitle: "Gérer les offres d'emploi, les rôles bénévoles et les opportunités de financement",
    createOpportunity: "Nouvelle opportunité",
    openOpportunities: "Ouvertes",
    totalApplicants: "Total des candidats",
    shortlisted: "Présélectionnés",
    job: "Emploi",
    volunteer: "Bénévolat",
    training: "Formation",
    funding: "Financement",
    scholarship: "Bourse",

    // Marketplace
    marketplaceTitle: "Marché",
    marketplaceSubtitle: "Gérer les produits et services de votre association",
    addProductService: "Ajouter un produit/service",
    lowStockItems: "Stock faible",
    product: "Produit",
    service: "Service",

    // Orders

    // Groups
    groupsTitle: "Groupes",
    groupsSubtitle: "Gérer les groupes de discussion de l'association",
    createGroup: "Créer un groupe",
    activeGroups: "Groupes actifs",
    totalGroupMembers: "Total des membres",

    // Tickets
    ticketsTitle: "Signalements et plaintes",
    ticketsSubtitle: "Gérer les demandes de support des membres",
    createTicket: "Créer un ticket",
    openTickets: "Tickets ouverts",
    resolvedTickets: "Résolus",
    avgResponseTime: "Temps de réponse moy.",

    // Audit Logs
    auditLogsTitle: "Journaux d'audit",
    auditLogsSubtitle: "Voir toutes les actions des utilisateurs et administrateurs",
    exportLogs: "Exporter les journaux",
    totalActions: "Total des actions",
    todayActions: "Aujourd'hui",
    thisWeekActions: "Cette semaine",

    // Analytics
    analyticsTitle: "Analytique et Rapports",
    analyticsSubtitle: "Voir les analyses complètes de votre association",
    exportReport: "Exporter le rapport",
    dateRange: "Période",
    today: "Aujourd'hui",
    thisWeek: "Cette semaine",
    thisMonth: "Ce mois",
    thisQuarter: "Ce trimestre",
    thisYear: "Cette année",
    customRange: "Période personnalisée",

    // Login
    adminLogin: "Connexion Admin",
    loginSubtitle: "Connectez-vous pour accéder à votre tableau de bord",
    email: "Email",
    password: "Mot de passe",
    rememberMe: "Se souvenir de moi",
    forgotPassword: "Mot de passe oublié?",
    login: "Connexion",
    loggingIn: "Connexion en cours...",
    sendResetLink: "Envoyer le lien",

    // Themes
    lightMode: "Mode clair",
    darkMode: "Mode sombre",
    systemDefault: "Système par défaut",

    // Font sizes
    small: "Petit",
    medium: "Moyen",
    large: "Grand",
    extraLarge: "Très grand",

    // Time periods
    minutes15: "15 minutes",
    minutes30: "30 minutes",
    hour1: "1 heure",
    hours4: "4 heures",
    never: "Jamais",

    // Association Admin
    associationAdmin: "Admin de l'Association",
    switchAssociation: "Changer d'Association",

    // Additional common
    actions: "Actions",
    status: "Statut",
    type: "Type",
    time: "Heure",
    name: "Nom",
    role: "Rôle",
    phone: "Téléphone",
    all: "Tous",
    active: "Actif",
    inactive: "Inactif",
    pending: "En attente",
    suspended: "Suspendu",
    rejected: "Rejeté",
    remove: "Supprimer",
    add: "Ajouter",
    update: "Mettre à jour",
    success: "Succès",
    error: "Erreur",
    warning: "Avertissement",
    info: "Info",
    clearFilters: "Effacer les filtres",
    sortBy: "Trier par",
    ascending: "Croissant",
    descending: "Décroissant",
    newest: "Plus récent",
    oldest: "Plus ancien",
    engagementTrend: "Tendance d'engagement",
    comments: "Commentaires",
    likes: "J'aime",
    manageAdmins: "Gérer les administrateurs",
    assignNewAdmin: "Assigner un nouvel admin",
    linkCommunities: "Lier des communautés",
    communityName: "Nom de la communauté",
    unlink: "Délier",
    linkRequestSent: "Demande envoyée : en attente de l'approbation de la communauté",
    linkRequestLinked: "Liée",
    linkFailed: "Impossible de lier la communauté",
    outgoingLinkRequests: "Demandes de liaison envoyées",
    outgoingLinkRequestsDesc: "Demandes envoyées par cette association pour être liée à une communauté.",
    noOutgoingLinkRequests: "Aucune demande de liaison pour le moment.",
    linkRequestStatusPending: "En attente",
    linkRequestStatusApproved: "Approuvée",
    linkRequestStatusDeclined: "Refusée",
    withdrawRequest: "Retirer la demande",
    withdrawRequestAria: "Retirer la demande de liaison à {name}",
    linkRequestWithdrawn: "Demande retirée",
    withdrawFailed: "Impossible de retirer la demande",
    linkRequestsLoadError: "Impossible de charger les demandes de liaison.",
    unknownCommunity: "Communauté inconnue",
    requestedOn: "Demandé le {date}",
    linkRequestsRetry: "Réessayer",
    linkCommunityTitle: "Lier une communauté",
    linkCommunityHelp: "Seules les communautés publiques peuvent recevoir une demande. Les administrateurs de la communauté approuvent la liaison.",
    communityPickerLabel: "Communauté",
    communityPickerPlaceholder: "Rechercher une communauté publique par nom",
    pickerMinChars: "Saisissez au moins {count} caractères pour lancer la recherche.",
    pickerSearching: "Recherche en cours…",
    communityPickerNoResults: "Aucune communauté publique ne correspond. Essayez un autre nom.",
    pickerError: "La recherche est indisponible pour le moment. Réessayez dans un instant.",
    communityPickerResultsOne: "{count} communauté trouvée",
    communityPickerResultsOther: "{count} communautés trouvées",
    pickerSelected: "Sélectionnée : {name}",
    pickerClear: "Effacer la sélection",
    communityAlreadyLinked: "Déjà liée",
    communityRequestPending: "Demande en attente",
    communityMembersCount: "{count} membres",
    sendLinkRequest: "Envoyer la demande de liaison",
    sendingLinkRequest: "Envoi…",
    pageLoadFailed: "Impossible de charger cette page",
    pageLoadFailedHint: "L’application a peut-être été mise à jour pendant qu’elle était ouverte. Rechargez pour obtenir la dernière version.",
    reloadPage: "Recharger",
    personPickerLabel: "Trouver une personne",
    personPickerPlaceholder: "Rechercher par nom ou @nom d’utilisateur",
    personPickerNoResults: "Aucune personne trouvée. Essayez un autre nom ou @nom d’utilisateur.",
    personPickerResultsOne: "{count} personne trouvée",
    personPickerResultsOther: "{count} personnes trouvées",
    invitePersonLabel: "Inviter une personne",
    inviteSentTitle: "Invitation envoyée",
    inviteSentDesc: "{name} a été invité(e) à rejoindre.",
    inviteAlreadyMemberTitle: "Déjà membre",
    inviteAlreadyMemberDesc: "{name} est déjà membre : aucune invitation n’a été envoyée.",
    inviteAlreadyRequestedTitle: "Demande déjà envoyée",
    inviteAlreadyRequestedDesc: "{name} a une demande d’adhésion en attente. Consultez-la dans En attente.",
    inviteFailed: "Impossible d’envoyer l’invitation",
    groupInviteDescription: "Recherchez une personne par nom ou @nom d’utilisateur. Elle apparaîtra dans l’onglet Invitations jusqu’à ce qu’elle accepte.",
    assignAdminMemberHint: "Seuls les membres existants de cette association peuvent devenir administrateurs ou modérateurs.",
    assignAdminFailed: "Impossible d’attribuer le rôle d’administrateur",
    roleChangeRefusedTitle: "Changement de rôle pas encore autorisé",
    roleChangeRefusedDesc: "Le serveur n’accepte pas encore les changements de rôle depuis cette console. Rien n’a été modifié. Demandez à un administrateur de la plateforme d’effectuer ce changement pour l’instant.",
    removeAdminFailed: "Impossible de retirer l’administrateur",
    applicantsSearchPlaceholder: "Rechercher des candidats par nom",
    analyticsNotAvailable: "Non disponible",
    analyticsThisPeriod: "+{count} sur la période",
    trendMembers: "Membres",
    seriesNotAvailable: "{series} : non disponible",
    memberTrendNoData: "La croissance des membres n’est pas disponible pour le moment.",
    chartLegend: "Légende du graphique",
    primaryAdmin: "Admin principal",
    admin: "Admin",
    subscriptionPeriod: "Période d'abonnement",
    paymentCurrency: "Devise de paiement",
    oneTime: "Paiement unique",
    subscription: "Abonnement",
    monthly: "Mensuel",
    quarterly: "Trimestriel",
    yearly: "Annuel",
    openAnyone: "Ouvert (Tout le monde peut rejoindre)",
    approvalRequired: "Approbation requise",
    adminsOnly: "Admins uniquement",
    publicType: "Public",
    privateType: "Privé",
    member: "Membre",
    subAdmin: "Sous-admin",
    viewProfile: "Voir le profil",
    changeRole: "Changer le rôle",
    removeMember: "Retirer le membre",
    noMembersYet: "Pas encore de membres",
    inviteFirstMembers: "Invitez vos premiers membres pour commencer à construire votre association.",
    searchByNamePhoneEmail: "Rechercher par nom, téléphone ou email",
    membershipStatus: "Statut d'adhésion",
    paymentStatus: "Statut de paiement",
    allPayment: "Tous les paiements",
    allRoles: "Tous les rôles",
    paidStatus: "Payé",
    unpaidStatus: "Non payé",
    expiredStatus: "Expiré",
    subscriptionActive: "Abonnement actif",
    subscriptionFailed: "Abonnement échoué",
    pendingApproval: "En attente d'approbation",
    leftAssociation: "A quitté l'association",
    nameAZ: "Nom A-Z",
    nameZA: "Nom Z-A",
    joinDateNewest: "Date d'adhésion (Plus récent)",
    joinDateOldest: "Date d'adhésion (Plus ancien)",
    joinDate: "Date d'adhésion",
    postActions: "Actions de publication",
    drafts: "Brouillons",
    pinned: "Épinglées",
    filters: "Filtres",
    mediaType: "Type de média",
    visibility: "Visibilité",
    pickDateRange: "Choisir une période",
    clearAllFilters: "Effacer tous les filtres",
    archived: "Archivé",
    removed: "Supprimé",
    link: "Lien",
    noPostsYet: "Pas encore de publications",
    createFirstPost: "Créez votre première publication pour engager les membres",
    selectAll: "Tout sélectionner",
    select: "Sélectionner",
    titleExcerpt: "Titre / Extrait",
    media: "Média",
    author: "Auteur",
    engagement: "Engagement",
    publishedAt: "Publié le",
    schedule: "Programmer",
    unpin: "Désépingler",
    pinToTop: "Épingler en haut",
    viewDetails: "Voir les détails",
    editEvent: "Modifier l'événement",
    manageRegistrations: "Gérer les inscriptions",
    unpublish: "Dépublier",
    publish: "Publier",
    deleteEvent: "Supprimer l'événement",
    registered: "inscrit(s)",
    virtualEvent: "Événement virtuel",

    // Opportunities
    noOpportunitiesYet: "Pas encore d'opportunités",
    createFirstOpportunity: "Créez votre première opportunité pour recevoir des candidatures",
    opportunityActions: "Actions opportunités",
    closed: "Fermé",
    openDetails: "Ouvrir les détails",
    closeApplications: "Fermer les candidatures",
    viewApplicants: "Voir les candidats",
    applicants: "Candidats",
    deadline: "Date limite",
    open: "Ouvert",
    other: "Autre",
    quickTips: "Conseils rapides",
    tipScreeningQuestions: "Utilisez des questions de sélection pour réduire les candidatures non pertinentes.",
    tipDeadline: "Définissez une date limite pour fermer automatiquement les candidatures.",
    tipCVUploads: "Exigez le téléchargement du CV pour les offres d'emploi.",

    // Dashboard
    vsLastMonth: "vs mois dernier",

    // Modal translations
    editEventLabel: "Modifier l'événement",
    basicInformation: "Informations de base",
    scheduleLocation: "Horaire et lieu",
    ticketingCapacity: "Billetterie et capacité",
    visibilitySettings: "Visibilité et paramètres",
    eventTitle: "Titre de l'événement",
    enterEventTitle: "Entrez le titre de l'événement",
    eventDescription: "Description",
    enterEventDescription: "Entrez une description détaillée de l'événement",
    bannerImageLabel: "Image de bannière",
    clickToUpload: "Cliquez pour télécharger ou glisser-déposer",
    dragAndDrop: "glisser-déposer",
    imageFormat: "PNG, JPG jusqu'à 5Mo",
    eventDate: "Date de l'événement",
    pickDate: "Choisir une date",
    startTime: "Heure de début",
    endTime: "Heure de fin",
    eventTypeLabel: "Type d'événement",
    inPerson: "En personne",
    virtual: "Virtuel",
    location: "Lieu",
    enterVenueAddress: "Entrez l'adresse du lieu",
    eventLocationLegend: "Lieu de l'événement",
    eventVenue: "Nom du lieu",
    eventVenuePh: "ex. Hôtel de ville",
    eventAddress: "Adresse postale",
    eventAddressPh: "Rue et numéro",
    eventCity: "Ville",
    eventCityPh: "ex. Accra",
    eventCountry: "Pays",
    eventCountryPh: "ex. Ghana",
    eventLocationRequired: "Ce champ est obligatoire.",
    eventLocationTooLong: "Trop long (200 caractères maximum).",
    coverNoImage: "Aucune image de couverture",
    coverTypeError: "Utilisez une image PNG, JPG, WebP ou GIF.",
    coverSizeError: "L'image ne doit pas dépasser 5 Mo.",
    virtualLinkLabel: "Lien virtuel",
    addVirtualLink: "Ajouter un lien Zoom/Google Meet",
    isPaidEvent: "Est-ce un événement payant ?",
    enableTicketPrice: "Activer pour définir un prix de billet",
    currency: "Devise",
    ticketPrice: "Prix du billet",
    limitParticipants: "Limiter les participants ?",
    setMaxAttendees: "Définir un nombre maximum de participants",
    maxParticipants: "Participants max",
    publishEventNow: "Publier l'événement maintenant ?",
    makeEventVisible: "Rendre l'événement visible aux membres immédiatement",
    sendNotification: "Envoyer une notification aux membres ?",
    notifyAllMembers: "Notifier tous les membres de l'association",
    allowCommentsLabel: "Autoriser les commentaires",
    letMembersComment: "Permettre aux membres de commenter cet événement",
    back: "Retour",
    next: "Suivant",

    // Delete modal translations
    deleteEventTitle: "Supprimer l'événement",
    deleteEventConfirm: "Êtes-vous sûr de vouloir supprimer",
    allRegistrationsLost: "Toutes les inscriptions seront perdues.",
    eventRemovedFromFeeds: "L'événement sera supprimé des fils des membres.",

    // Post modal translations
    editPost: "Modifier la publication",
    draftSavedAt: "Brouillon enregistré à",
    content: "Contenu",
    options: "Options",
    moderation: "Modération",
    title: "Titre",
    titlePlaceholder: "Titre court et descriptif (max 150 caractères)",
    body: "Corps",
    bodyPlaceholder: "Écrivez votre publication ici... Utilisez @ pour mentionner, # pour les tags",
    tags: "Tags",
    addTag: "Ajouter un tag",
    membersLimitVisibility: "Membres limite la visibilité aux membres de l'association uniquement",
    allowComments: "Autoriser les commentaires",
    letMembersCommentPost: "Permettre aux membres de commenter cette publication",
    uploadImagesVideo: "Télécharger des images ou une vidéo",
    maxMediaSize: "Max 8 images (10Mo chacune) ou 1 vidéo (500Mo). Pas de mélange.",
    uploadImages: "Télécharger des images",
    uploadVideo: "Télécharger une vidéo",
    accessibilityRequirement: "Exigence d'accessibilité",
    accessibilityNote: "Toutes les images nécessitent un texte alternatif. Vous serez invité à ajouter des descriptions après le téléchargement.",
    pinToTopLabel: "Épingler en haut",
    pinToTopNote: "Une seule publication épinglée autorisée. L'épinglage désépinglera la précédente.",
    allowReactions: "Autoriser les réactions",
    letMembersReact: "Permettre aux membres de réagir à cette publication",
    notifyMembersLabel: "Notifier les membres",
    notifyMembersNote: "Envoyer des notifications in-app et par email selon les préférences",
    schedulePublish: "Programmer la publication",
    setScheduleOptional: "Définir un calendrier (optionnel)",
    autoPublishNote: "Définir une date/heure future pour la publication automatique",
    requireReview: "Exiger une révision avant publication",
    requireReviewNote: "La publication sera en attente jusqu'à approbation",
    contentWarning: "Avertissement de contenu",
    contentWarningNone: "Aucun",
    contentWarningSensitive: "Contient du contenu sensible",
    contentWarningAge: "18+ ans",
    contentWarningNote: "Les publications avec avertissement afficheront un avertissement avant le contenu",
    preview: "Aperçu",
    saveDraft: "Enregistrer le brouillon",
    composerInsertHashtag: "Insérer un hashtag",
    composerHashtagSuggestions: "Suggestions de hashtags",
    composerMentionSuggestions: "Suggestions de mentions",
    composerSearching: "Recherche…",
    composerPlaceholder: "Rédigez votre publication... Tapez @ pour mentionner un utilisateur, une communauté ou une association, ou # pour ajouter un hashtag.",
    composerDraftRestored: "Brouillon restauré",
    composerDraftRestoredDesc: "Nous avons restauré votre texte non publié depuis ce navigateur.",
    composerDiscardDraft: "Supprimer le brouillon",
    composerDraftSaved: "Brouillon enregistré",
    composerDraftSavedDesc: "Conservé uniquement dans ce navigateur. Il est supprimé à votre déconnexion.",
    composerDraftDiscarded: "Brouillon supprimé",
    composerAttachmentsNotSaved: "Les pièces jointes ne sont pas conservées dans les brouillons.",
    composerOppHint: "On dirait que vous partagez une opportunité. Ajoutez des détails pour que les membres puissent la trouver et postuler.",
    composerOppAddDetails: "Ajouter des détails",
    composerOppNotNow: "Pas maintenant",
    composerOppToolbar: "Ajouter un emploi ou une opportunité",
    composerOppAttached: "Opportunité jointe",
    composerOppEdit: "Modifier les détails",
    composerOppRemove: "Retirer l'opportunité",
    composerOppBadge: "Opportunité",
    composerOppBadgeLink: "Voir dans Opportunités",
    composerOppDlgTitle: "Détails de l'opportunité",
    composerOppDlgDesc: "Ces détails créent une annonce que les gens peuvent trouver et à laquelle ils peuvent postuler. Les candidatures se examinent dans Opportunités.",
    composerOppFTitle: "Titre",
    composerOppFDescription: "Description",
    composerOppFType: "Type",
    composerOppFAudience: "Qui peut la voir",
    composerOppAudPublic: "Tout le monde",
    composerOppAudMembers: "Membres uniquement",
    composerOppFApply: "Comment postuler",
    composerOppApplyForm: "Postuler sur la plateforme",
    composerOppApplyLink: "Lien externe",
    composerOppApplyEmail: "Par e-mail",
    composerOppFLink: "Lien de candidature",
    composerOppFEmail: "E-mail de candidature",
    composerOppFLocation: "Lieu",
    composerOppFDelivery: "Mode de travail",
    composerOppFCommitment: "Engagement",
    composerOppNotSet: "Non précisé",
    composerOppFPayMin: "Rémunération à partir de",
    composerOppFPayMax: "Rémunération jusqu'à",
    composerOppFCurrency: "Devise",
    composerOppFDeadline: "Date limite",
    composerOppPayHint: "Saisissez les montants comme des chiffres normaux, par ex. 2500.50.",
    composerOppSave: "Enregistrer les détails",
    composerOppCancel: "Annuler",
    composerOppErrTitle: "Saisissez un titre (200 caractères maximum).",
    composerOppErrDescription: "Saisissez une description.",
    composerOppErrLink: "Saisissez un lien valide commençant par https://",
    composerOppErrEmail: "Saisissez une adresse e-mail valide.",
    composerOppErrPay: "Saisissez la rémunération sous forme de nombre, par ex. 2500 ou 2500.50.",
    composerOppErrPayRange: "La rémunération minimale ne peut pas dépasser le maximum.",
    composerOppErrDeadline: "La date limite ne peut pas être dans le passé.",
    composerOppErrOwnerMismatch: "Cette opportunité n'appartient pas au compte avec lequel vous publiez. Rien n'a été publié.",
    composerOppErrFailed: "La publication et l'opportunité n'ont pas pu être publiées. Rien n'a été publié. Veuillez réessayer.",
    composerOppErrRateLimited: "Vous publiez trop vite. Veuillez patienter un instant puis réessayer.",
    composerOppPostedTitle: "Publication et opportunité publiées",
    composerOppPostedDesc: "Les candidatures apparaîtront dans Opportunités.",
    composerOppType_EMPLOYMENT: "Emploi",
    composerOppType_INTERNSHIP: "Stage",
    composerOppType_CONTRACT: "Contrat",
    composerOppType_VOLUNTEER: "Bénévolat",
    composerOppType_SCHOLARSHIP: "Bourse d'études",
    composerOppType_GRANT: "Subvention",
    composerOppType_FELLOWSHIP: "Fellowship",
    composerOppType_PROGRAM: "Programme",
    composerOppType_INVESTMENT: "Investissement",
    composerOppType_INITIATIVE: "Initiative",
    composerOppDel_REMOTE: "À distance",
    composerOppDel_IN_PERSON: "Sur place",
    composerOppDel_HYBRID: "Hybride",
    composerOppDel_ONLINE: "En ligne",
    composerOppCom_FULL_TIME: "Temps plein",
    composerOppCom_PART_TIME: "Temps partiel",
    composerOppCom_CONTRACT: "Contrat",
    composerOppCom_ONE_TIME: "Ponctuel",
    composerOppCom_FLEXIBLE: "Flexible",
    composerOppCom_PROJECT_BASED: "Par projet",
    composerOppCom_ONGOING: "Continu",
    titleRequired: "Titre requis",
    titleRequiredDesc: "Veuillez entrer un titre avant de publier.",
    contentRequired: "Contenu requis",
    contentRequiredDesc: "Veuillez ajouter du texte ou des médias avant de publier.",

    // Delete post modal
    deletePost: "Supprimer la publication",
    deletePostConfirm: "Êtes-vous sûr de vouloir supprimer",
    commentsReactionsRemoved: "Tous les commentaires et réactions seront supprimés",
    auditRecordKept: "Un enregistrement d'audit sera conservé pour la conformité",

    // Member modals
    inviteVia: "Inviter via",
    emailAddress: "Adresse email",
    phoneNumber: "Numéro de téléphone",
    shareableLink: "Lien partageable",
    joinLink: "Lien d'inscription",
    shareLinkNote: "Partagez ce lien avec toute personne que vous souhaitez inviter.",
    sendInvite: "Envoyer l'invitation",
    sending: "Envoi...",
    invitationSent: "Invitation envoyée avec succès",
    inviteSentTo: "Invitation envoyée à",
    selectRole: "Sélectionner un rôle",
    roleUpdated: "Rôle mis à jour",
    roleChangedTo: " a été changé en",
    updateRole: "Mettre à jour le rôle",
    updating: "Mise à jour...",
    promotingToAdmin: "Promouvoir un membre au rang d'admin lui donne le contrôle total de l'association.",
    demotingAdmin: "Rétrograder un admin peut vous bloquer s'il ne reste plus d'admins.",
    removeConfirm: "Êtes-vous sûr de vouloir supprimer",
    loseAccessImmediately: "de l'association ? Il perdra l'accès immédiatement.",
    removingAdminWarning: "La suppression d'un admin nécessite une confirmation. Assurez-vous qu'il reste au moins un admin.",
    activeSubscriptionWarning: "Ce membre a un abonnement actif. Il sera automatiquement annulé lors de la suppression.",
    memberRemoved: "Membre supprimé",
    memberRemovedDesc: "a été supprimé de l'association.",
    removing: "Suppression...",

    // Orders page translations
    refundedStatus: "Remboursé",
    fulfilledStatus: "Expédié",
    cancelledStatus: "Annulé",

    // Tickets page translations
    ticketId: "ID du ticket",
    user: "Utilisateur",
    category: "Catégorie",
    subject: "Sujet",
    priority: "Priorité",
    assignedTo: "Assigné à",
    created: "Créé",
    totalTickets: "Total des tickets",
    inProgress: "En cours",
    resolved: "Résolu",
    hideAnalytics: "Masquer l'analyse",
    showAnalytics: "Analyse",
    searchByIdUserSubject: "Rechercher par ID, utilisateur ou sujet",
    allPriority: "Toutes les priorités",
    allCategories: "Toutes les catégories",
    low: "Faible",
    high: "Haute",
    urgent: "Urgent",
    technical: "Technique",
    billing: "Facturation",
    productInquiry: "Demande produit",
    general: "Général",
    unassigned: "Non assigné",
    assignTo: "Assigner",
    changeStatus: "Changer le statut",
    addReply: "Ajouter un commentaire",
    closeTicket: "Fermer le ticket",
    noTicketsYet: "Les tickets apparaîtront ici lorsque les utilisateurs soumettront des problèmes.",

    // Groups page translations
    privacy: "Confidentialité",
    privateGroup: "Privé",
    publicGroup: "Public",
    createdOn: "Créé le",
    editGroup: "Modifier le groupe",
    deleteGroup: "Supprimer le groupe",
    manageMembers: "Gérer les membres",
    inviteLink: "Lien d'invitation",

    // Marketplace translations
    featured: "En vedette",
    unlimited: "Illimité",
    outOfStock: "Rupture de stock",
    inStock: "en stock",
    editListing: "Modifier l'annonce",
    deleteListing: "Supprimer l'annonce",
    unpublishListing: "Dépublier",
    publishListing: "Publier",
    addListing: "Ajouter produit/service",
    basicInformationStep: "Informations de base",
    pricingInventory: "Prix & Inventaire",
    visibilityOptions: "Visibilité & Options",
    enterProductServiceName: "Entrez le nom du produit/service",
    enterDetailedDescription: "Entrez une description détaillée",
    selectCategory: "Sélectionner une catégorie",
    typeAndPressEnter: "Tapez et appuyez sur Entrée pour ajouter des tags",
    mainImageRequired: "Image principale",
    clickUploadOrDrag: "Cliquez pour télécharger ou glissez-déposez",
    unlimitedInventory: "Inventaire illimité",
    noStockLimit: "Pas de limite de stock pour ce produit",
    inventoryQuantity: "Quantité en stock",
    quantityAvailable: "Quantité disponible",
    allowPreorders: "Autoriser les précommandes",
    acceptOrdersBeforeStock: "Accepter les commandes avant disponibilité du stock",
    publishNow: "Publier maintenant ?",
    makeListingVisible: "Rendre l'annonce visible sur le marché immédiatement",
    allowReviews: "Autoriser les avis ?",
    letCustomersReview: "Laisser les clients donner leur avis sur cette annonce",
    featuredListing: "Annonce en vedette ?",
    highlightListing: "Mettre en avant cette annonce sur le marché",
    saveDraftListing: "Enregistrer le brouillon",
    saveAndPublish: "Enregistrer & Publier",
    listingDetails: "Détails de l'annonce",
    unlimitedStock: "Stock illimité",
    overview: "Aperçu",
    reviews: "Avis",
    statistics: "Statistiques",
    views: "Vues",
    noReviewsYet: "Pas encore d'avis",
    reviewsDisabled: "Les avis sont désactivés pour cette annonce",

    // Order/Marketplace modals
    deleteListingTitle: "Supprimer l'annonce",
    deleteListingConfirm: "Êtes-vous sûr de vouloir supprimer",
    ordersWillRemain: "Toutes les commandes resteront, mais l'annonce ne sera plus visible.",

    // Ticket modals
    createSupportTicket: "Créer un ticket de support",
    userName: "Nom d'utilisateur",
    enterUserName: "Entrez le nom de l'utilisateur",
    enterUserEmail: "Entrez l'email de l'utilisateur",
    briefSummary: "Résumé bref du problème",
    detailedExplanation: "Explication détaillée du problème",
    attachments: "Pièces jointes",
    addFiles: "Ajouter des fichiers",
    ticketCreated: "Ticket créé",
    ticketCreatedDesc: "Le ticket de support a été créé avec succès.",
    validationError: "Erreur de validation",
    fillRequiredFields: "Veuillez remplir tous les champs obligatoires.",
    ticketDetails: "Détails du ticket",
    lastUpdated: "Dernière mise à jour",
    issueDescription: "Description du problème",
    assign: "Assigner",
    notifyUser: "Notifier l'utilisateur",
    noCommentsYet: "Pas encore de commentaires",
    writeComment: "Écrire un commentaire...",
    internalNote: "Interne",
    internalNoteNotVisible: "Note interne (non visible pour l'utilisateur)",
    commentAdded: "Commentaire ajouté",
    internalNoteAdded: "Note interne ajoutée.",
    commentSentToUser: "Commentaire envoyé à l'utilisateur.",
    userNotifiedDesc: "Une notification a été envoyée à l'utilisateur.",
    assignTicket: "Assigner le ticket",
    selectAdmin: "Sélectionner un admin",
    noteOptional: "Note (Optionnel)",
    noteToAdmin: "Note optionnelle pour l'admin assigné",
    ticketAssigned: "Ticket assigné",
    ticketAssignedTo: "Le ticket a été assigné à",
    updateStatusTitle: "Mettre à jour le statut",
    selectStatus: "Sélectionner le statut",
    statusUpdated: "Statut mis à jour",
    statusUpdatedTo: "Le statut du ticket a été mis à jour à",
    closeTicketTitle: "Fermer le ticket",
    closeTicketConfirm: "Êtes-vous sûr de vouloir fermer ce ticket ? L'utilisateur sera notifié.",
    ticketClosed: "Ticket fermé",
    ticketClosedDesc: "Le ticket a été fermé et l'utilisateur a été notifié.",

    // Card labels
    applicantsLabel: "candidats",
    noOpportunitiesYetDesc: "Créez votre première opportunité pour recevoir des candidatures",

    // PostsCardView
    noPostsYetDesc: "Pas encore de publications",
    createFirstPostToEngage: "Créez votre première publication pour engager les membres",

    // RegistrationsDrawer
    registrations: "Inscriptions",
    forEvent: "Pour",
    searchAttendees: "Rechercher des participants...",
    allPayments: "Tous les paiements",
    allCheckInStatus: "Tous les statuts",
    checkedIn: "Enregistré",
    notCheckedIn: "Non enregistré",
    refundedPayment: "Remboursé",
    attendee: "Participant",
    contact: "Contact",
    registeredAt: "Inscrit",
    markAsCheckedIn: "Marquer comme enregistré",
    resendTicket: "Renvoyer le billet",
    removeAttendee: "Retirer le participant",
    noRegistrationsYet: "Pas encore d'inscriptions",
    shareEventToAttract: "Partagez cet événement pour attirer des participants.",

    // ApplicantsDrawer
    forOpportunity: "Pour",
    searchByNameEmailPhone: "Rechercher par nom, email, téléphone",
    bulkActions: "Actions groupées",
    shortlistSelected: "Présélectionner",
    messageSelected: "Envoyer un message",
    rejectSelected: "Rejeter",
    noApplicantsYet: "Pas encore de candidats",
    applicantsWillAppear: "Les candidats apparaîtront ici après la publication de votre opportunité",
    appliedAt: "Postulé le",
    score: "Score",
    viewApplication: "Voir la candidature",
    shortlist: "Présélectionner",
    message: "Message",
    reject: "Rejeter",
    markHired: "Marquer embauché",
    hired: "Embauché",
    withdrawn: "Retiré",

    // Analytics page
    totalUsersLabel: "Total des utilisateurs",
    activePostsLabel: "Publications actives",
    eventsCreated: "Événements créés",
    productsServices: "Produits/Services",
    ordersCompleted: "Commandes terminées",
    activeGroupsLabel: "Groupes actifs",
    supportTicketsLabel: "Tickets de support",
    userGrowthOverTime: "Croissance des utilisateurs",
    opportunitiesByStatus: "Opportunités par statut",
    postsByCategory: "Publications par catégorie",
    eventsParticipation: "Participation aux événements",
    overviewTab: "Aperçu",
    usersTab: "Utilisateurs",
    contentTab: "Contenu",
    commerceTab: "Commerce",
    refreshButton: "Actualiser",
    exportReportButton: "Exporter le rapport",

    // Audit Logs page
    totalLogsLabel: "Total des journaux",
    todaysActivity: "Activité du jour",
    uniqueUsers: "Utilisateurs uniques",
    criticalActions: "Actions critiques",
    analyticsButton: "Analytique",
    hideAnalyticsButton: "Masquer analytique",
    refreshLogsButton: "Actualiser",
    exportLogsButton: "Exporter les journaux",
    searchLogsPlaceholder: "Rechercher par utilisateur, action ou objet",
    userTypeFilter: "Type d'utilisateur",
    allUsersLabel: "Tous les utilisateurs",
    individualUser: "Individuel",
    allActionsLabel: "Toutes les actions",
    allModulesLabel: "Tous les modules",
    dateRangeLabel: "Période",
    logsSelected: "journal(aux) sélectionné(s)",
    exportSelectedButton: "Exporter la sélection",
    timestampColumn: "Horodatage",
    userColumn: "Utilisateur",
    actionColumn: "Action",
    moduleColumn: "Module",
    objectAffectedColumn: "Objet concerné",
    ipAddressColumn: "Adresse IP",
    noLogsFound: "Aucun journal trouvé",
    noLogsFoundDesc: "Aucune entrée de journal ne correspond à vos filtres.",
    
    // Additional page labels
    totalPosts: "Total des publications",
    totalOpportunities: "Total des opportunités",
    showingXOfYPosts: "Affichage de {filtered} sur {total} publications",
    showingXOfYOpportunities: "Affichage de {filtered} sur {total} opportunités",
    loadMore: "Afficher plus",
    loadingMore: "Chargement…",
    showingXOfYMembers: "Affichage de {loaded} sur {total} membres",
    showingXOfYRequests: "Affichage de {loaded} sur {total} demandes",
    revenueAllTime: "Revenu (Tout temps)",
    listings: "Annonces",
    
    // Search placeholders
    searchPosts: "Rechercher des publications...",
    searchOpportunities: "Rechercher des opportunités...",
    searchEvents: "Rechercher des événements...",
    searchListings: "Rechercher des annonces...",
    
    // Filter labels and options
    statusPlaceholder: "Statut",
    mediaPlaceholder: "Média",
    visibilityPlaceholder: "Visibilité",
    typePlaceholder: "Type",
    sortPlaceholder: "Trier",
    unpublished: "Non publié",
    ongoing: "En cours",
    completed: "Terminé",
    cancelled: "Annulé",
    newestFirst: "Plus récent",
    oldestFirst: "Plus ancien",
    dateSoonest: "Date (Bientôt)",
    dateLatest: "Date (Plus tard)",
    priceLowToHigh: "Prix: Croissant",
    priceHighToLow: "Prix: Décroissant",

    // Vendor / Escrow translations
    vendor: "Vendeur",
    escrow: "Séquestre",
    escrowSettings: "Paramètres Séquestre",
    escrowProtection: "Protection Séquestre",
    escrowMilestones: "Séquestre et Jalons",
    milestones: "Jalons",
    milestone: "Jalon",
    milestoneName: "Nom du jalon",
    milestoneDescription: "Description (optionnel)",
    milestonePercentage: "Pourcentage",
    addMilestone: "Ajouter un jalon",
    deleteMilestone: "Supprimer le jalon",
    editMilestone: "Modifier le jalon",
    totalAllocation: "Allocation totale",
    buyerProtected: "Acheteur protégé",
    fundsHeldUntilDelivery: "Fonds retenus jusqu'à la livraison",
    disputeWindow: "Fenêtre de litige",
    timeToRaiseIssues: "Temps pour signaler des problèmes",
    escrowFee: "Frais de séquestre",
    perTransaction: "Par transaction",
    defaultMilestoneTemplate: "Modèle de jalons par défaut",
    setUpStandardMilestones: "Configurez vos jalons de paiement standard pour les nouvelles commandes",
    escrowConfiguration: "Configuration du séquestre",
    fineTuneEscrowSettings: "Affinez vos paramètres de séquestre et de libération",
    preferredCurrency: "Devise préférée",
    currencyForEscrow: "Devise pour vos transactions de séquestre",
    minimumOrderAmount: "Montant minimum de commande",
    ordersBelowSkipEscrow: "Les commandes inférieures à ce montant ignorent le séquestre",
    autoReleaseAfterDays: "Libération auto après (jours)",
    autoReleaseNote: "Jours pour libérer automatiquement si l'acheteur ne confirme pas. 0 pour manuel uniquement.",
    manualReleaseOnly: "Libération manuelle uniquement - l'acheteur doit confirmer chaque jalon",
    disputeWindowDays: "Fenêtre de litige (jours)",
    daysToDispute: "Jours pour contester après livraison",
    requireBuyerConfirmation: "Exiger confirmation de l'acheteur",
    buyerMustConfirm: "L'acheteur doit confirmer chaque jalon avant la libération des fonds",
    escrowFeeInfo: "Information sur les frais de séquestre",
    escrowFeeDescription: "Des frais sont appliqués à chaque transaction pour couvrir le traitement et la résolution des litiges.",
    inEscrow: "En séquestre",
    escrowStatus: "Statut du séquestre",
    releaseMilestone: "Libérer le jalon",
    currencyRates: "Devises et taux de change",
    exchangeRates: "Taux de change",
    refreshRates: "Actualiser les taux",
    ratesUpdated: "Les taux de change ont été actualisés.",
    currencyConverter: "Convertisseur de devises",
    convertAmounts: "Convertir les montants entre devises avec les taux actuels",
    convertedAmount: "Montant converti",
    platformDefaultCurrency: "Devise par défaut de la plateforme",
    allNewOrdersUseCurrency: "Toutes les nouvelles commandes utiliseront cette devise par défaut",
    manualRateOverride: "Modification manuelle des taux",
    manualRateNote: "Les taux modifiés manuellement ne seront pas mis à jour lors de l'actualisation.",
    secureTransactions: "Sécurisez vos transactions avec des paiements par jalons",
    milestoneBasedPayments: "Paiements par jalons",
    // Services panel
    servicesTitle: "Services",
    servicesDescription:
      "Choisissez les modules destinés aux membres qui sont activés pour votre association. Tous les services sont activés par défaut — décochez ceux que vous ne souhaitez pas.",
    servicesSelectAll: "Tout sélectionner",
    servicesClearAll: "Tout effacer",
    servicesSave: "Enregistrer les services",
    servicesSaving: "Enregistrement...",
    servicesSaved: "Services mis à jour",
    servicesSavedDesc: "Vos services activés ont été enregistrés avec succès.",
    servicesSaveFailed: "Impossible d'enregistrer les services.",

    // Roles & Admins
    rolesAdminsNav: "Rôles et admins",
    rolesAdminsTitle: "Rôles et admins",
    rolesAdminsSubtitle: "Gérez les rôles et les comptes admin de votre association",
    rolesAdminsNoAccessTitle: "Accès restreint",
    rolesAdminsNoAccessDesc:
      "Vous n'avez pas l'autorisation de gérer les rôles et les admins de cette association.",
    rolesTabRoles: "Rôles",
    rolesTabAdmins: "Admins",
    rolesDescription:
      "Définissez des rôles personnalisés et les autorisations qu'ils accordent au sein de votre association.",
    rolesCreate: "Créer un rôle",
    rolesEmpty: "Aucun rôle pour l'instant. Créez votre premier rôle pour commencer.",
    rolesSystem: "Système",
    rolesNoPermissions: "Aucune autorisation",
    rolesErrorLoad: "Impossible de charger les rôles.",
    rolesErrorCreate: "Impossible de créer le rôle.",
    rolesFormTitle: "Créer un rôle",
    rolesFormSubtitle: "Nommez le rôle et choisissez les autorisations qu'il accorde.",
    rolesFormName: "Nom du rôle",
    rolesFormNamePlaceholder: "ex. Modérateur de contenu",
    rolesFormDescriptionLabel: "Description (facultatif)",
    rolesFormDescriptionPlaceholder: "À quoi sert ce rôle ?",
    rolesFormPermissions: "Autorisations",
    rolesFormNameRequired: "Veuillez saisir un nom de rôle.",
    rolesFormPermissionsRequired: "Sélectionnez au moins une autorisation.",
    rolesFormSubmit: "Créer le rôle",
    rolesFormCreated: "Rôle créé",
    adminsDescription:
      "Gérez les comptes admin et leurs attributions de rôles au sein de votre association.",
    adminsCreate: "Ajouter un admin",
    adminsLookup: "Rechercher",
    adminsLookupPlaceholder: "Rechercher un admin par ID",
    adminsEmpty:
      "Aucun admin à afficher pour l'instant. Ajoutez un admin ou recherchez-en un par ID.",
    adminsColAdmin: "Admin",
    adminsColType: "Type",
    adminsColRoles: "Rôles",
    adminsColStatus: "Statut",
    adminsNoRoles: "Aucun rôle",
    adminsRevoke: "Révoquer le rôle",
    adminsAssignRole: "Attribuer un rôle",
    adminsActivate: "Activer",
    adminsDeactivate: "Désactiver",
    adminsRoleAssigned: "Rôle attribué",
    adminsRoleRevoked: "Rôle révoqué",
    adminsStatusUpdated: "Statut mis à jour",
    adminsErrorLoad: "Impossible de charger les admins.",
    adminsErrorLookup: "Admin introuvable.",
    adminsErrorRevoke: "Impossible de révoquer le rôle.",
    adminsErrorStatus: "Impossible de mettre à jour le statut.",
    adminsErrorCreate: "Impossible de créer l'admin.",
    adminsErrorAssign: "Impossible d'attribuer le rôle.",
    adminsFormTitle: "Ajouter un admin",
    adminsFormSubtitle: "Créez un compte admin rattaché à votre association.",
    adminsFormEmail: "E-mail",
    adminsFormPassword: "Mot de passe",
    adminsFormPasswordHint: "Au moins 8 caractères.",
    adminsFormType: "Type d'admin",
    adminsFormSubmit: "Créer l'admin",
    adminsFormCreated: "Admin créé",
    adminsFormEmailRequired: "Veuillez saisir une adresse e-mail.",
    adminsFormPasswordRequired: "Le mot de passe doit comporter au moins 8 caractères.",
    adminsFormTypeRequired: "Veuillez choisir un type d'admin.",
    adminsAssignFormTitle: "Attribuer un rôle",
    adminsAssignFormSubtitle: "Attribuer un rôle à",
    adminsAssignFormRole: "Rôle",
    adminsAssignFormSubmit: "Attribuer le rôle",
    unknownUser: "Utilisateur inconnu",
    errorTryAgain: "Une erreur s’est produite. Veuillez réessayer.",
    profileLoadFailed: "Impossible de charger votre profil.",
    profileUpdateFailed: "Impossible d’enregistrer votre profil.",
    uploadStartFailed: "Impossible de démarrer l’envoi.",
    passwordUpdateFailed: "Impossible de mettre à jour votre mot de passe.",
    avatarUploadFailed: "Impossible d’envoyer la photo.",
    avatarTypeInvalid: "Utilisez une photo JPG, PNG ou WebP.",
    avatarTooLarge: "La photo est trop volumineuse. La limite est de 5 Mo.",
    twoFactorPromptTitle: "Protégez votre compte administrateur",
    twoFactorPromptBody: "La vérification en deux étapes ajoute un second contrôle à la connexion : un mot de passe volé ne suffit plus pour ouvrir cette console. La configuration prend environ une minute.",
    twoFactorPromptTurnOn: "Activer la vérification en deux étapes",
    twoFactorPromptLater: "Me le rappeler plus tard",
    adminsColTwoStep: "Deux étapes",
    adminsTwoStepOn: "Deux étapes activées",
    adminsTwoStepOff: "Deux étapes désactivées",
    adminsResetTwoStep: "Réinitialiser la vérification en deux étapes",
    adminsResetTwoStepTitle: "Réinitialiser la vérification en deux étapes ?",
    adminsResetTwoStepBody: "Cela désactive la vérification en deux étapes pour cet administrateur. Il se connectera avec son mot de passe seul et devra la configurer à nouveau depuis son profil.",
    adminsResetTwoStepReason: "Motif (facultatif)",
    adminsResetTwoStepConfirm: "Réinitialiser",
    adminsResetTwoStepDone: "La vérification en deux étapes a été réinitialisée.",
    adminsResetTwoStepNotFound: "Cet administrateur est introuvable.",
    adminsResetTwoStepNotAllowed: "Vous n’êtes pas autorisé à réinitialiser la vérification en deux étapes de cet administrateur.",
    adminsResetTwoStepSelf: "Vous ne pouvez pas réinitialiser votre propre vérification ici. Utilisez votre profil.",
    adminsResetTwoStepRateLimited: "Trop de tentatives. Réessayez dans quelques minutes.",
    adminsResetTwoStepFailed: "Impossible de réinitialiser la vérification en deux étapes.",
    twoFactorEnableFailed: "Impossible de lancer la configuration de la double authentification.",
    twoFactorVerifyFailed: "Impossible de vérifier le code.",
    twoFactorDisableFailed: "Impossible de désactiver la double authentification.",
    analyticsLoadFailed: "Impossible de charger les statistiques.",
    ordersUnavailableTitle: "Les commandes ne sont pas encore disponibles pour les associations",
    ordersUnavailableDesc: "Les commandes passées pour les annonces de votre association ne peuvent pas encore être affichées ici.",
    yourAssociation: "Votre association",
    adminNotifTitle: "Notifications",
    adminNotifEmpty: "Rien ne demande votre attention pour le moment.",
    adminNotifMarkAllRead: "Tout marquer comme lu",
    adminNotifLoadError: "Impossible de charger les notifications. Réessayez.",
    adminNotifUnread: "non lues",
    adminNotifRefresh: "Actualiser",
    unknownOrganisation: "Organisation inconnue",
    opportunityAmountInvalid: "Saisissez un montant valide avec 2 décimales au maximum (par exemple 1500.50). Il ne peut être ni négatif ni trop élevé.",
    analyticsUnavailableTitle: "Les statistiques ne sont pas encore disponibles",
    analyticsUnavailableDesc: "Ces graphiques n’ont pas encore de source de données ; rien n’est donc affiché.",
    evRegTitle: "Inscription",
    evRegWhere: "Où les gens s'inscrivent-ils ?",
    evRegInApp: "Sur DiaspoPlug",
    evRegExternal: "Sur un autre site web",
    evRegUrlLabel: "Site d'inscription",
    evRegUrlPlaceholder: "https://example.com/register",
    evRegUrlHelp: "Les gens voient un court avis les informant qu'ils quittent DiaspoPlug, puis la page s'ouvre dans un nouvel onglet.",
    evRegUrlInvalid: "Saisissez une adresse web valide commençant par http:// ou https://.",
    evRegAlreadyOne: "{{count}} personne s'est déjà inscrite ici et conserve son inscription.",
    evRegAlreadyOther: "{{count}} personnes se sont déjà inscrites ici et conservent leur inscription.",
    evRegFormTitle: "Formulaire d'inscription",
    evRegFormHelp: "Les questions auxquelles les gens répondent en s'inscrivant.",
    evRegDefaultBadge: "Par défaut",
    evRegRequired: "Obligatoire",
    evRegRemove: "Supprimer {{name}}",
    evRegMoveUp: "Monter {{name}}",
    evRegMoveDown: "Descendre {{name}}",
    evRegRestore: "Rétablir les champs par défaut",
    evRegAddDefaults: "Ajouter les champs par défaut",
    evRegAddQuestion: "Ajouter une question",
    evRegQuestion: "Question",
    evRegQuestionPlaceholder: "p. ex. Régime alimentaire",
    evRegAnswerType: "Type de réponse",
    evRegOptions: "Options",
    evRegOptionN: "Option {{index}}",
    evRegAddOption: "Ajouter une option",
    evRegRemoveOption: "Supprimer l'option {{index}}",
    evRegExistingNote: "Les personnes déjà inscrites ne se verront pas poser les nouvelles questions.",
    evRegEmptyForm: "Aucune question pour l'instant.",
    evRegTypeText: "Texte court",
    evRegTypeTextarea: "Texte long",
    evRegTypeEmail: "E-mail",
    evRegTypePhone: "Téléphone",
    evRegTypeNumber: "Nombre",
    evRegTypeDate: "Date",
    evRegTypeSelect: "Choix unique",
    evRegTypeMultiselect: "Choix multiple",
    evRegTypeCheckbox: "Case à cocher",
    evRegDefaultFullName: "Nom complet",
    evRegDefaultEmail: "Adresse e-mail",
    evRegDefaultPhone: "Numéro de téléphone",
    evRegDefaultJobTitle: "Poste",
    evRegErrLabelRequired: "Saisissez la question.",
    evRegErrLabelTooLong: "La question ne peut dépasser 150 caractères.",
    evRegErrOptionsRequired: "Ajoutez au moins une option.",
    evRegErrOptionsTooMany: "30 options au maximum.",
    evRegErrOptionTooLong: "Chaque option ne peut dépasser 80 caractères.",
    evRegErrOptionsDuplicate: "Les options doivent être différentes.",
    evRegErrTooMany: "Un formulaire peut contenir 25 questions au maximum.",
    evRegErrForm: "Veuillez d'abord corriger les questions du formulaire d'inscription.",
    evRegSaveFormFailed: "L'événement a été enregistré, mais son formulaire d'inscription n'a pas pu l'être : {{message}} Ouvrez Modifier pour réessayer.",
    evRegViewAnswers: "Voir les réponses",
    evRegAnswersTitle: "Réponses à l'inscription",
    evRegAnswersFor: "Réponses de {{name}}",
    evRegNoAnswers: "Aucune réponse n'a été enregistrée pour cette inscription.",
    evRegYes: "Oui",
    evRegNo: "Non",
    evRegCsvQuantity: "Quantité",
    evRegExportCsv: "Exporter en CSV",
    evRegClose: "Fermer",
    evRegNothingToExport: "Il n'y a pas encore d'inscriptions à exporter.",
    evRegExportFailed: "Les inscriptions n'ont pas pu être exportées. Veuillez réessayer.",
    evRegColName: "Nom",
    evRegColEmail: "E-mail",
    evRegColRegistered: "Inscrit le",
    evRegColTicket: "Billet",
    evRegColRegistration: "Inscription",
    evRegColPayment: "Paiement",
    evRegColCheckIn: "Enregistrement",
    evRegLoadFailed: "Les paramètres d'inscription n'ont pas pu être chargés et ne peuvent pas être modifiés pour l'instant. Fermez cette fenêtre et rouvrez l'événement pour réessayer.",

    // Sidebar groups (merged menu) + Profile join policy
    navMenu: "Menu principal",
    openMenu: "Ouvrir le menu",
    navContent: "Contenu",
    navPeople: "Personnes",
    navSupport: "Assistance",
    inviteOnlyOption: "Sur invitation uniquement",
    paidSetOnPaymentTab: "Payant (défini dans l'onglet Paiement)",
    // Set-password page (email + one-time code)
    setPasswordTitle: "Définissez votre mot de passe",
    setPasswordDescRequest: "Saisissez votre adresse e-mail et nous vous enverrons un code à usage unique pour définir votre mot de passe.",
    setPasswordDescReset: "Saisissez le code envoyé à {{email}} et choisissez votre mot de passe.",
    setPasswordEmail: "Adresse e-mail",
    setPasswordSendCode: "Envoyez-moi un code",
    setPasswordSending: "Envoi en cours…",
    setPasswordHaveCode: "J'ai déjà un code",
    setPasswordCodeSent: "Si un compte administrateur utilise cette adresse e-mail, nous avons envoyé un code.",
    setPasswordCode: "Code à usage unique",
    setPasswordNewPassword: "Nouveau mot de passe",
    setPasswordConfirmPassword: "Confirmer le nouveau mot de passe",
    setPasswordRules: "Au moins 12 caractères, avec une majuscule, une minuscule, un chiffre et un symbole.",
    setPasswordShow: "Afficher le mot de passe",
    setPasswordHide: "Masquer le mot de passe",
    setPasswordSubmit: "Définir le mot de passe",
    setPasswordSubmitting: "Enregistrement…",
    setPasswordResend: "Envoyer un nouveau code",
    setPasswordDifferentEmail: "Utiliser une autre adresse e-mail",
    setPasswordBackToLogin: "Retour à la connexion",
    setPasswordErrEmail: "Saisissez une adresse e-mail valide.",
    setPasswordErrCode: "Saisissez le code reçu par e-mail.",
    setPasswordErrTooShort: "Le mot de passe doit comporter au moins 12 caractères.",
    setPasswordErrTooLong: "Le mot de passe ne peut pas dépasser 128 caractères.",
    setPasswordErrUpper: "Ajoutez au moins une lettre majuscule.",
    setPasswordErrLower: "Ajoutez au moins une lettre minuscule.",
    setPasswordErrNumber: "Ajoutez au moins un chiffre.",
    setPasswordErrSpecial: "Ajoutez au moins un symbole, par exemple ! ou #.",
    setPasswordErrMismatch: "Les deux mots de passe ne correspondent pas.",
    setPasswordErrInvalidCode: "Ce code est invalide, a expiré ou a déjà été utilisé. Envoyez un nouveau code et réessayez.",
    setPasswordErrWeak: "Ce mot de passe est trop courant ou figure dans une fuite de données. Choisissez-en un autre.",
    setPasswordErrGeneric: "Impossible de définir votre mot de passe. Veuillez réessayer.",
    setPasswordErrSend: "Impossible d'envoyer le code. Veuillez réessayer.",
    setPasswordSuccessTitle: "Mot de passe défini",
    setPasswordSuccessBody: "Votre mot de passe a été défini. Connectez-vous avec votre nouveau mot de passe.",
    adminSecCodeLabel: "Code à 6 chiffres",
    adminSecRetry: "Réessayer",
    adminSecCurrentPassword: "Mot de passe actuel",
    adminSecLoginTitle: "Vérification en deux étapes",
    adminSecLoginSubtitle: "Encore une étape pour terminer la connexion.",
    adminSecLoginEmailPrompt: "Nous avons envoyé un code à {{email}}",
    adminSecLoginTotpPrompt: "Saisissez le code à 6 chiffres de votre application d'authentification",
    adminSecLoginVerify: "Vérifier et se connecter",
    adminSecLoginVerifying: "Vérification…",
    adminSecLoginBack: "Retour au mot de passe",
    adminSecLoginResend: "Envoyer un nouveau code",
    adminSecLoginResendIn: "Nouveau code dans {{seconds}} s",
    adminSecLoginResent: "Un nouveau code est en route.",
    adminSecErrorsGeneric: "Une erreur s'est produite. Veuillez réessayer.",
    adminSecErrorsCodeFormat: "Saisissez le code à 6 chiffres.",
    adminSecErrorsPasswordRequired: "Saisissez votre mot de passe actuel.",
    adminSecErrorsProfileFailed: "Impossible d'enregistrer vos informations. Veuillez réessayer.",
    adminSecErrorsPasswordFailed: "Impossible de changer votre mot de passe. Veuillez réessayer.",
    adminSecErrorsADMIN_2FA_CODE_INVALID: "Ce code n'est pas correct. Vérifiez-le et réessayez.",
    adminSecErrorsADMIN_2FA_CODE_EXPIRED: "Cette connexion a expiré. Saisissez à nouveau votre mot de passe.",
    adminSecErrorsADMIN_2FA_TOO_MANY_ATTEMPTS: "Trop de codes erronés. Attendez quelques minutes, puis reconnectez-vous.",
    adminSecErrorsADMIN_2FA_RESEND_COOLDOWN: "Veuillez patienter un instant avant de demander un autre code.",
    adminSecErrorsADMIN_2FA_ALREADY_ENABLED: "La vérification en deux étapes est déjà active. Désactivez-la d'abord pour changer de méthode.",
    adminSecErrorsADMIN_2FA_NOT_ENABLED: "La vérification en deux étapes n'est pas activée.",
    adminSecErrorsADMIN_2FA_SETUP_NOT_STARTED: "La configuration n'a pas été démarrée ou a expiré. Recommencez.",
    adminSecErrorsADMIN_2FA_UNAVAILABLE: "La vérification en deux étapes est indisponible pour le moment. Veuillez réessayer bientôt.",
    adminSecErrorsADMIN_PASSWORD_INCORRECT: "Le mot de passe actuel n'est pas correct.",
    adminSecErrorsADMIN_PASSWORD_WEAK: "Ce mot de passe est trop faible ou trop courant. Choisissez-en un autre.",
    adminSecErrorsADMIN_PROFILE_INVALID: "Vérifiez votre nom et votre numéro de téléphone. Utilisez un numéro international comme +233201234567.",
    adminSecErrorsADMIN_RESET_CODE_INVALID: "Ce code est invalide, expiré ou déjà utilisé. Envoyez un nouveau code et réessayez.",
    adminSecErrorsADMIN_ACCOUNT_LOCKED: "Ce compte est temporairement verrouillé après trop de tentatives. Réessayez plus tard.",
    adminSecErrorsRATE_LIMITED: "Trop de tentatives. Veuillez patienter une minute et réessayer.",
    adminSecPasswordChangedTitle: "Mot de passe modifié",
    adminSecPasswordChangedBody: "Veuillez vous reconnecter avec votre nouveau mot de passe.",
    adminSecProfileNameTooLong: "Les noms peuvent comporter 60 caractères au maximum.",
    adminSecProfilePhoneFormat: "Saisissez le numéro de téléphone au format international, par exemple +233201234567.",
    adminSecProfileSavedNote: "Votre nom et votre téléphone sont enregistrés dans votre compte administrateur. Les autres informations de cette page restent uniquement dans ce navigateur.",
    adminSecTwoFactorTitle: "Authentification à deux facteurs",
    adminSecTwoFactorDescription: "Demande un second code à la connexion : un mot de passe volé ne suffit plus.",
    adminSecTwoFactorStatusLabel: "Méthode actuelle",
    adminSecTwoFactorMethodOff: "Désactivée",
    adminSecTwoFactorMethodApp: "Application d'authentification",
    adminSecTwoFactorMethodEmail: "Codes par e-mail",
    adminSecTwoFactorLoading: "Vérification…",
    adminSecTwoFactorTurnOff: "Désactiver",
    adminSecTwoFactorUseApp: "Utiliser une application d'authentification",
    adminSecTwoFactorSwitchToApp: "Passer à une application d'authentification",
    adminSecTwoFactorAppExplain: "Une application gratuite sur votre téléphone (Google Authenticator, Authy, Microsoft Authenticator) affiche un nouveau code toutes les 30 secondes. Fonctionne sans réseau.",
    adminSecTwoFactorUseEmail: "Utiliser des codes par e-mail",
    adminSecTwoFactorEmailExplain: "Nous envoyons un code à 6 chiffres à votre adresse administrateur à chaque connexion. Simple, mais il faut accéder à votre boîte mail.",
    adminSecTwoFactorAppTitle: "Configurer une application d'authentification",
    adminSecTwoFactorAppSteps: "Scannez le code QR avec votre application, puis saisissez le code à 6 chiffres affiché.",
    adminSecTwoFactorPreparing: "Préparation de votre code…",
    adminSecTwoFactorQrAlt: "Code QR à scanner avec votre application d'authentification",
    adminSecTwoFactorSecretHelp: "Impossible de scanner ? Saisissez plutôt cette clé dans votre application.",
    adminSecTwoFactorSecretLabel: "Clé de configuration",
    adminSecTwoFactorCopy: "Copier",
    adminSecTwoFactorCopied: "Copié",
    adminSecTwoFactorCopyFailed: "Copie impossible. Sélectionnez la clé et copiez-la manuellement.",
    adminSecTwoFactorConfirmEnable: "Confirmer et activer",
    adminSecTwoFactorEnabledTitle: "La connexion à deux facteurs est activée",
    adminSecTwoFactorEnabledApp: "Désormais, un code de votre application d'authentification sera nécessaire pour vous connecter.",
    adminSecTwoFactorEnabledEmail: "Désormais, nous vous enverrons un code par e-mail à chaque connexion.",
    adminSecTwoFactorDisabledTitle: "La connexion à deux facteurs est désactivée",
    adminSecTwoFactorDisabledBody: "Votre compte n'est plus protégé que par votre mot de passe.",
    adminSecTwoFactorEmailTitle: "Activer les codes par e-mail",
    adminSecTwoFactorEmailSent: "Nous avons envoyé un code à {{email}}. Saisissez-le ci-dessous.",
    adminSecTwoFactorEmailSending: "Envoi d'un code à votre adresse e-mail…",
    adminSecTwoFactorDisableTitle: "Désactiver la connexion à deux facteurs",
    adminSecTwoFactorDisableAppHelp: "Saisissez votre mot de passe et le code actuel de votre application d'authentification.",
    adminSecTwoFactorDisableEmailHelp: "Saisissez votre mot de passe, demandez un code par e-mail, puis saisissez-le.",
    adminSecTwoFactorSendCode: "Envoyer le code",
    setPasswordErrRateLimited: "Trop de tentatives. Veuillez patienter une minute et réessayer.",
  },
  de: {
    // Navigation
    dashboard: "Dashboard",
    members: "Mitglieder",
    posts: "Beiträge",
    events: "Veranstaltungen",
    marketplace: "Marktplatz",
    orders: "Bestellungen",
    groups: "Gruppen",
    opportunities: "Möglichkeiten",
    tickets: "Support-Tickets",
    auditLogs: "Audit-Protokolle",
    settings: "Einstellungen",
    profile: "Profil",
    logout: "Abmelden",
    analytics: "Analytik",
    associationProfile: "Vereinsprofil",
    supportTickets: "Meldungen & Beschwerden",

    // Quick Actions
    quickActions: "Schnellaktionen",
    newPost: "Beitrag",
    newEvent: "Ereignis",
    newOpportunity: "Möglichkeit",
    newListing: "Anzeige",

    // Settings
    settingsTitle: "Einstellungen",
    settingsSubtitle: "Verwalten Sie Ihre Präferenzen und Kontoeinstellungen",
    languageAppearance: "Sprache & Erscheinungsbild",
    languageAppearanceDesc: "Steuern Sie die Sprache und das Thema Ihres Dashboards.",
    language: "Sprache",
    theme: "Thema",
    notifications: "Benachrichtigungen",
    notificationsDesc: "Verwalten Sie Ihre Benachrichtigungseinstellungen.",
    emailNotifications: "E-Mail-Benachrichtigungen",
    pushNotifications: "Push-Benachrichtigungen",
    smsNotifications: "SMS-Benachrichtigungen",
    accessibility: "Barrierefreiheit",
    accessibilityDesc: "Barrierefreiheitseinstellungen zur Verbesserung der Benutzerfreundlichkeit.",
    fontSize: "Schriftgröße",
    highContrastMode: "Hoher Kontrastmodus",
    screenReaderSupport: "Screenreader-Unterstützung",
    securityPrivacy: "Sicherheit & Datenschutz",
    securityPrivacyDesc: "Verwalten Sie die Sicherheitseinstellungen Ihres Kontos.",
    changePassword: "Passwort ändern",
    twoFactorAuth: "Zwei-Faktor-Authentifizierung",
    sessionTimeout: "Sitzungszeitüberschreitung",
    idleTitle: "Noch da?",
    idleBodyOne: "Sie werden in {{count}} Sekunde wegen Inaktivität abgemeldet.",
    idleBodyOther: "Sie werden in {{count}} Sekunden wegen Inaktivität abgemeldet.",
    idleStay: "Angemeldet bleiben",
    idleSignedOutTitle: "Abgemeldet",
    idleSignedOutBody: "Sie wurden nach einer Zeit der Inaktivität abgemeldet. Melden Sie sich erneut an, um fortzufahren.",
    sessionEndedTitle: "Sitzung beendet",
    sessionEndedBody: "Ihre Sitzung konnte nicht verlängert werden. Bitte melden Sie sich erneut an.",
    saveSettings: "Einstellungen speichern",
    cancel: "Abbrechen",
    settingsSaved: "Einstellungen erfolgreich gespeichert",

    // Common
    save: "Speichern",
    search: "Suchen",
    filter: "Filter",
    create: "Erstellen",
    edit: "Bearbeiten",
    delete: "Löschen",
    view: "Ansehen",
    confirm: "Bestätigen",
    loading: "Laden...",
    refresh: "Aktualisieren",
    viewAll: "Alle anzeigen",
    saveChanges: "Änderungen speichern",

    // Dashboard
    welcomeBack: "Willkommen zurück",
    totalMembers: "Gesamtmitglieder",
    activeMembers: "Aktive Mitglieder (30T)",
    activePosts: "Beiträge (30T)",
    activeOpportunities: "Aktive Möglichkeiten",
    upcomingEvents: "Kommende Veranstaltungen",
    activeListings: "Aktive Anzeigen",
    totalOrders: "Bestellungen (30T)",
    revenue: "Umsatz (30T)",
    recentActivity: "Letzte Aktivität",
    last7Days: "Letzte 7 Tage",
    last30Days: "Letzte 30 Tage",
    last90Days: "Letzte 90 Tage",
    lastYear: "Letztes Jahr",

    // Activity Feed
    newMemberJoined: "Neues Mitglied beigetreten",
    newPostPublished: "Neuer Beitrag veröffentlicht",
    newOrderReceived: "Neue Bestellung erhalten",
    eventRegistration: "Veranstaltungsregistrierung",
    membershipPending: "Mitgliedschaft ausstehend",

    // Profile
    associationProfileSettings: "Vereinsprofil & Einstellungen",
    associationProfileSubtitle: "Verwalten Sie die Identität, Datenschutz, Monetarisierung und Branding Ihres Vereins.",
    basicInfo: "Grundinfo",
    contactInfo: "Kontakt",
    membership: "Mitgliedschaft",
    payment: "Zahlung",
    communities: "Gemeinschaften",
    admins: "Admins",
    associationIdentity: "Vereinsidentität",
    associationName: "Vereinsname",
    associationType: "Vereinsart",
    privacyType: "Datenschutztyp",
    description: "Beschreibung",
    logo: "Logo",
    bannerImage: "Bannerbild",
    uploadLogo: "Logo hochladen",
    uploadBanner: "Banner hochladen",
    primaryContactDetails: "Hauptkontaktdaten",
    contactEmail: "Kontakt-E-Mail",
    contactPhone: "Kontakttelefon",
    website: "Website",
    address: "Adresse / Standort",
    countriesServed: "Bediente Länder",
    memberPolicies: "Mitgliederrichtlinien",
    joinPolicy: "Beitrittsrichtlinie",
    whoCanPost: "Wer kann posten",
    paidAssociation: "Bezahlter Verein",
    paymentType: "Zahlungsart",
    paymentAmount: "Zahlungsbetrag",
    linkedCommunities: "Verknüpfte Gemeinschaften",
    adminAssignments: "Admin-Zuweisungen",

    // Members
    membersTitle: "Mitglieder",
    membersSubtitle: "Verwalten Sie Ihre Vereinsmitglieder",
    inviteMember: "Mitglied einladen",
    totalMembersCount: "Gesamtmitglieder",
    pendingApprovals: "Ausstehende Genehmigungen",
    activeThisMonth: "Aktiv diesen Monat",
    memberSince: "Mitglied seit",

    // Posts
    postsTitle: "Beiträge",
    postsSubtitle: "Vereinsbeiträge erstellen und verwalten",
    createPost: "Neuer Beitrag",
    publishedPosts: "Veröffentlicht",
    draftPosts: "Entwürfe",
    scheduledPosts: "Geplant",
    allStatus: "Alle Status",
    published: "Veröffentlicht",
    draft: "Entwurf",
    scheduled: "Geplant",
    allMedia: "Alle Medien",
    text: "Text",
    image: "Bild",
    video: "Video",
    allVisibility: "Alle",
    membersOnly: "Mitglieder",
    public: "Öffentlich",

    // Events
    eventsTitle: "Veranstaltungen",
    eventsSubtitle: "Vereinsveranstaltungen erstellen und verwalten",
    createEvent: "Veranstaltung erstellen",
    upcomingEventsCount: "Kommende Veranstaltungen",
    totalRegistrations: "Gesamtanmeldungen",
    ticketRevenue: "Ticketeinnahmen",
    avgAttendance: "Durchschn. Teilnahme",
    allTypes: "Alle Typen",
    free: "Kostenlos",
    paid: "Bezahlt",

    // Opportunities
    opportunitiesTitle: "Möglichkeiten",
    opportunitiesSubtitle: "Stellenangebote, Ehrenämter und Fördermöglichkeiten verwalten",
    createOpportunity: "Neue Möglichkeit",
    openOpportunities: "Offen",
    totalApplicants: "Gesamtbewerber",
    shortlisted: "Vorausgewählt",
    job: "Stelle",
    volunteer: "Ehrenamt",
    training: "Ausbildung",
    funding: "Finanzierung",
    scholarship: "Stipendium",

    // Marketplace
    marketplaceTitle: "Marktplatz",
    marketplaceSubtitle: "Produkte und Dienstleistungen Ihres Vereins verwalten",
    addProductService: "Produkt/Dienst hinzufügen",
    lowStockItems: "Geringer Bestand",
    product: "Produkt",
    service: "Dienstleistung",

    // Orders

    // Groups
    groupsTitle: "Gruppen",
    groupsSubtitle: "Vereins-Chatgruppen verwalten",
    createGroup: "Gruppe erstellen",
    activeGroups: "Aktive Gruppen",
    totalGroupMembers: "Gesamtmitglieder",

    // Tickets
    ticketsTitle: "Meldungen & Beschwerden",
    ticketsSubtitle: "Supportanfragen von Mitgliedern verwalten",
    createTicket: "Ticket erstellen",
    openTickets: "Offene Tickets",
    resolvedTickets: "Gelöst",
    avgResponseTime: "Durchschn. Antwortzeit",

    // Audit Logs
    auditLogsTitle: "Audit-Protokolle",
    auditLogsSubtitle: "Alle Benutzer- und Adminaktionen einsehen",
    exportLogs: "Protokolle exportieren",
    totalActions: "Gesamtaktionen",
    todayActions: "Heute",
    thisWeekActions: "Diese Woche",

    // Analytics
    analyticsTitle: "Analytik & Berichte",
    analyticsSubtitle: "Umfassende Analysen für Ihren Verein anzeigen",
    exportReport: "Bericht exportieren",
    dateRange: "Zeitraum",
    today: "Heute",
    thisWeek: "Diese Woche",
    thisMonth: "Diesen Monat",
    thisQuarter: "Dieses Quartal",
    thisYear: "Dieses Jahr",
    customRange: "Benutzerdefiniert",

    // Login
    adminLogin: "Admin-Anmeldung",
    loginSubtitle: "Melden Sie sich an, um auf Ihr Dashboard zuzugreifen",
    email: "E-Mail",
    password: "Passwort",
    rememberMe: "Angemeldet bleiben",
    forgotPassword: "Passwort vergessen?",
    login: "Anmelden",
    loggingIn: "Anmeldung...",
    sendResetLink: "Link senden",

    // Themes
    lightMode: "Hellmodus",
    darkMode: "Dunkelmodus",
    systemDefault: "Systemstandard",

    // Font sizes
    small: "Klein",
    medium: "Mittel",
    large: "Groß",
    extraLarge: "Sehr groß",

    // Time periods
    minutes15: "15 Minuten",
    minutes30: "30 Minuten",
    hour1: "1 Stunde",
    hours4: "4 Stunden",
    never: "Nie",

    // Association Admin
    associationAdmin: "Vereinsadmin",
    switchAssociation: "Verein wechseln",

    // Additional common
    actions: "Aktionen",
    status: "Status",
    type: "Typ",
    time: "Zeit",
    name: "Name",
    role: "Rolle",
    phone: "Telefon",
    all: "Alle",
    active: "Aktiv",
    inactive: "Inaktiv",
    pending: "Ausstehend",
    suspended: "Gesperrt",
    rejected: "Abgelehnt",
    remove: "Entfernen",
    add: "Hinzufügen",
    update: "Aktualisieren",
    success: "Erfolg",
    error: "Fehler",
    warning: "Warnung",
    info: "Info",
    clearFilters: "Filter löschen",
    sortBy: "Sortieren nach",
    ascending: "Aufsteigend",
    descending: "Absteigend",
    newest: "Neueste",
    oldest: "Älteste",
    engagementTrend: "Engagement-Trend",
    comments: "Kommentare",
    likes: "Gefällt mir",
    manageAdmins: "Vereinsadmins verwalten",
    assignNewAdmin: "Neuen Admin zuweisen",
    linkCommunities: "Gemeinschaften verknüpfen",
    communityName: "Gemeinschaftsname",
    unlink: "Verknüpfung aufheben",
    linkRequestSent: "Anfrage gesendet: Warten auf die Genehmigung der Gemeinschaft",
    linkRequestLinked: "Verknüpft",
    linkFailed: "Die Gemeinschaft konnte nicht verknüpft werden",
    outgoingLinkRequests: "Gesendete Verknüpfungsanfragen",
    outgoingLinkRequestsDesc: "Anfragen dieser Vereinigung, mit einer Gemeinschaft verknüpft zu werden.",
    noOutgoingLinkRequests: "Noch keine Verknüpfungsanfragen.",
    linkRequestStatusPending: "Ausstehend",
    linkRequestStatusApproved: "Genehmigt",
    linkRequestStatusDeclined: "Abgelehnt",
    withdrawRequest: "Anfrage zurückziehen",
    withdrawRequestAria: "Verknüpfungsanfrage an {name} zurückziehen",
    linkRequestWithdrawn: "Anfrage zurückgezogen",
    withdrawFailed: "Die Anfrage konnte nicht zurückgezogen werden",
    linkRequestsLoadError: "Verknüpfungsanfragen konnten nicht geladen werden.",
    unknownCommunity: "Unbekannte Gemeinschaft",
    requestedOn: "Angefragt am {date}",
    linkRequestsRetry: "Erneut versuchen",
    linkCommunityTitle: "Community verknüpfen",
    linkCommunityHelp: "Nur öffentliche Communities können angefragt werden. Die Admins der Community bestätigen die Verknüpfung.",
    communityPickerLabel: "Community",
    communityPickerPlaceholder: "Öffentliche Communities nach Namen suchen",
    pickerMinChars: "Geben Sie mindestens {count} Zeichen ein, um zu suchen.",
    pickerSearching: "Suche läuft…",
    communityPickerNoResults: "Keine passende öffentliche Community gefunden. Versuchen Sie einen anderen Namen.",
    pickerError: "Die Suche ist gerade nicht verfügbar. Bitte versuchen Sie es gleich noch einmal.",
    communityPickerResultsOne: "{count} Community gefunden",
    communityPickerResultsOther: "{count} Communities gefunden",
    pickerSelected: "Ausgewählt: {name}",
    pickerClear: "Auswahl entfernen",
    communityAlreadyLinked: "Bereits verknüpft",
    communityRequestPending: "Anfrage ausstehend",
    communityMembersCount: "{count} Mitglieder",
    sendLinkRequest: "Verknüpfungsanfrage senden",
    sendingLinkRequest: "Wird gesendet…",
    pageLoadFailed: "Diese Seite konnte nicht geladen werden",
    pageLoadFailedHint: "Die App wurde möglicherweise aktualisiert, während sie geöffnet war. Laden Sie neu, um die neueste Version zu erhalten.",
    reloadPage: "Neu laden",
    personPickerLabel: "Person suchen",
    personPickerPlaceholder: "Nach Name oder @Benutzername suchen",
    personPickerNoResults: "Keine Personen gefunden. Versuchen Sie einen anderen Namen oder @Benutzernamen.",
    personPickerResultsOne: "{count} Person gefunden",
    personPickerResultsOther: "{count} Personen gefunden",
    invitePersonLabel: "Person einladen",
    inviteSentTitle: "Einladung gesendet",
    inviteSentDesc: "{name} wurde zum Beitritt eingeladen.",
    inviteAlreadyMemberTitle: "Bereits Mitglied",
    inviteAlreadyMemberDesc: "{name} ist bereits Mitglied, daher wurde keine Einladung gesendet.",
    inviteAlreadyRequestedTitle: "Beitritt bereits angefragt",
    inviteAlreadyRequestedDesc: "{name} hat eine offene Beitrittsanfrage. Prüfen Sie sie unter „Ausstehend“.",
    inviteFailed: "Die Einladung konnte nicht gesendet werden",
    groupInviteDescription: "Suchen Sie eine Person nach Name oder @Benutzername. Sie erscheint im Tab „Einladungen“, bis sie annimmt.",
    assignAdminMemberHint: "Nur bestehende Mitglieder dieser Vereinigung können Admins oder Moderatoren werden.",
    assignAdminFailed: "Der Admin konnte nicht zugewiesen werden",
    roleChangeRefusedTitle: "Rollenänderung noch nicht erlaubt",
    roleChangeRefusedDesc: "Der Server akzeptiert noch keine Rollenänderungen aus dieser Konsole. Es wurde nichts geändert. Bitten Sie vorerst einen Plattform-Admin, die Änderung vorzunehmen.",
    removeAdminFailed: "Der Admin konnte nicht entfernt werden",
    applicantsSearchPlaceholder: "Bewerber nach Namen suchen",
    analyticsNotAvailable: "Nicht verfügbar",
    analyticsThisPeriod: "+{count} in diesem Zeitraum",
    trendMembers: "Mitglieder",
    seriesNotAvailable: "{series}: nicht verfügbar",
    memberTrendNoData: "Das Mitgliederwachstum ist gerade nicht verfügbar.",
    chartLegend: "Diagrammlegende",
    primaryAdmin: "Hauptadmin",
    admin: "Admin",
    subscriptionPeriod: "Abonnementzeitraum",
    paymentCurrency: "Zahlungswährung",
    oneTime: "Einmalig",
    subscription: "Abonnement",
    monthly: "Monatlich",
    quarterly: "Vierteljährlich",
    yearly: "Jährlich",
    openAnyone: "Offen (Jeder kann beitreten)",
    approvalRequired: "Genehmigung erforderlich",
    adminsOnly: "Nur Admins",
    publicType: "Öffentlich",
    privateType: "Privat",
    member: "Mitglied",
    subAdmin: "Sub-Admin",
    viewProfile: "Profil anzeigen",
    changeRole: "Rolle ändern",
    removeMember: "Mitglied entfernen",
    noMembersYet: "Noch keine Mitglieder",
    inviteFirstMembers: "Laden Sie Ihre ersten Mitglieder ein, um Ihren Verein aufzubauen.",
    searchByNamePhoneEmail: "Nach Name, Telefon oder E-Mail suchen",
    membershipStatus: "Mitgliedschaftsstatus",
    paymentStatus: "Zahlungsstatus",
    allPayment: "Alle Zahlungen",
    allRoles: "Alle Rollen",
    paidStatus: "Bezahlt",
    unpaidStatus: "Unbezahlt",
    expiredStatus: "Abgelaufen",
    subscriptionActive: "Abonnement aktiv",
    subscriptionFailed: "Abonnement fehlgeschlagen",
    pendingApproval: "Genehmigung ausstehend",
    leftAssociation: "Verein verlassen",
    nameAZ: "Name A-Z",
    nameZA: "Name Z-A",
    joinDateNewest: "Beitrittsdatum (Neueste)",
    joinDateOldest: "Beitrittsdatum (Älteste)",
    joinDate: "Beitrittsdatum",
    postActions: "Beitragsaktionen",
    drafts: "Entwürfe",
    pinned: "Angeheftet",
    filters: "Filter",
    mediaType: "Medientyp",
    visibility: "Sichtbarkeit",
    pickDateRange: "Zeitraum wählen",
    clearAllFilters: "Alle Filter löschen",
    archived: "Archiviert",
    removed: "Entfernt",
    link: "Link",
    noPostsYet: "Noch keine Beiträge",
    createFirstPost: "Erstellen Sie Ihren ersten Beitrag, um Mitglieder zu engagieren",
    selectAll: "Alle auswählen",
    select: "Auswählen",
    titleExcerpt: "Titel / Auszug",
    media: "Medien",
    author: "Autor",
    engagement: "Engagement",
    publishedAt: "Veröffentlicht am",
    schedule: "Planen",
    unpin: "Lösen",
    pinToTop: "Nach oben anheften",
    viewDetails: "Details anzeigen",
    editEvent: "Veranstaltung bearbeiten",
    manageRegistrations: "Anmeldungen verwalten",
    unpublish: "Veröffentlichung aufheben",
    publish: "Veröffentlichen",
    deleteEvent: "Veranstaltung löschen",
    registered: "registriert",
    virtualEvent: "Virtuelle Veranstaltung",

    // Opportunities
    noOpportunitiesYet: "Noch keine Möglichkeiten",
    createFirstOpportunity: "Erstellen Sie Ihre erste Möglichkeit, um Bewerber zu erhalten",
    opportunityActions: "Möglichkeitsaktionen",
    closed: "Geschlossen",
    openDetails: "Details öffnen",
    closeApplications: "Bewerbungen schließen",
    viewApplicants: "Bewerber anzeigen",
    applicants: "Bewerber",
    deadline: "Frist",
    open: "Offen",
    other: "Andere",
    quickTips: "Schnelle Tipps",
    tipScreeningQuestions: "Verwenden Sie Screening-Fragen, um irrelevante Bewerbungen zu reduzieren.",
    tipDeadline: "Setzen Sie eine Bewerbungsfrist, um Bewerbungen automatisch zu schließen.",
    tipCVUploads: "Fordern Sie CV-Uploads für Stellenbewerbungen an.",

    // Dashboard
    vsLastMonth: "vs letzten Monat",

    // Modal translations
    editEventLabel: "Veranstaltung bearbeiten",
    basicInformation: "Grundinformationen",
    scheduleLocation: "Zeitplan & Ort",
    ticketingCapacity: "Ticketing & Kapazität",
    visibilitySettings: "Sichtbarkeit & Einstellungen",
    eventTitle: "Veranstaltungstitel",
    enterEventTitle: "Veranstaltungstitel eingeben",
    eventDescription: "Beschreibung",
    enterEventDescription: "Geben Sie eine detaillierte Beschreibung der Veranstaltung ein",
    bannerImageLabel: "Bannerbild",
    clickToUpload: "Klicken zum Hochladen oder ziehen und ablegen",
    dragAndDrop: "ziehen und ablegen",
    imageFormat: "PNG, JPG bis 5MB",
    eventDate: "Veranstaltungsdatum",
    pickDate: "Datum auswählen",
    startTime: "Startzeit",
    endTime: "Endzeit",
    eventTypeLabel: "Veranstaltungstyp",
    inPerson: "Persönlich",
    virtual: "Virtuell",
    location: "Ort",
    enterVenueAddress: "Adresse des Veranstaltungsortes eingeben",
    eventLocationLegend: "Veranstaltungsort",
    eventVenue: "Name des Veranstaltungsortes",
    eventVenuePh: "z. B. Rathaus",
    eventAddress: "Straße und Hausnummer",
    eventAddressPh: "Straße und Nummer",
    eventCity: "Stadt",
    eventCityPh: "z. B. Accra",
    eventCountry: "Land",
    eventCountryPh: "z. B. Ghana",
    eventLocationRequired: "Dieses Feld ist erforderlich.",
    eventLocationTooLong: "Zu lang (höchstens 200 Zeichen).",
    coverNoImage: "Kein Titelbild",
    coverTypeError: "Verwende ein PNG-, JPG-, WebP- oder GIF-Bild.",
    coverSizeError: "Das Bild darf höchstens 5 MB groß sein.",
    virtualLinkLabel: "Virtueller Link",
    addVirtualLink: "Zoom/Google Meet Link hinzufügen",
    isPaidEvent: "Ist dies eine kostenpflichtige Veranstaltung?",
    enableTicketPrice: "Aktivieren, um einen Ticketpreis festzulegen",
    currency: "Währung",
    ticketPrice: "Ticketpreis",
    limitParticipants: "Teilnehmer begrenzen?",
    setMaxAttendees: "Maximale Anzahl von Teilnehmern festlegen",
    maxParticipants: "Max Teilnehmer",
    publishEventNow: "Veranstaltung jetzt veröffentlichen?",
    makeEventVisible: "Die Veranstaltung sofort für Mitglieder sichtbar machen",
    sendNotification: "Benachrichtigung an Mitglieder senden?",
    notifyAllMembers: "Alle Vereinsmitglieder über diese Veranstaltung benachrichtigen",
    allowCommentsLabel: "Kommentare erlauben",
    letMembersComment: "Mitglieder können diese Veranstaltung kommentieren",
    back: "Zurück",
    next: "Weiter",

    // Delete modal translations
    deleteEventTitle: "Veranstaltung löschen",
    deleteEventConfirm: "Sind Sie sicher, dass Sie löschen möchten",
    allRegistrationsLost: "Alle Anmeldungen gehen verloren.",
    eventRemovedFromFeeds: "Die Veranstaltung wird aus den Feeds der Mitglieder entfernt.",

    // Post modal translations
    editPost: "Beitrag bearbeiten",
    draftSavedAt: "Entwurf gespeichert um",
    content: "Inhalt",
    options: "Optionen",
    moderation: "Moderation",
    title: "Titel",
    titlePlaceholder: "Kurzer, beschreibender Titel (max 150 Zeichen)",
    body: "Text",
    bodyPlaceholder: "Schreiben Sie Ihren Beitrag hier... Verwenden Sie @ zum Erwähnen, # für Tags",
    tags: "Tags",
    addTag: "Tag hinzufügen",
    membersLimitVisibility: "Mitglieder beschränkt die Sichtbarkeit nur auf Vereinsmitglieder",
    allowComments: "Kommentare erlauben",
    letMembersCommentPost: "Mitglieder können diesen Beitrag kommentieren",
    uploadImagesVideo: "Bilder oder Video hochladen",
    maxMediaSize: "Max 8 Bilder (je 10MB) oder 1 Video (500MB). Keine Mischung.",
    uploadImages: "Bilder hochladen",
    uploadVideo: "Video hochladen",
    accessibilityRequirement: "Barrierefreiheitsanforderung",
    accessibilityNote: "Alle Bilder benötigen Alt-Text. Sie werden nach dem Upload aufgefordert, Beschreibungen hinzuzufügen.",
    pinToTopLabel: "Oben anheften",
    pinToTopNote: "Nur ein angehefteter Beitrag erlaubt. Anheften wird den vorherigen lösen.",
    allowReactions: "Reaktionen erlauben",
    letMembersReact: "Mitglieder können auf diesen Beitrag reagieren",
    notifyMembersLabel: "Mitglieder benachrichtigen",
    notifyMembersNote: "In-App- und E-Mail-Benachrichtigungen basierend auf Präferenzen senden",
    schedulePublish: "Veröffentlichung planen",
    setScheduleOptional: "Zeitplan festlegen (optional)",
    autoPublishNote: "Datum/Uhrzeit für automatische Veröffentlichung festlegen",
    requireReview: "Überprüfung vor Veröffentlichung erforderlich",
    requireReviewNote: "Beitrag bleibt ausstehend bis zur Genehmigung",
    contentWarning: "Inhaltswarnung",
    contentWarningNone: "Keine",
    contentWarningSensitive: "Enthält sensible Inhalte",
    contentWarningAge: "Ab 18 Jahren",
    contentWarningNote: "Beiträge mit Inhaltswarnungen zeigen eine Warnung vor dem Inhalt an",
    preview: "Vorschau",
    saveDraft: "Entwurf speichern",
    composerInsertHashtag: "Hashtag einfügen",
    composerHashtagSuggestions: "Hashtag-Vorschläge",
    composerMentionSuggestions: "Erwähnungsvorschläge",
    composerSearching: "Suche läuft…",
    composerPlaceholder: "Schreibe deinen Beitrag... Tippe @, um einen Nutzer, eine Community oder einen Verein zu erwähnen, oder # für einen Hashtag.",
    composerDraftRestored: "Entwurf wiederhergestellt",
    composerDraftRestoredDesc: "Wir haben deinen unveröffentlichten Text aus diesem Browser wiederhergestellt.",
    composerDiscardDraft: "Entwurf verwerfen",
    composerDraftSaved: "Entwurf gespeichert",
    composerDraftSavedDesc: "Nur in diesem Browser gespeichert. Beim Abmelden wird er gelöscht.",
    composerDraftDiscarded: "Entwurf verworfen",
    composerAttachmentsNotSaved: "Anhänge werden in Entwürfen nicht gespeichert.",
    composerOppHint: "Das sieht nach einer Gelegenheit aus. Ergänzen Sie Details, damit Mitglieder sie finden und sich bewerben können.",
    composerOppAddDetails: "Details hinzufügen",
    composerOppNotNow: "Jetzt nicht",
    composerOppToolbar: "Stelle oder Gelegenheit hinzufügen",
    composerOppAttached: "Gelegenheit angehängt",
    composerOppEdit: "Details bearbeiten",
    composerOppRemove: "Gelegenheit entfernen",
    composerOppBadge: "Gelegenheit",
    composerOppBadgeLink: "In Gelegenheiten ansehen",
    composerOppDlgTitle: "Details zur Gelegenheit",
    composerOppDlgDesc: "Mit diesen Angaben wird ein Eintrag erstellt, den Personen finden und auf den sie sich bewerben können. Bewerbungen prüfen Sie unter Gelegenheiten.",
    composerOppFTitle: "Titel",
    composerOppFDescription: "Beschreibung",
    composerOppFType: "Art",
    composerOppFAudience: "Wer es sehen kann",
    composerOppAudPublic: "Alle",
    composerOppAudMembers: "Nur Mitglieder",
    composerOppFApply: "So bewirbt man sich",
    composerOppApplyForm: "Über die Plattform bewerben",
    composerOppApplyLink: "Externer Link",
    composerOppApplyEmail: "Per E-Mail",
    composerOppFLink: "Bewerbungslink",
    composerOppFEmail: "E-Mail für Bewerbungen",
    composerOppFLocation: "Ort",
    composerOppFDelivery: "Arbeitsform",
    composerOppFCommitment: "Umfang",
    composerOppNotSet: "Nicht angegeben",
    composerOppFPayMin: "Vergütung ab",
    composerOppFPayMax: "Vergütung bis",
    composerOppFCurrency: "Währung",
    composerOppFDeadline: "Bewerbungsfrist",
    composerOppPayHint: "Beträge als normale Zahlen eingeben, z. B. 2500.50.",
    composerOppSave: "Details speichern",
    composerOppCancel: "Abbrechen",
    composerOppErrTitle: "Geben Sie einen Titel ein (max. 200 Zeichen).",
    composerOppErrDescription: "Geben Sie eine Beschreibung ein.",
    composerOppErrLink: "Geben Sie einen gültigen Link ein, der mit https:// beginnt.",
    composerOppErrEmail: "Geben Sie eine gültige E-Mail-Adresse ein.",
    composerOppErrPay: "Geben Sie die Vergütung als Zahl ein, z. B. 2500 oder 2500.50.",
    composerOppErrPayRange: "Die Mindestvergütung darf nicht höher sein als die Höchstvergütung.",
    composerOppErrDeadline: "Die Frist darf nicht in der Vergangenheit liegen.",
    composerOppErrOwnerMismatch: "Diese Gelegenheit gehört nicht zu dem Konto, mit dem Sie posten. Es wurde nichts veröffentlicht.",
    composerOppErrFailed: "Beitrag und Gelegenheit konnten nicht veröffentlicht werden. Es wurde nichts gepostet. Bitte versuchen Sie es erneut.",
    composerOppErrRateLimited: "Sie posten zu schnell. Bitte warten Sie einen Moment und versuchen Sie es erneut.",
    composerOppPostedTitle: "Beitrag und Gelegenheit veröffentlicht",
    composerOppPostedDesc: "Bewerbungen erscheinen unter Gelegenheiten.",
    composerOppType_EMPLOYMENT: "Anstellung",
    composerOppType_INTERNSHIP: "Praktikum",
    composerOppType_CONTRACT: "Auftrag",
    composerOppType_VOLUNTEER: "Ehrenamt",
    composerOppType_SCHOLARSHIP: "Stipendium",
    composerOppType_GRANT: "Förderung",
    composerOppType_FELLOWSHIP: "Fellowship",
    composerOppType_PROGRAM: "Programm",
    composerOppType_INVESTMENT: "Investition",
    composerOppType_INITIATIVE: "Initiative",
    composerOppDel_REMOTE: "Remote",
    composerOppDel_IN_PERSON: "Vor Ort",
    composerOppDel_HYBRID: "Hybrid",
    composerOppDel_ONLINE: "Online",
    composerOppCom_FULL_TIME: "Vollzeit",
    composerOppCom_PART_TIME: "Teilzeit",
    composerOppCom_CONTRACT: "Befristet",
    composerOppCom_ONE_TIME: "Einmalig",
    composerOppCom_FLEXIBLE: "Flexibel",
    composerOppCom_PROJECT_BASED: "Projektbasiert",
    composerOppCom_ONGOING: "Fortlaufend",
    titleRequired: "Titel erforderlich",
    titleRequiredDesc: "Bitte geben Sie einen Titel ein, bevor Sie veröffentlichen.",
    contentRequired: "Inhalt erforderlich",
    contentRequiredDesc: "Bitte fügen Sie Text oder Medien hinzu, bevor Sie veröffentlichen.",

    // Delete post modal
    deletePost: "Beitrag löschen",
    deletePostConfirm: "Sind Sie sicher, dass Sie löschen möchten",
    commentsReactionsRemoved: "Alle Kommentare und Reaktionen werden entfernt",
    auditRecordKept: "Ein Audit-Eintrag wird zur Compliance aufbewahrt",

    // Member modals
    inviteVia: "Einladen über",
    emailAddress: "E-Mail-Adresse",
    phoneNumber: "Telefonnummer",
    shareableLink: "Teilbarer Link",
    joinLink: "Beitrittslink",
    shareLinkNote: "Teilen Sie diesen Link mit jedem, den Sie einladen möchten.",
    sendInvite: "Einladung senden",
    sending: "Wird gesendet...",
    invitationSent: "Einladung erfolgreich gesendet",
    inviteSentTo: "Einladung gesendet an",
    selectRole: "Rolle auswählen",
    roleUpdated: "Rolle aktualisiert",
    roleChangedTo: "'s Rolle wurde geändert zu",
    updateRole: "Rolle aktualisieren",
    updating: "Wird aktualisiert...",
    promotingToAdmin: "Ein Mitglied zum Admin zu befördern gibt ihm die volle Kontrolle über den Verein.",
    demotingAdmin: "Das Herabstufen eines Admins kann Sie aussperren, wenn keine Admins mehr übrig sind.",
    removeConfirm: "Sind Sie sicher, dass Sie entfernen möchten",
    loseAccessImmediately: "aus dem Verein? Der Zugang geht sofort verloren.",
    removingAdminWarning: "Das Entfernen eines Admins erfordert eine Bestätigung. Stellen Sie sicher, dass mindestens ein Admin übrig bleibt.",
    activeSubscriptionWarning: "Dieses Mitglied hat ein aktives Abonnement. Es wird bei der Entfernung automatisch gekündigt.",
    memberRemoved: "Mitglied entfernt",
    memberRemovedDesc: "wurde aus dem Verein entfernt.",
    removing: "Wird entfernt...",

    // Orders page translations
    refundedStatus: "Erstattet",
    fulfilledStatus: "Erfüllt",
    cancelledStatus: "Storniert",

    // Tickets page translations
    ticketId: "Ticket-ID",
    user: "Benutzer",
    category: "Kategorie",
    subject: "Betreff",
    priority: "Priorität",
    assignedTo: "Zugewiesen an",
    created: "Erstellt",
    totalTickets: "Tickets gesamt",
    inProgress: "In Bearbeitung",
    resolved: "Gelöst",
    hideAnalytics: "Analyse ausblenden",
    showAnalytics: "Analyse",
    searchByIdUserSubject: "Suche nach ID, Benutzer oder Betreff",
    allPriority: "Alle Prioritäten",
    allCategories: "Alle Kategorien",
    low: "Niedrig",
    high: "Hoch",
    urgent: "Dringend",
    technical: "Technisch",
    billing: "Abrechnung",
    productInquiry: "Produktanfrage",
    general: "Allgemein",
    unassigned: "Nicht zugewiesen",
    assignTo: "Zuweisen",
    changeStatus: "Status ändern",
    addReply: "Kommentar hinzufügen",
    closeTicket: "Ticket schließen",
    noTicketsYet: "Tickets erscheinen hier, wenn Benutzer Probleme einreichen.",

    // Groups page translations
    privacy: "Datenschutz",
    privateGroup: "Privat",
    publicGroup: "Öffentlich",
    createdOn: "Erstellt am",
    editGroup: "Gruppe bearbeiten",
    deleteGroup: "Gruppe löschen",
    manageMembers: "Mitglieder verwalten",
    inviteLink: "Einladungslink",

    // Marketplace translations
    featured: "Hervorgehoben",
    unlimited: "Unbegrenzt",
    outOfStock: "Nicht vorrätig",
    inStock: "auf Lager",
    editListing: "Angebot bearbeiten",
    deleteListing: "Angebot löschen",
    unpublishListing: "Veröffentlichung aufheben",
    publishListing: "Veröffentlichen",
    addListing: "Produkt/Dienstleistung hinzufügen",
    basicInformationStep: "Grundlegende Informationen",
    pricingInventory: "Preis & Inventar",
    visibilityOptions: "Sichtbarkeit & Optionen",
    enterProductServiceName: "Produkt-/Dienstleistungsname eingeben",
    enterDetailedDescription: "Detaillierte Beschreibung eingeben",
    selectCategory: "Kategorie auswählen",
    typeAndPressEnter: "Eingeben und Enter drücken um Tags hinzuzufügen",
    mainImageRequired: "Hauptbild",
    clickUploadOrDrag: "Klicken zum Hochladen oder Drag & Drop",
    unlimitedInventory: "Unbegrenzter Bestand",
    noStockLimit: "Keine Bestandsbegrenzung für dieses Produkt",
    inventoryQuantity: "Bestandsmenge",
    quantityAvailable: "Verfügbare Menge",
    allowPreorders: "Vorbestellungen erlauben",
    acceptOrdersBeforeStock: "Bestellungen vor Verfügbarkeit akzeptieren",
    publishNow: "Jetzt veröffentlichen?",
    makeListingVisible: "Angebot sofort im Marktplatz sichtbar machen",
    allowReviews: "Bewertungen erlauben?",
    letCustomersReview: "Kunden Bewertungen für dieses Angebot abgeben lassen",
    featuredListing: "Hervorgehobenes Angebot?",
    highlightListing: "Dieses Angebot im Marktplatz hervorheben",
    saveDraftListing: "Entwurf speichern",
    saveAndPublish: "Speichern & Veröffentlichen",
    listingDetails: "Angebotsdetails",
    unlimitedStock: "Unbegrenzter Bestand",
    overview: "Übersicht",
    reviews: "Bewertungen",
    statistics: "Statistiken",
    views: "Aufrufe",
    noReviewsYet: "Noch keine Bewertungen",
    reviewsDisabled: "Bewertungen sind für dieses Angebot deaktiviert",

    // Order/Marketplace modals
    deleteListingTitle: "Angebot löschen",
    deleteListingConfirm: "Sind Sie sicher, dass Sie löschen möchten",
    ordersWillRemain: "Alle Bestellungen bleiben erhalten, aber das Angebot wird nicht mehr sichtbar sein.",

    // Ticket modals
    createSupportTicket: "Support-Ticket erstellen",
    userName: "Benutzername",
    enterUserName: "Benutzernamen eingeben",
    enterUserEmail: "E-Mail des Benutzers eingeben",
    briefSummary: "Kurze Zusammenfassung des Problems",
    detailedExplanation: "Detaillierte Erklärung des Problems",
    attachments: "Anhänge",
    addFiles: "Dateien hinzufügen",
    ticketCreated: "Ticket erstellt",
    ticketCreatedDesc: "Support-Ticket wurde erfolgreich erstellt.",
    validationError: "Validierungsfehler",
    fillRequiredFields: "Bitte füllen Sie alle Pflichtfelder aus.",
    ticketDetails: "Ticket-Details",
    lastUpdated: "Zuletzt aktualisiert",
    issueDescription: "Problembeschreibung",
    assign: "Zuweisen",
    notifyUser: "Benutzer benachrichtigen",
    noCommentsYet: "Noch keine Kommentare",
    writeComment: "Kommentar schreiben...",
    internalNote: "Intern",
    internalNoteNotVisible: "Interne Notiz (nicht für Benutzer sichtbar)",
    commentAdded: "Kommentar hinzugefügt",
    internalNoteAdded: "Interne Notiz hinzugefügt.",
    commentSentToUser: "Kommentar an Benutzer gesendet.",
    userNotifiedDesc: "Eine Benachrichtigung wurde an den Benutzer gesendet.",
    assignTicket: "Ticket zuweisen",
    selectAdmin: "Admin auswählen",
    noteOptional: "Notiz (Optional)",
    noteToAdmin: "Optionale Notiz an zugewiesenen Admin",
    ticketAssigned: "Ticket zugewiesen",
    ticketAssignedTo: "Ticket wurde zugewiesen an",
    updateStatusTitle: "Status aktualisieren",
    selectStatus: "Status auswählen",
    statusUpdated: "Status aktualisiert",
    statusUpdatedTo: "Ticket-Status wurde aktualisiert auf",
    closeTicketTitle: "Ticket schließen",
    closeTicketConfirm: "Sind Sie sicher, dass Sie dieses Ticket schließen möchten? Der Benutzer wird benachrichtigt.",
    ticketClosed: "Ticket geschlossen",
    ticketClosedDesc: "Das Ticket wurde geschlossen und der Benutzer wurde benachrichtigt.",

    // Card labels
    applicantsLabel: "Bewerber",
    noOpportunitiesYetDesc: "Erstellen Sie Ihre erste Möglichkeit, um Bewerbungen zu erhalten",

    // PostsCardView
    noPostsYetDesc: "Noch keine Beiträge",
    createFirstPostToEngage: "Erstellen Sie Ihren ersten Beitrag, um Mitglieder zu engagieren",

    // RegistrationsDrawer
    registrations: "Anmeldungen",
    forEvent: "Für",
    searchAttendees: "Teilnehmer suchen...",
    allPayments: "Alle Zahlungen",
    allCheckInStatus: "Alle Status",
    checkedIn: "Eingecheckt",
    notCheckedIn: "Nicht eingecheckt",
    refundedPayment: "Erstattet",
    attendee: "Teilnehmer",
    contact: "Kontakt",
    registeredAt: "Angemeldet",
    markAsCheckedIn: "Als eingecheckt markieren",
    resendTicket: "Ticket erneut senden",
    removeAttendee: "Teilnehmer entfernen",
    noRegistrationsYet: "Noch keine Anmeldungen",
    shareEventToAttract: "Teilen Sie diese Veranstaltung, um Teilnehmer anzuziehen.",

    // ApplicantsDrawer
    forOpportunity: "Für",
    searchByNameEmailPhone: "Nach Name, E-Mail, Telefon suchen",
    bulkActions: "Massenaktionen",
    shortlistSelected: "Ausgewählte vormerken",
    messageSelected: "Ausgewählte kontaktieren",
    rejectSelected: "Ausgewählte ablehnen",
    noApplicantsYet: "Noch keine Bewerber",
    applicantsWillAppear: "Bewerber erscheinen hier, nachdem Ihre Möglichkeit veröffentlicht wurde",
    appliedAt: "Beworben am",
    score: "Punktzahl",
    viewApplication: "Bewerbung ansehen",
    shortlist: "Vormerken",
    message: "Nachricht",
    reject: "Ablehnen",
    markHired: "Als eingestellt markieren",
    hired: "Eingestellt",
    withdrawn: "Zurückgezogen",

    // Analytics page
    totalUsersLabel: "Gesamtnutzer",
    activePostsLabel: "Aktive Beiträge",
    eventsCreated: "Erstellte Veranstaltungen",
    productsServices: "Produkte/Dienste",
    ordersCompleted: "Abgeschlossene Bestellungen",
    activeGroupsLabel: "Aktive Gruppen",
    supportTicketsLabel: "Support-Tickets",
    userGrowthOverTime: "Nutzerwachstum",
    opportunitiesByStatus: "Möglichkeiten nach Status",
    postsByCategory: "Beiträge nach Kategorie",
    eventsParticipation: "Veranstaltungsteilnahme",
    overviewTab: "Übersicht",
    usersTab: "Benutzer",
    contentTab: "Inhalt",
    commerceTab: "Handel",
    refreshButton: "Aktualisieren",
    exportReportButton: "Bericht exportieren",

    // Audit Logs page
    totalLogsLabel: "Gesamte Protokolle",
    todaysActivity: "Heutige Aktivität",
    uniqueUsers: "Eindeutige Benutzer",
    criticalActions: "Kritische Aktionen",
    analyticsButton: "Analytik",
    hideAnalyticsButton: "Analytik ausblenden",
    refreshLogsButton: "Aktualisieren",
    exportLogsButton: "Protokolle exportieren",
    searchLogsPlaceholder: "Nach Benutzer, Aktion oder Objekt suchen",
    userTypeFilter: "Benutzertyp",
    allUsersLabel: "Alle Benutzer",
    individualUser: "Einzelperson",
    allActionsLabel: "Alle Aktionen",
    allModulesLabel: "Alle Module",
    dateRangeLabel: "Zeitraum",
    logsSelected: "Protokoll(e) ausgewählt",
    exportSelectedButton: "Auswahl exportieren",
    timestampColumn: "Zeitstempel",
    userColumn: "Benutzer",
    actionColumn: "Aktion",
    moduleColumn: "Modul",
    objectAffectedColumn: "Betroffenes Objekt",
    ipAddressColumn: "IP-Adresse",
    noLogsFound: "Keine Protokolle gefunden",
    noLogsFoundDesc: "Keine Protokolleinträge entsprechen Ihren Filtern.",
    
    // Additional page labels
    totalPosts: "Gesamtzahl Beiträge",
    totalOpportunities: "Gesamtzahl Möglichkeiten",
    showingXOfYPosts: "Zeige {filtered} von {total} Beiträgen",
    showingXOfYOpportunities: "Zeige {filtered} von {total} Möglichkeiten",
    loadMore: "Mehr laden",
    loadingMore: "Wird geladen…",
    showingXOfYMembers: "Zeige {loaded} von {total} Mitgliedern",
    showingXOfYRequests: "Zeige {loaded} von {total} Anfragen",
    revenueAllTime: "Umsatz (Gesamt)",
    listings: "Angebote",
    
    // Search placeholders
    searchPosts: "Beiträge suchen...",
    searchOpportunities: "Möglichkeiten suchen...",
    searchEvents: "Veranstaltungen suchen...",
    searchListings: "Angebote suchen...",
    
    // Filter labels and options
    statusPlaceholder: "Status",
    mediaPlaceholder: "Medien",
    visibilityPlaceholder: "Sichtbarkeit",
    typePlaceholder: "Typ",
    sortPlaceholder: "Sortieren",
    unpublished: "Unveröffentlicht",
    ongoing: "Laufend",
    completed: "Abgeschlossen",
    cancelled: "Abgesagt",
    newestFirst: "Neueste zuerst",
    oldestFirst: "Älteste zuerst",
    dateSoonest: "Datum (Bald)",
    dateLatest: "Datum (Später)",
    priceLowToHigh: "Preis: Aufsteigend",
    priceHighToLow: "Preis: Absteigend",

    // Vendor / Escrow translations
    vendor: "Verkäufer",
    escrow: "Treuhand",
    escrowSettings: "Treuhand-Einstellungen",
    escrowProtection: "Treuhand-Schutz",
    escrowMilestones: "Treuhand & Meilensteine",
    milestones: "Meilensteine",
    milestone: "Meilenstein",
    milestoneName: "Meilensteinname",
    milestoneDescription: "Beschreibung (optional)",
    milestonePercentage: "Prozentsatz",
    addMilestone: "Meilenstein hinzufügen",
    deleteMilestone: "Meilenstein löschen",
    editMilestone: "Meilenstein bearbeiten",
    totalAllocation: "Gesamtzuweisung",
    buyerProtected: "Käufer geschützt",
    fundsHeldUntilDelivery: "Gelder bis zur Lieferung einbehalten",
    disputeWindow: "Streitfenster",
    timeToRaiseIssues: "Zeit für Problemmeldungen",
    escrowFee: "Treuhandgebühr",
    perTransaction: "Pro Transaktion",
    defaultMilestoneTemplate: "Standard-Meilensteinvorlage",
    setUpStandardMilestones: "Richten Sie Ihre Standard-Zahlungsmeilensteine für neue Bestellungen ein",
    escrowConfiguration: "Treuhand-Konfiguration",
    fineTuneEscrowSettings: "Verfeinern Sie Ihre Treuhand- und Freigabeeinstellungen",
    preferredCurrency: "Bevorzugte Währung",
    currencyForEscrow: "Währung für Ihre Treuhandtransaktionen",
    minimumOrderAmount: "Mindestbestellbetrag",
    ordersBelowSkipEscrow: "Bestellungen unter diesem Betrag überspringen Treuhand",
    autoReleaseAfterDays: "Auto-Freigabe nach (Tagen)",
    autoReleaseNote: "Tage bis zur automatischen Freigabe wenn der Käufer nicht bestätigt. 0 für nur manuell.",
    manualReleaseOnly: "Nur manuelle Freigabe - Käufer muss jeden Meilenstein bestätigen",
    disputeWindowDays: "Streitfenster (Tage)",
    daysToDispute: "Tage für Streitfall nach Lieferung",
    requireBuyerConfirmation: "Käuferbestätigung erforderlich",
    buyerMustConfirm: "Käufer muss jeden Meilenstein vor Freigabe explizit bestätigen",
    escrowFeeInfo: "Treuhandgebühr-Information",
    escrowFeeDescription: "Eine Gebühr wird auf jede Transaktion erhoben für Zahlungsabwicklung und Streitbeilegung.",
    inEscrow: "In Treuhand",
    escrowStatus: "Treuhand-Status",
    releaseMilestone: "Meilenstein freigeben",
    currencyRates: "Währung & Wechselkurse",
    exchangeRates: "Wechselkurse",
    refreshRates: "Kurse aktualisieren",
    ratesUpdated: "Wechselkurse wurden aktualisiert.",
    currencyConverter: "Währungsrechner",
    convertAmounts: "Beträge zwischen Währungen mit aktuellen Kursen umrechnen",
    convertedAmount: "Umgerechneter Betrag",
    platformDefaultCurrency: "Plattform-Standardwährung",
    allNewOrdersUseCurrency: "Alle neuen Bestellungen verwenden diese Währung standardmäßig",
    manualRateOverride: "Manuelle Kursüberschreibung",
    manualRateNote: "Manuell bearbeitete Kurse werden beim Aktualisieren nicht geändert.",
    secureTransactions: "Sichern Sie Ihre Transaktionen mit Meilenstein-Zahlungen",
    milestoneBasedPayments: "Meilenstein-basierte Zahlungen",
    // Services panel
    servicesTitle: "Dienste",
    servicesDescription:
      "Wählen Sie, welche für Mitglieder sichtbaren Module für Ihre Vereinigung aktiviert sind. Alle Dienste sind standardmäßig aktiviert — deaktivieren Sie die, die Sie nicht möchten.",
    servicesSelectAll: "Alle auswählen",
    servicesClearAll: "Alle abwählen",
    servicesSave: "Dienste speichern",
    servicesSaving: "Wird gespeichert...",
    servicesSaved: "Dienste aktualisiert",
    servicesSavedDesc: "Ihre aktivierten Dienste wurden erfolgreich gespeichert.",
    servicesSaveFailed: "Dienste konnten nicht gespeichert werden.",

    // Roles & Admins
    rolesAdminsNav: "Rollen & Admins",
    rolesAdminsTitle: "Rollen & Admins",
    rolesAdminsSubtitle: "Verwalten Sie Rollen und Admin-Konten für Ihren Verband",
    rolesAdminsNoAccessTitle: "Zugriff eingeschränkt",
    rolesAdminsNoAccessDesc:
      "Sie haben keine Berechtigung, Rollen und Admins für diesen Verband zu verwalten.",
    rolesTabRoles: "Rollen",
    rolesTabAdmins: "Admins",
    rolesDescription:
      "Definieren Sie benutzerdefinierte Rollen und die Berechtigungen, die sie innerhalb Ihres Verbands gewähren.",
    rolesCreate: "Rolle erstellen",
    rolesEmpty: "Noch keine Rollen. Erstellen Sie Ihre erste Rolle, um zu beginnen.",
    rolesSystem: "System",
    rolesNoPermissions: "Keine Berechtigungen",
    rolesErrorLoad: "Rollen konnten nicht geladen werden.",
    rolesErrorCreate: "Rolle konnte nicht erstellt werden.",
    rolesFormTitle: "Rolle erstellen",
    rolesFormSubtitle: "Benennen Sie die Rolle und wählen Sie die Berechtigungen, die sie gewährt.",
    rolesFormName: "Rollenname",
    rolesFormNamePlaceholder: "z. B. Inhaltsmoderator",
    rolesFormDescriptionLabel: "Beschreibung (optional)",
    rolesFormDescriptionPlaceholder: "Wofür ist diese Rolle gedacht?",
    rolesFormPermissions: "Berechtigungen",
    rolesFormNameRequired: "Bitte geben Sie einen Rollennamen ein.",
    rolesFormPermissionsRequired: "Wählen Sie mindestens eine Berechtigung aus.",
    rolesFormSubmit: "Rolle erstellen",
    rolesFormCreated: "Rolle erstellt",
    adminsDescription:
      "Verwalten Sie Admin-Konten und deren Rollenzuweisungen innerhalb Ihres Verbands.",
    adminsCreate: "Admin hinzufügen",
    adminsLookup: "Suchen",
    adminsLookupPlaceholder: "Admin nach ID suchen",
    adminsEmpty:
      "Noch keine Admins vorhanden. Fügen Sie einen Admin hinzu oder suchen Sie nach ID.",
    adminsColAdmin: "Admin",
    adminsColType: "Typ",
    adminsColRoles: "Rollen",
    adminsColStatus: "Status",
    adminsNoRoles: "Keine Rollen",
    adminsRevoke: "Rolle entziehen",
    adminsAssignRole: "Rolle zuweisen",
    adminsActivate: "Aktivieren",
    adminsDeactivate: "Deaktivieren",
    adminsRoleAssigned: "Rolle zugewiesen",
    adminsRoleRevoked: "Rolle entzogen",
    adminsStatusUpdated: "Status aktualisiert",
    adminsErrorLoad: "Admins konnten nicht geladen werden.",
    adminsErrorLookup: "Admin nicht gefunden.",
    adminsErrorRevoke: "Rolle konnte nicht entzogen werden.",
    adminsErrorStatus: "Status konnte nicht aktualisiert werden.",
    adminsErrorCreate: "Admin konnte nicht erstellt werden.",
    adminsErrorAssign: "Rolle konnte nicht zugewiesen werden.",
    adminsFormTitle: "Admin hinzufügen",
    adminsFormSubtitle: "Erstellen Sie ein Admin-Konto, das Ihrem Verband zugeordnet ist.",
    adminsFormEmail: "E-Mail",
    adminsFormPassword: "Passwort",
    adminsFormPasswordHint: "Mindestens 8 Zeichen.",
    adminsFormType: "Admin-Typ",
    adminsFormSubmit: "Admin erstellen",
    adminsFormCreated: "Admin erstellt",
    adminsFormEmailRequired: "Bitte geben Sie eine E-Mail-Adresse ein.",
    adminsFormPasswordRequired: "Das Passwort muss mindestens 8 Zeichen lang sein.",
    adminsFormTypeRequired: "Bitte wählen Sie einen Admin-Typ.",
    adminsAssignFormTitle: "Rolle zuweisen",
    adminsAssignFormSubtitle: "Rolle zuweisen an",
    adminsAssignFormRole: "Rolle",
    adminsAssignFormSubmit: "Rolle zuweisen",
    unknownUser: "Unbekannter Nutzer",
    errorTryAgain: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    profileLoadFailed: "Ihr Profil konnte nicht geladen werden.",
    profileUpdateFailed: "Ihr Profil konnte nicht gespeichert werden.",
    uploadStartFailed: "Der Upload konnte nicht gestartet werden.",
    passwordUpdateFailed: "Ihr Passwort konnte nicht aktualisiert werden.",
    avatarUploadFailed: "Das Foto konnte nicht hochgeladen werden.",
    avatarTypeInvalid: "Verwenden Sie ein JPG-, PNG- oder WebP-Foto.",
    avatarTooLarge: "Das Foto ist zu groß. Das Limit beträgt 5 MB.",
    twoFactorPromptTitle: "Schützen Sie Ihr Administratorkonto",
    twoFactorPromptBody: "Die Bestätigung in zwei Schritten fügt der Anmeldung eine zweite Prüfung hinzu, sodass ein gestohlenes Passwort allein diese Konsole nicht öffnet. Die Einrichtung dauert etwa eine Minute.",
    twoFactorPromptTurnOn: "Bestätigung in zwei Schritten aktivieren",
    twoFactorPromptLater: "Später erinnern",
    adminsColTwoStep: "Zwei Schritte",
    adminsTwoStepOn: "Zwei Schritte aktiv",
    adminsTwoStepOff: "Zwei Schritte aus",
    adminsResetTwoStep: "Bestätigung in zwei Schritten zurücksetzen",
    adminsResetTwoStepTitle: "Bestätigung in zwei Schritten zurücksetzen?",
    adminsResetTwoStepBody: "Dadurch wird die Bestätigung in zwei Schritten für diesen Administrator ausgeschaltet. Er meldet sich nur noch mit dem Passwort an und sollte sie in seinem Profil neu einrichten.",
    adminsResetTwoStepReason: "Grund (optional)",
    adminsResetTwoStepConfirm: "Zurücksetzen",
    adminsResetTwoStepDone: "Die Bestätigung in zwei Schritten wurde zurückgesetzt.",
    adminsResetTwoStepNotFound: "Dieser Administrator wurde nicht gefunden.",
    adminsResetTwoStepNotAllowed: "Sie dürfen die Bestätigung in zwei Schritten dieses Administrators nicht zurücksetzen.",
    adminsResetTwoStepSelf: "Sie können Ihre eigene Bestätigung hier nicht zurücksetzen. Nutzen Sie Ihr Profil.",
    adminsResetTwoStepRateLimited: "Zu viele Versuche. Versuchen Sie es in einigen Minuten erneut.",
    adminsResetTwoStepFailed: "Die Bestätigung in zwei Schritten konnte nicht zurückgesetzt werden.",
    twoFactorEnableFailed: "Die Einrichtung der Zwei-Faktor-Authentifizierung konnte nicht gestartet werden.",
    twoFactorVerifyFailed: "Der Code konnte nicht überprüft werden.",
    twoFactorDisableFailed: "Die Zwei-Faktor-Authentifizierung konnte nicht deaktiviert werden.",
    analyticsLoadFailed: "Die Analysen konnten nicht geladen werden.",
    ordersUnavailableTitle: "Bestellungen sind für Vereine noch nicht verfügbar",
    ordersUnavailableDesc: "Bestellungen für die Angebote Ihres Vereins können hier noch nicht angezeigt werden.",
    yourAssociation: "Ihr Verein",
    adminNotifTitle: "Benachrichtigungen",
    adminNotifEmpty: "Im Moment braucht nichts Ihre Aufmerksamkeit.",
    adminNotifMarkAllRead: "Alle als gelesen markieren",
    adminNotifLoadError: "Benachrichtigungen konnten nicht geladen werden. Bitte erneut versuchen.",
    adminNotifUnread: "ungelesen",
    adminNotifRefresh: "Aktualisieren",
    unknownOrganisation: "Unbekannte Organisation",
    opportunityAmountInvalid: "Geben Sie einen gültigen Betrag mit höchstens 2 Nachkommastellen ein (z. B. 1500.50). Er darf weder negativ noch zu groß sein.",
    analyticsUnavailableTitle: "Analysen sind noch nicht verfügbar",
    analyticsUnavailableDesc: "Für diese Diagramme gibt es noch keine Datenquelle, daher wird nichts angezeigt.",
    evRegTitle: "Anmeldung",
    evRegWhere: "Wo melden sich die Leute an?",
    evRegInApp: "Auf DiaspoPlug",
    evRegExternal: "Auf einer anderen Website",
    evRegUrlLabel: "Anmelde-Website",
    evRegUrlPlaceholder: "https://example.com/register",
    evRegUrlHelp: "Die Leute sehen einen kurzen Hinweis, dass sie DiaspoPlug verlassen, dann öffnet sich die Seite in einem neuen Tab.",
    evRegUrlInvalid: "Gib eine gültige Webadresse ein, die mit http:// oder https:// beginnt.",
    evRegAlreadyOne: "{{count}} Person hat sich hier bereits angemeldet und behält ihre Anmeldung.",
    evRegAlreadyOther: "{{count}} Personen haben sich hier bereits angemeldet und behalten ihre Anmeldung.",
    evRegFormTitle: "Anmeldeformular",
    evRegFormHelp: "Die Fragen, die die Leute bei der Anmeldung beantworten.",
    evRegDefaultBadge: "Standard",
    evRegRequired: "Pflichtfeld",
    evRegRemove: "{{name}} entfernen",
    evRegMoveUp: "{{name}} nach oben",
    evRegMoveDown: "{{name}} nach unten",
    evRegRestore: "Standardfelder wiederherstellen",
    evRegAddDefaults: "Standardfelder hinzufügen",
    evRegAddQuestion: "Frage hinzufügen",
    evRegQuestion: "Frage",
    evRegQuestionPlaceholder: "z. B. Ernährungswünsche",
    evRegAnswerType: "Antworttyp",
    evRegOptions: "Optionen",
    evRegOptionN: "Option {{index}}",
    evRegAddOption: "Option hinzufügen",
    evRegRemoveOption: "Option {{index}} entfernen",
    evRegExistingNote: "Wer sich bereits angemeldet hat, wird nicht zu neuen Fragen befragt.",
    evRegEmptyForm: "Noch keine Fragen.",
    evRegTypeText: "Kurzer Text",
    evRegTypeTextarea: "Langer Text",
    evRegTypeEmail: "E-Mail",
    evRegTypePhone: "Telefon",
    evRegTypeNumber: "Zahl",
    evRegTypeDate: "Datum",
    evRegTypeSelect: "Einfachauswahl",
    evRegTypeMultiselect: "Mehrfachauswahl",
    evRegTypeCheckbox: "Kontrollkästchen",
    evRegDefaultFullName: "Vollständiger Name",
    evRegDefaultEmail: "E-Mail-Adresse",
    evRegDefaultPhone: "Telefonnummer",
    evRegDefaultJobTitle: "Berufsbezeichnung",
    evRegErrLabelRequired: "Gib die Frage ein.",
    evRegErrLabelTooLong: "Die Frage darf höchstens 150 Zeichen haben.",
    evRegErrOptionsRequired: "Füge mindestens eine Option hinzu.",
    evRegErrOptionsTooMany: "Höchstens 30 Optionen.",
    evRegErrOptionTooLong: "Jede Option darf höchstens 80 Zeichen haben.",
    evRegErrOptionsDuplicate: "Die Optionen müssen sich unterscheiden.",
    evRegErrTooMany: "Ein Formular kann höchstens 25 Fragen enthalten.",
    evRegErrForm: "Bitte korrigiere zuerst die Fragen des Anmeldeformulars.",
    evRegSaveFormFailed: "Die Veranstaltung wurde gespeichert, aber das Anmeldeformular konnte nicht gespeichert werden: {{message}} Öffne „Bearbeiten“, um es erneut zu versuchen.",
    evRegViewAnswers: "Antworten ansehen",
    evRegAnswersTitle: "Antworten zur Anmeldung",
    evRegAnswersFor: "Antworten von {{name}}",
    evRegNoAnswers: "Für diese Anmeldung wurden keine Antworten gespeichert.",
    evRegYes: "Ja",
    evRegNo: "Nein",
    evRegCsvQuantity: "Anzahl",
    evRegExportCsv: "CSV exportieren",
    evRegClose: "Schließen",
    evRegNothingToExport: "Es gibt noch keine Anmeldungen zum Exportieren.",
    evRegExportFailed: "Die Anmeldungen konnten nicht exportiert werden. Bitte versuche es erneut.",
    evRegColName: "Name",
    evRegColEmail: "E-Mail",
    evRegColRegistered: "Angemeldet am",
    evRegColTicket: "Ticket",
    evRegColRegistration: "Anmeldung",
    evRegColPayment: "Zahlung",
    evRegColCheckIn: "Check-in",
    evRegLoadFailed: "Die Anmeldeeinstellungen konnten nicht geladen werden und lassen sich derzeit nicht ändern. Schließe das Fenster und öffne die Veranstaltung erneut.",

    // Sidebar groups (merged menu) + Profile join policy
    navMenu: "Hauptmenü",
    openMenu: "Menü öffnen",
    navContent: "Inhalte",
    navPeople: "Personen",
    navSupport: "Support",
    inviteOnlyOption: "Nur auf Einladung",
    paidSetOnPaymentTab: "Kostenpflichtig (im Tab „Zahlung“ festgelegt)",
    // Set-password page (email + one-time code)
    setPasswordTitle: "Passwort festlegen",
    setPasswordDescRequest: "Geben Sie Ihre E-Mail-Adresse ein. Wir senden Ihnen einen Einmalcode zum Festlegen Ihres Passworts.",
    setPasswordDescReset: "Geben Sie den Code ein, den wir an {{email}} gesendet haben, und wählen Sie Ihr Passwort.",
    setPasswordEmail: "E-Mail-Adresse",
    setPasswordSendCode: "Code senden",
    setPasswordSending: "Wird gesendet…",
    setPasswordHaveCode: "Ich habe bereits einen Code",
    setPasswordCodeSent: "Falls ein Admin-Konto diese E-Mail-Adresse verwendet, haben wir einen Code gesendet.",
    setPasswordCode: "Einmalcode",
    setPasswordNewPassword: "Neues Passwort",
    setPasswordConfirmPassword: "Neues Passwort bestätigen",
    setPasswordRules: "Mindestens 12 Zeichen mit Großbuchstabe, Kleinbuchstabe, Zahl und Sonderzeichen.",
    setPasswordShow: "Passwort anzeigen",
    setPasswordHide: "Passwort verbergen",
    setPasswordSubmit: "Passwort festlegen",
    setPasswordSubmitting: "Wird gespeichert…",
    setPasswordResend: "Neuen Code senden",
    setPasswordDifferentEmail: "Andere E-Mail-Adresse verwenden",
    setPasswordBackToLogin: "Zurück zur Anmeldung",
    setPasswordErrEmail: "Geben Sie eine gültige E-Mail-Adresse ein.",
    setPasswordErrCode: "Geben Sie den Code aus Ihrer E-Mail ein.",
    setPasswordErrTooShort: "Das Passwort muss mindestens 12 Zeichen lang sein.",
    setPasswordErrTooLong: "Das Passwort darf höchstens 128 Zeichen lang sein.",
    setPasswordErrUpper: "Fügen Sie mindestens einen Großbuchstaben hinzu.",
    setPasswordErrLower: "Fügen Sie mindestens einen Kleinbuchstaben hinzu.",
    setPasswordErrNumber: "Fügen Sie mindestens eine Zahl hinzu.",
    setPasswordErrSpecial: "Fügen Sie mindestens ein Sonderzeichen hinzu, zum Beispiel ! oder #.",
    setPasswordErrMismatch: "Die beiden Passwörter stimmen nicht überein.",
    setPasswordErrInvalidCode: "Dieser Code ist ungültig, abgelaufen oder wurde bereits verwendet. Senden Sie einen neuen Code und versuchen Sie es erneut.",
    setPasswordErrWeak: "Dieses Passwort ist zu gebräuchlich oder war in einem Datenleck enthalten. Wählen Sie ein anderes.",
    setPasswordErrGeneric: "Ihr Passwort konnte nicht festgelegt werden. Bitte versuchen Sie es erneut.",
    setPasswordErrSend: "Der Code konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
    setPasswordSuccessTitle: "Passwort festgelegt",
    setPasswordSuccessBody: "Ihr Passwort wurde festgelegt. Melden Sie sich mit Ihrem neuen Passwort an.",
    adminSecCodeLabel: "6-stelliger Code",
    adminSecRetry: "Erneut versuchen",
    adminSecCurrentPassword: "Aktuelles Passwort",
    adminSecLoginTitle: "Bestätigung in zwei Schritten",
    adminSecLoginSubtitle: "Noch ein Schritt, um die Anmeldung abzuschließen.",
    adminSecLoginEmailPrompt: "Wir haben einen Code an {{email}} gesendet",
    adminSecLoginTotpPrompt: "Geben Sie den 6-stelligen Code aus Ihrer Authenticator-App ein",
    adminSecLoginVerify: "Bestätigen und anmelden",
    adminSecLoginVerifying: "Wird geprüft…",
    adminSecLoginBack: "Zurück zum Passwort",
    adminSecLoginResend: "Neuen Code senden",
    adminSecLoginResendIn: "Neuen Code senden in {{seconds}} s",
    adminSecLoginResent: "Ein neuer Code ist unterwegs.",
    adminSecErrorsGeneric: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    adminSecErrorsCodeFormat: "Geben Sie den 6-stelligen Code ein.",
    adminSecErrorsPasswordRequired: "Geben Sie Ihr aktuelles Passwort ein.",
    adminSecErrorsProfileFailed: "Ihre Angaben konnten nicht gespeichert werden. Bitte versuchen Sie es erneut.",
    adminSecErrorsPasswordFailed: "Ihr Passwort konnte nicht geändert werden. Bitte versuchen Sie es erneut.",
    adminSecErrorsADMIN_2FA_CODE_INVALID: "Dieser Code ist nicht korrekt. Prüfen Sie ihn und versuchen Sie es erneut.",
    adminSecErrorsADMIN_2FA_CODE_EXPIRED: "Diese Anmeldung ist abgelaufen. Geben Sie Ihr Passwort erneut ein.",
    adminSecErrorsADMIN_2FA_TOO_MANY_ATTEMPTS: "Zu viele falsche Codes. Warten Sie einige Minuten und melden Sie sich erneut an.",
    adminSecErrorsADMIN_2FA_RESEND_COOLDOWN: "Bitte warten Sie einen Moment, bevor Sie einen weiteren Code anfordern.",
    adminSecErrorsADMIN_2FA_ALREADY_ENABLED: "Die Bestätigung in zwei Schritten ist bereits aktiv. Schalten Sie sie zuerst aus, um die Methode zu ändern.",
    adminSecErrorsADMIN_2FA_NOT_ENABLED: "Die Bestätigung in zwei Schritten ist nicht aktiviert.",
    adminSecErrorsADMIN_2FA_SETUP_NOT_STARTED: "Die Einrichtung wurde nicht gestartet oder ist abgelaufen. Beginnen Sie erneut.",
    adminSecErrorsADMIN_2FA_UNAVAILABLE: "Die Bestätigung in zwei Schritten ist derzeit nicht verfügbar. Bitte versuchen Sie es in Kürze erneut.",
    adminSecErrorsADMIN_PASSWORD_INCORRECT: "Das aktuelle Passwort ist nicht korrekt.",
    adminSecErrorsADMIN_PASSWORD_WEAK: "Dieses Passwort ist zu schwach oder zu verbreitet. Wählen Sie ein anderes.",
    adminSecErrorsADMIN_PROFILE_INVALID: "Prüfen Sie Namen und Telefonnummer. Verwenden Sie eine internationale Nummer wie +233201234567.",
    adminSecErrorsADMIN_RESET_CODE_INVALID: "Dieser Code ist ungültig, abgelaufen oder wurde bereits verwendet. Senden Sie einen neuen Code und versuchen Sie es erneut.",
    adminSecErrorsADMIN_ACCOUNT_LOCKED: "Dieses Konto ist nach zu vielen Versuchen vorübergehend gesperrt. Versuchen Sie es später erneut.",
    adminSecErrorsRATE_LIMITED: "Zu viele Versuche. Bitte warten Sie eine Minute und versuchen Sie es erneut.",
    adminSecPasswordChangedTitle: "Passwort geändert",
    adminSecPasswordChangedBody: "Bitte melden Sie sich mit Ihrem neuen Passwort erneut an.",
    adminSecProfileNameTooLong: "Namen dürfen höchstens 60 Zeichen lang sein.",
    adminSecProfilePhoneFormat: "Geben Sie die Telefonnummer im internationalen Format ein, zum Beispiel +233201234567.",
    adminSecProfileSavedNote: "Name und Telefonnummer werden in Ihrem Admin-Konto gespeichert. Die übrigen Angaben auf dieser Seite bleiben nur in diesem Browser.",
    adminSecTwoFactorTitle: "Zwei-Faktor-Authentifizierung",
    adminSecTwoFactorDescription: "Verlangt beim Anmelden einen zweiten Code, damit ein gestohlenes Passwort allein nicht ausreicht.",
    adminSecTwoFactorStatusLabel: "Aktuelle Methode",
    adminSecTwoFactorMethodOff: "Aus",
    adminSecTwoFactorMethodApp: "Authenticator-App",
    adminSecTwoFactorMethodEmail: "E-Mail-Codes",
    adminSecTwoFactorLoading: "Wird geprüft…",
    adminSecTwoFactorTurnOff: "Ausschalten",
    adminSecTwoFactorUseApp: "Authenticator-App verwenden",
    adminSecTwoFactorSwitchToApp: "Zur Authenticator-App wechseln",
    adminSecTwoFactorAppExplain: "Eine kostenlose App auf Ihrem Telefon (Google Authenticator, Authy, Microsoft Authenticator) zeigt alle 30 Sekunden einen neuen Code. Funktioniert ohne Netz.",
    adminSecTwoFactorUseEmail: "E-Mail-Codes verwenden",
    adminSecTwoFactorEmailExplain: "Bei jeder Anmeldung senden wir einen 6-stelligen Code an Ihre Admin-Adresse. Einfach, aber Sie brauchen Ihr Postfach.",
    adminSecTwoFactorAppTitle: "Authenticator-App einrichten",
    adminSecTwoFactorAppSteps: "Scannen Sie den QR-Code mit Ihrer App und geben Sie dann den angezeigten 6-stelligen Code ein.",
    adminSecTwoFactorPreparing: "Ihr Code wird vorbereitet…",
    adminSecTwoFactorQrAlt: "QR-Code zum Scannen mit Ihrer Authenticator-App",
    adminSecTwoFactorSecretHelp: "Scannen nicht möglich? Geben Sie stattdessen diesen Schlüssel in Ihre App ein.",
    adminSecTwoFactorSecretLabel: "Einrichtungsschlüssel",
    adminSecTwoFactorCopy: "Kopieren",
    adminSecTwoFactorCopied: "Kopiert",
    adminSecTwoFactorCopyFailed: "Kopieren nicht möglich. Markieren Sie den Schlüssel und kopieren Sie ihn manuell.",
    adminSecTwoFactorConfirmEnable: "Bestätigen und aktivieren",
    adminSecTwoFactorEnabledTitle: "Zwei-Faktor-Anmeldung ist aktiv",
    adminSecTwoFactorEnabledApp: "Ab jetzt benötigen Sie zum Anmelden einen Code aus Ihrer Authenticator-App.",
    adminSecTwoFactorEnabledEmail: "Ab jetzt senden wir Ihnen bei jeder Anmeldung einen Code per E-Mail.",
    adminSecTwoFactorDisabledTitle: "Zwei-Faktor-Anmeldung ist aus",
    adminSecTwoFactorDisabledBody: "Ihr Konto ist jetzt nur noch durch Ihr Passwort geschützt.",
    adminSecTwoFactorEmailTitle: "E-Mail-Codes aktivieren",
    adminSecTwoFactorEmailSent: "Wir haben einen Code an {{email}} gesendet. Geben Sie ihn unten ein.",
    adminSecTwoFactorEmailSending: "Ein Code wird an Ihre E-Mail gesendet…",
    adminSecTwoFactorDisableTitle: "Zwei-Faktor-Anmeldung ausschalten",
    adminSecTwoFactorDisableAppHelp: "Geben Sie Ihr Passwort und den aktuellen Code aus Ihrer Authenticator-App ein.",
    adminSecTwoFactorDisableEmailHelp: "Geben Sie Ihr Passwort ein, fordern Sie einen Code per E-Mail an und geben Sie diesen ein.",
    adminSecTwoFactorSendCode: "Code senden",
    setPasswordErrRateLimited: "Zu viele Versuche. Bitte warten Sie eine Minute und versuchen Sie es erneut.",
  },
  es: {
    // Navigation
    dashboard: "Panel",
    members: "Miembros",
    posts: "Publicaciones",
    events: "Eventos",
    marketplace: "Mercado",
    orders: "Pedidos",
    groups: "Grupos",
    opportunities: "Oportunidades",
    tickets: "Tickets de soporte",
    auditLogs: "Registros de auditoría",
    settings: "Configuración",
    profile: "Perfil",
    logout: "Cerrar sesión",
    analytics: "Análisis",
    associationProfile: "Perfil de la Asociación",
    supportTickets: "Reportes y quejas",

    // Quick Actions
    quickActions: "Acciones rápidas",
    newPost: "Publicación",
    newEvent: "Evento",
    newOpportunity: "Oportunidad",
    newListing: "Anuncio",

    // Settings
    settingsTitle: "Configuración",
    settingsSubtitle: "Gestiona tus preferencias y configuración de cuenta",
    languageAppearance: "Idioma y Apariencia",
    languageAppearanceDesc: "Controla el idioma y el tema de tu panel.",
    language: "Idioma",
    theme: "Tema",
    notifications: "Notificaciones",
    notificationsDesc: "Gestiona tus preferencias de notificación.",
    emailNotifications: "Notificaciones por correo",
    pushNotifications: "Notificaciones push",
    smsNotifications: "Notificaciones SMS",
    accessibility: "Accesibilidad",
    accessibilityDesc: "Configuración de accesibilidad para mejorar la usabilidad.",
    fontSize: "Tamaño de fuente",
    highContrastMode: "Modo alto contraste",
    screenReaderSupport: "Soporte para lector de pantalla",
    securityPrivacy: "Seguridad y Privacidad",
    securityPrivacyDesc: "Gestiona la configuración de seguridad de tu cuenta.",
    changePassword: "Cambiar contraseña",
    twoFactorAuth: "Autenticación de dos factores",
    sessionTimeout: "Tiempo de espera de sesión",
    idleTitle: "¿Sigues ahí?",
    idleBodyOne: "Se cerrará tu sesión en {{count}} segundo por inactividad.",
    idleBodyOther: "Se cerrará tu sesión en {{count}} segundos por inactividad.",
    idleStay: "Mantener la sesión iniciada",
    idleSignedOutTitle: "Sesión cerrada",
    idleSignedOutBody: "Tu sesión se cerró tras un período de inactividad. Inicia sesión de nuevo para continuar.",
    sessionEndedTitle: "Sesión finalizada",
    sessionEndedBody: "No se pudo prolongar tu sesión. Inicia sesión de nuevo.",
    saveSettings: "Guardar configuración",
    cancel: "Cancelar",
    settingsSaved: "Configuración guardada exitosamente",

    // Common
    save: "Guardar",
    search: "Buscar",
    filter: "Filtrar",
    create: "Crear",
    edit: "Editar",
    delete: "Eliminar",
    view: "Ver",
    confirm: "Confirmar",
    loading: "Cargando...",
    refresh: "Actualizar",
    viewAll: "Ver todo",
    saveChanges: "Guardar cambios",

    // Dashboard
    welcomeBack: "Bienvenido de nuevo",
    totalMembers: "Total de miembros",
    activeMembers: "Miembros activos (30d)",
    activePosts: "Publicaciones (30d)",
    activeOpportunities: "Oportunidades activas",
    upcomingEvents: "Próximos eventos",
    activeListings: "Anuncios activos",
    totalOrders: "Pedidos (30d)",
    revenue: "Ingresos (30d)",
    recentActivity: "Actividad reciente",
    last7Days: "Últimos 7 días",
    last30Days: "Últimos 30 días",
    last90Days: "Últimos 90 días",
    lastYear: "Último año",

    // Activity Feed
    newMemberJoined: "Nuevo miembro unido",
    newPostPublished: "Nueva publicación",
    newOrderReceived: "Nuevo pedido recibido",
    eventRegistration: "Registro de evento",
    membershipPending: "Membresía pendiente",

    // Profile
    associationProfileSettings: "Perfil y Configuración de la Asociación",
    associationProfileSubtitle: "Gestiona la identidad, privacidad, monetización y marca de tu asociación.",
    basicInfo: "Info básica",
    contactInfo: "Contacto",
    membership: "Membresía",
    payment: "Pago",
    communities: "Comunidades",
    admins: "Admins",
    associationIdentity: "Identidad de la Asociación",
    associationName: "Nombre de la Asociación",
    associationType: "Tipo de Asociación",
    privacyType: "Tipo de Privacidad",
    description: "Descripción",
    logo: "Logo",
    bannerImage: "Imagen de banner",
    uploadLogo: "Subir logo",
    uploadBanner: "Subir banner",
    primaryContactDetails: "Datos de contacto principales",
    contactEmail: "Email de contacto",
    contactPhone: "Teléfono de contacto",
    website: "Sitio web",
    address: "Dirección / Ubicación",
    countriesServed: "Países atendidos",
    memberPolicies: "Políticas de miembros",
    joinPolicy: "Política de unión",
    whoCanPost: "Quién puede publicar",
    paidAssociation: "Asociación de pago",
    paymentType: "Tipo de pago",
    paymentAmount: "Monto del pago",
    linkedCommunities: "Comunidades vinculadas",
    adminAssignments: "Asignaciones de admin",

    // Members
    membersTitle: "Miembros",
    membersSubtitle: "Gestiona los miembros de tu asociación",
    inviteMember: "Invitar miembro",
    totalMembersCount: "Total de miembros",
    pendingApprovals: "Aprobaciones pendientes",
    activeThisMonth: "Activos este mes",
    memberSince: "Miembro desde",

    // Posts
    postsTitle: "Publicaciones",
    postsSubtitle: "Crear y gestionar publicaciones de la asociación",
    createPost: "Nueva publicación",
    publishedPosts: "Publicadas",
    draftPosts: "Borradores",
    scheduledPosts: "Programadas",
    allStatus: "Todos los estados",
    published: "Publicado",
    draft: "Borrador",
    scheduled: "Programado",
    allMedia: "Todos los medios",
    text: "Texto",
    image: "Imagen",
    video: "Video",
    allVisibility: "Todos",
    membersOnly: "Miembros",
    public: "Público",

    // Events
    eventsTitle: "Eventos",
    eventsSubtitle: "Crear y gestionar eventos de la asociación",
    createEvent: "Crear evento",
    upcomingEventsCount: "Próximos eventos",
    totalRegistrations: "Total de inscripciones",
    ticketRevenue: "Ingresos por entradas",
    avgAttendance: "Asistencia prom.",
    allTypes: "Todos los tipos",
    free: "Gratis",
    paid: "De pago",

    // Opportunities
    opportunitiesTitle: "Oportunidades",
    opportunitiesSubtitle: "Gestionar ofertas de empleo, voluntariado y oportunidades de financiación",
    createOpportunity: "Nueva oportunidad",
    openOpportunities: "Abiertas",
    totalApplicants: "Total de candidatos",
    shortlisted: "Preseleccionados",
    job: "Empleo",
    volunteer: "Voluntariado",
    training: "Formación",
    funding: "Financiación",
    scholarship: "Beca",

    // Marketplace
    marketplaceTitle: "Mercado",
    marketplaceSubtitle: "Gestionar productos y servicios de tu asociación",
    addProductService: "Añadir producto/servicio",
    lowStockItems: "Bajo stock",
    product: "Producto",
    service: "Servicio",

    // Orders

    // Groups
    groupsTitle: "Grupos",
    groupsSubtitle: "Gestionar grupos de chat de la asociación",
    createGroup: "Crear grupo",
    activeGroups: "Grupos activos",
    totalGroupMembers: "Total de miembros",

    // Tickets
    ticketsTitle: "Reportes y quejas",
    ticketsSubtitle: "Gestionar solicitudes de soporte de miembros",
    createTicket: "Crear ticket",
    openTickets: "Tickets abiertos",
    resolvedTickets: "Resueltos",
    avgResponseTime: "Tiempo de resp. prom.",

    // Audit Logs
    auditLogsTitle: "Registros de auditoría",
    auditLogsSubtitle: "Ver todas las acciones de usuarios y administradores",
    exportLogs: "Exportar registros",
    totalActions: "Total de acciones",
    todayActions: "Hoy",
    thisWeekActions: "Esta semana",

    // Analytics
    analyticsTitle: "Análisis y Reportes",
    analyticsSubtitle: "Ver análisis completos de tu asociación",
    exportReport: "Exportar reporte",
    dateRange: "Rango de fechas",
    today: "Hoy",
    thisWeek: "Esta semana",
    thisMonth: "Este mes",
    thisQuarter: "Este trimestre",
    thisYear: "Este año",
    customRange: "Rango personalizado",

    // Login
    adminLogin: "Inicio de sesión Admin",
    loginSubtitle: "Inicia sesión para acceder a tu panel",
    email: "Email",
    password: "Contraseña",
    rememberMe: "Recordarme",
    forgotPassword: "¿Olvidaste tu contraseña?",
    login: "Iniciar sesión",
    loggingIn: "Iniciando sesión...",
    sendResetLink: "Enviar enlace",

    // Themes
    lightMode: "Modo claro",
    darkMode: "Modo oscuro",
    systemDefault: "Por defecto del sistema",

    // Font sizes
    small: "Pequeño",
    medium: "Mediano",
    large: "Grande",
    extraLarge: "Extra grande",

    // Time periods
    minutes15: "15 minutos",
    minutes30: "30 minutos",
    hour1: "1 hora",
    hours4: "4 horas",
    never: "Nunca",

    // Association Admin
    associationAdmin: "Admin de Asociación",
    switchAssociation: "Cambiar Asociación",

    // Additional common
    actions: "Acciones",
    status: "Estado",
    type: "Tipo",
    time: "Hora",
    name: "Nombre",
    role: "Rol",
    phone: "Teléfono",
    all: "Todos",
    active: "Activo",
    inactive: "Inactivo",
    pending: "Pendiente",
    suspended: "Suspendido",
    rejected: "Rechazado",
    remove: "Eliminar",
    add: "Agregar",
    update: "Actualizar",
    success: "Éxito",
    error: "Error",
    warning: "Advertencia",
    info: "Info",
    clearFilters: "Limpiar filtros",
    sortBy: "Ordenar por",
    ascending: "Ascendente",
    descending: "Descendente",
    newest: "Más reciente",
    oldest: "Más antiguo",
    engagementTrend: "Tendencia de engagement",
    comments: "Comentarios",
    likes: "Me gusta",
    manageAdmins: "Gestionar administradores",
    assignNewAdmin: "Asignar nuevo admin",
    linkCommunities: "Vincular comunidades",
    communityName: "Nombre de la comunidad",
    unlink: "Desvincular",
    linkRequestSent: "Solicitud enviada: esperando la aprobación de la comunidad",
    linkRequestLinked: "Vinculada",
    linkFailed: "No se pudo vincular la comunidad",
    outgoingLinkRequests: "Solicitudes de vinculación enviadas",
    outgoingLinkRequestsDesc: "Solicitudes que esta asociación ha enviado para vincularse a una comunidad.",
    noOutgoingLinkRequests: "Todavía no hay solicitudes de vinculación.",
    linkRequestStatusPending: "Pendiente",
    linkRequestStatusApproved: "Aprobada",
    linkRequestStatusDeclined: "Rechazada",
    withdrawRequest: "Retirar solicitud",
    withdrawRequestAria: "Retirar la solicitud de vinculación a {name}",
    linkRequestWithdrawn: "Solicitud retirada",
    withdrawFailed: "No se pudo retirar la solicitud",
    linkRequestsLoadError: "No se pudieron cargar las solicitudes de vinculación.",
    unknownCommunity: "Comunidad desconocida",
    requestedOn: "Solicitado el {date}",
    linkRequestsRetry: "Reintentar",
    linkCommunityTitle: "Vincular una comunidad",
    linkCommunityHelp: "Solo se puede enviar la solicitud a comunidades públicas. Los administradores de la comunidad aprueban la vinculación.",
    communityPickerLabel: "Comunidad",
    communityPickerPlaceholder: "Busca comunidades públicas por nombre",
    pickerMinChars: "Escribe al menos {count} caracteres para buscar.",
    pickerSearching: "Buscando…",
    communityPickerNoResults: "Ninguna comunidad pública coincide. Prueba con otro nombre.",
    pickerError: "La búsqueda no está disponible ahora mismo. Inténtalo de nuevo en un momento.",
    communityPickerResultsOne: "{count} comunidad encontrada",
    communityPickerResultsOther: "{count} comunidades encontradas",
    pickerSelected: "Seleccionada: {name}",
    pickerClear: "Quitar selección",
    communityAlreadyLinked: "Ya vinculada",
    communityRequestPending: "Solicitud pendiente",
    communityMembersCount: "{count} miembros",
    sendLinkRequest: "Enviar solicitud de vinculación",
    sendingLinkRequest: "Enviando…",
    pageLoadFailed: "No se pudo cargar esta página",
    pageLoadFailedHint: "Es posible que la aplicación se haya actualizado mientras estaba abierta. Recarga para obtener la versión más reciente.",
    reloadPage: "Recargar",
    personPickerLabel: "Buscar a una persona",
    personPickerPlaceholder: "Busca por nombre o @usuario",
    personPickerNoResults: "No se encontraron personas. Prueba con otro nombre o @usuario.",
    personPickerResultsOne: "{count} persona encontrada",
    personPickerResultsOther: "{count} personas encontradas",
    invitePersonLabel: "Invitar a una persona",
    inviteSentTitle: "Invitación enviada",
    inviteSentDesc: "Se ha invitado a {name} a unirse.",
    inviteAlreadyMemberTitle: "Ya es miembro",
    inviteAlreadyMemberDesc: "{name} ya es miembro, así que no se envió ninguna invitación.",
    inviteAlreadyRequestedTitle: "Ya pidió unirse",
    inviteAlreadyRequestedDesc: "{name} tiene una solicitud de ingreso pendiente. Revísala en Pendientes.",
    inviteFailed: "No se pudo enviar la invitación",
    groupInviteDescription: "Busca a una persona por nombre o @usuario. Aparecerá en la pestaña Invitaciones hasta que acepte.",
    assignAdminMemberHint: "Solo los miembros actuales de esta asociación pueden ser administradores o moderadores.",
    assignAdminFailed: "No se pudo asignar el administrador",
    roleChangeRefusedTitle: "Cambio de rol aún no permitido",
    roleChangeRefusedDesc: "El servidor todavía no acepta cambios de rol desde esta consola. No se ha cambiado nada. Por ahora, pide a un administrador de la plataforma que haga el cambio.",
    removeAdminFailed: "No se pudo quitar al administrador",
    applicantsSearchPlaceholder: "Buscar candidatos por nombre",
    analyticsNotAvailable: "No disponible",
    analyticsThisPeriod: "+{count} en este periodo",
    trendMembers: "Miembros",
    seriesNotAvailable: "{series}: no disponible",
    memberTrendNoData: "El crecimiento de miembros no está disponible ahora mismo.",
    chartLegend: "Leyenda del gráfico",
    primaryAdmin: "Admin principal",
    admin: "Admin",
    subscriptionPeriod: "Período de suscripción",
    paymentCurrency: "Moneda de pago",
    oneTime: "Pago único",
    subscription: "Suscripción",
    monthly: "Mensual",
    quarterly: "Trimestral",
    yearly: "Anual",
    openAnyone: "Abierto (Cualquiera puede unirse)",
    approvalRequired: "Aprobación requerida",
    adminsOnly: "Solo admins",
    publicType: "Público",
    privateType: "Privado",
    member: "Miembro",
    subAdmin: "Sub-admin",
    viewProfile: "Ver perfil",
    changeRole: "Cambiar rol",
    removeMember: "Eliminar miembro",
    noMembersYet: "Aún no hay miembros",
    inviteFirstMembers: "Invita a tus primeros miembros para comenzar a construir tu asociación.",
    searchByNamePhoneEmail: "Buscar por nombre, teléfono o email",
    membershipStatus: "Estado de membresía",
    paymentStatus: "Estado de pago",
    allPayment: "Todos los pagos",
    allRoles: "Todos los roles",
    paidStatus: "Pagado",
    unpaidStatus: "No pagado",
    expiredStatus: "Expirado",
    subscriptionActive: "Suscripción activa",
    subscriptionFailed: "Suscripción fallida",
    pendingApproval: "Pendiente de aprobación",
    leftAssociation: "Dejó la asociación",
    nameAZ: "Nombre A-Z",
    nameZA: "Nombre Z-A",
    joinDateNewest: "Fecha de unión (Más reciente)",
    joinDateOldest: "Fecha de unión (Más antiguo)",
    joinDate: "Fecha de unión",
    postActions: "Acciones de publicación",
    drafts: "Borradores",
    pinned: "Fijadas",
    filters: "Filtros",
    mediaType: "Tipo de medio",
    visibility: "Visibilidad",
    pickDateRange: "Elegir rango de fechas",
    clearAllFilters: "Limpiar todos los filtros",
    archived: "Archivado",
    removed: "Eliminado",
    link: "Enlace",
    noPostsYet: "Aún no hay publicaciones",
    createFirstPost: "Crea tu primera publicación para involucrar a los miembros",
    selectAll: "Seleccionar todo",
    select: "Seleccionar",
    titleExcerpt: "Título / Extracto",
    media: "Medios",
    author: "Autor",
    engagement: "Interacción",
    publishedAt: "Publicado el",
    schedule: "Programar",
    unpin: "Desfijar",
    pinToTop: "Fijar arriba",
    viewDetails: "Ver detalles",
    editEvent: "Editar evento",
    manageRegistrations: "Gestionar inscripciones",
    unpublish: "Despublicar",
    publish: "Publicar",
    deleteEvent: "Eliminar evento",
    registered: "registrado(s)",
    virtualEvent: "Evento virtual",

    // Opportunities
    noOpportunitiesYet: "Aún no hay oportunidades",
    createFirstOpportunity: "Crea tu primera oportunidad para recibir solicitantes",
    opportunityActions: "Acciones de oportunidad",
    closed: "Cerrado",
    openDetails: "Abrir detalles",
    closeApplications: "Cerrar solicitudes",
    viewApplicants: "Ver solicitantes",
    applicants: "Solicitantes",
    deadline: "Fecha límite",
    open: "Abierto",
    other: "Otro",
    quickTips: "Consejos rápidos",
    tipScreeningQuestions: "Usa preguntas de selección para reducir solicitudes irrelevantes.",
    tipDeadline: "Establece una fecha límite para cerrar automáticamente las solicitudes.",
    tipCVUploads: "Requiere cargas de CV para solicitudes de empleo.",
    vsLastMonth: "vs mes pasado",
    editEventLabel: "Editar evento",
    basicInformation: "Información básica",
    scheduleLocation: "Horario y ubicación",
    ticketingCapacity: "Entradas y capacidad",
    visibilitySettings: "Visibilidad y configuración",
    eventTitle: "Título del evento",
    enterEventTitle: "Ingresa el título del evento",
    eventDescription: "Descripción",
    enterEventDescription: "Ingresa una descripción detallada del evento",
    bannerImageLabel: "Imagen de banner",
    clickToUpload: "Haz clic para subir o arrastra y suelta",
    dragAndDrop: "arrastra y suelta",
    imageFormat: "PNG, JPG hasta 5MB",
    eventDate: "Fecha del evento",
    pickDate: "Elige una fecha",
    startTime: "Hora de inicio",
    endTime: "Hora de fin",
    eventTypeLabel: "Tipo de evento",
    inPerson: "Presencial",
    virtual: "Virtual",
    location: "Ubicación",
    enterVenueAddress: "Ingresa la dirección del lugar",
    eventLocationLegend: "Ubicación del evento",
    eventVenue: "Nombre del lugar",
    eventVenuePh: "p. ej. Ayuntamiento",
    eventAddress: "Dirección",
    eventAddressPh: "Calle y número",
    eventCity: "Ciudad",
    eventCityPh: "p. ej. Accra",
    eventCountry: "País",
    eventCountryPh: "p. ej. Ghana",
    eventLocationRequired: "Este campo es obligatorio.",
    eventLocationTooLong: "Demasiado largo (máximo 200 caracteres).",
    coverNoImage: "Sin imagen de portada",
    coverTypeError: "Usa una imagen PNG, JPG, WebP o GIF.",
    coverSizeError: "La imagen debe pesar 5 MB o menos.",
    virtualLinkLabel: "Enlace virtual",
    addVirtualLink: "Añadir enlace de Zoom/Google Meet",
    isPaidEvent: "¿Es un evento de pago?",
    enableTicketPrice: "Habilitar para establecer precio de entrada",
    currency: "Moneda",
    ticketPrice: "Precio de entrada",
    limitParticipants: "¿Limitar participantes?",
    setMaxAttendees: "Establecer número máximo de asistentes",
    maxParticipants: "Máx participantes",
    publishEventNow: "¿Publicar evento ahora?",
    makeEventVisible: "Hacer el evento visible para los miembros inmediatamente",
    sendNotification: "¿Enviar notificación a miembros?",
    notifyAllMembers: "Notificar a todos los miembros de la asociación",
    allowCommentsLabel: "Permitir comentarios",
    letMembersComment: "Permitir que los miembros comenten este evento",
    back: "Atrás",
    next: "Siguiente",
    deleteEventTitle: "Eliminar evento",
    deleteEventConfirm: "¿Estás seguro de que quieres eliminar",
    allRegistrationsLost: "Todas las inscripciones se perderán.",
    eventRemovedFromFeeds: "El evento se eliminará de los feeds de miembros.",
    editPost: "Editar publicación",
    draftSavedAt: "Borrador guardado a las",
    content: "Contenido",
    options: "Opciones",
    moderation: "Moderación",
    title: "Título",
    titlePlaceholder: "Título corto y descriptivo (máx 150 caracteres)",
    body: "Cuerpo",
    bodyPlaceholder: "Escribe tu publicación aquí... Usa @ para mencionar, # para etiquetas",
    tags: "Etiquetas",
    addTag: "Añadir etiqueta",
    membersLimitVisibility: "Miembros limita la visibilidad solo a miembros de la asociación",
    allowComments: "Permitir comentarios",
    letMembersCommentPost: "Permitir que los miembros comenten esta publicación",
    uploadImagesVideo: "Subir imágenes o video",
    maxMediaSize: "Máx 8 imágenes (10MB cada una) o 1 video (500MB). No mezclar.",
    uploadImages: "Subir imágenes",
    uploadVideo: "Subir video",
    accessibilityRequirement: "Requisito de accesibilidad",
    accessibilityNote: "Todas las imágenes requieren texto alternativo. Se te pedirá añadir descripciones después de subir.",
    pinToTopLabel: "Fijar arriba",
    pinToTopNote: "Solo una publicación fijada permitida. Fijar desfijará la anterior.",
    allowReactions: "Permitir reacciones",
    letMembersReact: "Permitir que los miembros reaccionen a esta publicación",
    notifyMembersLabel: "Notificar miembros",
    notifyMembersNote: "Enviar notificaciones in-app y por email según preferencias",
    schedulePublish: "Programar publicación",
    setScheduleOptional: "Establecer horario (opcional)",
    autoPublishNote: "Establecer fecha/hora futura para auto-publicar",
    requireReview: "Requerir revisión antes de publicar",
    requireReviewNote: "La publicación quedará pendiente hasta su aprobación",
    contentWarning: "Advertencia de contenido",
    contentWarningNone: "Ninguna",
    contentWarningSensitive: "Contiene contenido sensible",
    contentWarningAge: "Mayores de 18",
    contentWarningNote: "Las publicaciones con advertencias mostrarán un aviso antes del contenido",
    preview: "Vista previa",
    saveDraft: "Guardar borrador",
    composerInsertHashtag: "Insertar un hashtag",
    composerHashtagSuggestions: "Sugerencias de hashtags",
    composerMentionSuggestions: "Sugerencias de menciones",
    composerSearching: "Buscando…",
    composerPlaceholder: "Escribe tu publicación... Escribe @ para mencionar a un usuario, comunidad o asociación, o # para añadir un hashtag.",
    composerDraftRestored: "Borrador restaurado",
    composerDraftRestoredDesc: "Hemos restaurado tu texto sin publicar desde este navegador.",
    composerDiscardDraft: "Descartar borrador",
    composerDraftSaved: "Borrador guardado",
    composerDraftSavedDesc: "Se guarda solo en este navegador. Se elimina al cerrar sesión.",
    composerDraftDiscarded: "Borrador descartado",
    composerAttachmentsNotSaved: "Los archivos adjuntos no se guardan en los borradores.",
    composerOppHint: "Parece que estás compartiendo una oportunidad. Añade los detalles para que los miembros puedan encontrarla y postularse.",
    composerOppAddDetails: "Añadir detalles",
    composerOppNotNow: "Ahora no",
    composerOppToolbar: "Añadir empleo u oportunidad",
    composerOppAttached: "Oportunidad adjunta",
    composerOppEdit: "Editar detalles",
    composerOppRemove: "Quitar oportunidad",
    composerOppBadge: "Oportunidad",
    composerOppBadgeLink: "Ver en Oportunidades",
    composerOppDlgTitle: "Detalles de la oportunidad",
    composerOppDlgDesc: "Estos detalles crean un anuncio que la gente puede encontrar y al que puede postularse. Las solicitudes se revisan en Oportunidades.",
    composerOppFTitle: "Título",
    composerOppFDescription: "Descripción",
    composerOppFType: "Tipo",
    composerOppFAudience: "Quién puede verlo",
    composerOppAudPublic: "Todos",
    composerOppAudMembers: "Solo miembros",
    composerOppFApply: "Cómo postularse",
    composerOppApplyForm: "Postularse en la plataforma",
    composerOppApplyLink: "Enlace externo",
    composerOppApplyEmail: "Por correo electrónico",
    composerOppFLink: "Enlace de postulación",
    composerOppFEmail: "Correo para postulaciones",
    composerOppFLocation: "Ubicación",
    composerOppFDelivery: "Modalidad",
    composerOppFCommitment: "Dedicación",
    composerOppNotSet: "Sin especificar",
    composerOppFPayMin: "Pago desde",
    composerOppFPayMax: "Pago hasta",
    composerOppFCurrency: "Moneda",
    composerOppFDeadline: "Fecha límite",
    composerOppPayHint: "Introduce los importes como cifras normales, p. ej. 2500.50.",
    composerOppSave: "Guardar detalles",
    composerOppCancel: "Cancelar",
    composerOppErrTitle: "Introduce un título (máx. 200 caracteres).",
    composerOppErrDescription: "Introduce una descripción.",
    composerOppErrLink: "Introduce un enlace válido que empiece por https://",
    composerOppErrEmail: "Introduce un correo electrónico válido.",
    composerOppErrPay: "Introduce el pago como número, p. ej. 2500 o 2500.50.",
    composerOppErrPayRange: "El pago mínimo no puede ser superior al máximo.",
    composerOppErrDeadline: "La fecha límite no puede estar en el pasado.",
    composerOppErrOwnerMismatch: "Esta oportunidad no pertenece a la cuenta con la que publicas. No se publicó nada.",
    composerOppErrFailed: "No se pudo publicar la publicación y la oportunidad. No se publicó nada. Inténtalo de nuevo.",
    composerOppErrRateLimited: "Estás publicando demasiado rápido. Espera un momento e inténtalo de nuevo.",
    composerOppPostedTitle: "Publicación y oportunidad publicadas",
    composerOppPostedDesc: "Las solicitudes aparecerán en Oportunidades.",
    composerOppType_EMPLOYMENT: "Empleo",
    composerOppType_INTERNSHIP: "Prácticas",
    composerOppType_CONTRACT: "Contrato",
    composerOppType_VOLUNTEER: "Voluntariado",
    composerOppType_SCHOLARSHIP: "Beca",
    composerOppType_GRANT: "Subvención",
    composerOppType_FELLOWSHIP: "Fellowship",
    composerOppType_PROGRAM: "Programa",
    composerOppType_INVESTMENT: "Inversión",
    composerOppType_INITIATIVE: "Iniciativa",
    composerOppDel_REMOTE: "Remoto",
    composerOppDel_IN_PERSON: "Presencial",
    composerOppDel_HYBRID: "Híbrido",
    composerOppDel_ONLINE: "En línea",
    composerOppCom_FULL_TIME: "Tiempo completo",
    composerOppCom_PART_TIME: "Tiempo parcial",
    composerOppCom_CONTRACT: "Por contrato",
    composerOppCom_ONE_TIME: "Puntual",
    composerOppCom_FLEXIBLE: "Flexible",
    composerOppCom_PROJECT_BASED: "Por proyecto",
    composerOppCom_ONGOING: "Continuo",
    titleRequired: "Título requerido",
    titleRequiredDesc: "Por favor ingresa un título antes de publicar.",
    contentRequired: "Contenido requerido",
    contentRequiredDesc: "Por favor añade texto o medios antes de publicar.",
    deletePost: "Eliminar publicación",
    deletePostConfirm: "¿Estás seguro de que quieres eliminar",
    commentsReactionsRemoved: "Todos los comentarios y reacciones serán eliminados",
    auditRecordKept: "Se mantendrá un registro de auditoría para cumplimiento",
    inviteVia: "Invitar vía",
    emailAddress: "Correo electrónico",
    phoneNumber: "Número de teléfono",
    shareableLink: "Enlace compartible",
    joinLink: "Enlace de unión",
    shareLinkNote: "Comparte este enlace con quien quieras invitar.",
    sendInvite: "Enviar invitación",
    sending: "Enviando...",
    invitationSent: "Invitación enviada exitosamente",
    inviteSentTo: "Invitación enviada a",
    selectRole: "Seleccionar rol",
    roleUpdated: "Rol actualizado",
    roleChangedTo: " ha sido cambiado a",
    updateRole: "Actualizar rol",
    updating: "Actualizando...",
    promotingToAdmin: "Promover a admin da control total sobre la asociación.",
    demotingAdmin: "Degradar a un admin puede bloquearte si no quedan admins.",
    removeConfirm: "¿Estás seguro de que quieres eliminar a",
    loseAccessImmediately: "de la asociación? Perderá el acceso inmediatamente.",
    removingAdminWarning: "Eliminar un admin requiere confirmación. Asegúrate de que quede al menos un admin.",
    activeSubscriptionWarning: "Este miembro tiene una suscripción activa. Se cancelará automáticamente al eliminarlo.",
    memberRemoved: "Miembro eliminado",
    memberRemovedDesc: "ha sido eliminado de la asociación.",
    removing: "Eliminando...",

    // Orders page translations
    refundedStatus: "Reembolsado",
    fulfilledStatus: "Enviado",
    cancelledStatus: "Cancelado",

    // Tickets page translations
    ticketId: "ID de ticket",
    user: "Usuario",
    category: "Categoría",
    subject: "Asunto",
    priority: "Prioridad",
    assignedTo: "Asignado a",
    created: "Creado",
    totalTickets: "Total de tickets",
    inProgress: "En progreso",
    resolved: "Resuelto",
    hideAnalytics: "Ocultar análisis",
    showAnalytics: "Análisis",
    searchByIdUserSubject: "Buscar por ID, usuario o asunto",
    allPriority: "Todas las prioridades",
    allCategories: "Todas las categorías",
    low: "Baja",
    high: "Alta",
    urgent: "Urgente",
    technical: "Técnico",
    billing: "Facturación",
    productInquiry: "Consulta de producto",
    general: "General",
    unassigned: "Sin asignar",
    assignTo: "Asignar",
    changeStatus: "Cambiar estado",
    addReply: "Agregar comentario",
    closeTicket: "Cerrar ticket",
    noTicketsYet: "Los tickets aparecerán aquí cuando los usuarios envíen problemas o consultas.",

    // Groups page translations
    privacy: "Privacidad",
    privateGroup: "Privado",
    publicGroup: "Público",
    createdOn: "Creado el",
    editGroup: "Editar grupo",
    deleteGroup: "Eliminar grupo",
    manageMembers: "Gestionar miembros",
    inviteLink: "Enlace de invitación",

    // Marketplace translations
    featured: "Destacado",
    unlimited: "Ilimitado",
    outOfStock: "Sin stock",
    inStock: "en stock",
    editListing: "Editar anuncio",
    deleteListing: "Eliminar anuncio",
    unpublishListing: "Despublicar",
    publishListing: "Publicar",
    addListing: "Añadir producto/servicio",
    basicInformationStep: "Información básica",
    pricingInventory: "Precios e Inventario",
    visibilityOptions: "Visibilidad y Opciones",
    enterProductServiceName: "Ingrese el nombre del producto/servicio",
    enterDetailedDescription: "Ingrese una descripción detallada",
    selectCategory: "Seleccionar categoría",
    typeAndPressEnter: "Escriba y presione Enter para agregar etiquetas",
    mainImageRequired: "Imagen principal",
    clickUploadOrDrag: "Haga clic para cargar o arrastre y suelte",
    unlimitedInventory: "Inventario ilimitado",
    noStockLimit: "Sin límite de stock para este producto",
    inventoryQuantity: "Cantidad de inventario",
    quantityAvailable: "Cantidad disponible",
    allowPreorders: "Permitir pre-pedidos",
    acceptOrdersBeforeStock: "Aceptar pedidos antes de que el stock esté disponible",
    publishNow: "¿Publicar ahora?",
    makeListingVisible: "Hacer el anuncio visible en el mercado inmediatamente",
    allowReviews: "¿Permitir reseñas?",
    letCustomersReview: "Permitir que los clientes dejen reseñas en este anuncio",
    featuredListing: "¿Anuncio destacado?",
    highlightListing: "Destacar este anuncio en el mercado",
    saveDraftListing: "Guardar borrador",
    saveAndPublish: "Guardar y Publicar",
    listingDetails: "Detalles del anuncio",
    unlimitedStock: "Stock ilimitado",
    overview: "Resumen",
    reviews: "Reseñas",
    statistics: "Estadísticas",
    views: "Vistas",
    noReviewsYet: "Aún no hay reseñas",
    reviewsDisabled: "Las reseñas están deshabilitadas para este anuncio",

    // Order/Marketplace modals
    deleteListingTitle: "Eliminar anuncio",
    deleteListingConfirm: "¿Estás seguro de que deseas eliminar",
    ordersWillRemain: "Todos los pedidos permanecerán, pero el anuncio no será visible.",

    // Ticket modals
    createSupportTicket: "Crear ticket de soporte",
    userName: "Nombre de usuario",
    enterUserName: "Ingrese el nombre del usuario",
    enterUserEmail: "Ingrese el email del usuario",
    briefSummary: "Resumen breve del problema",
    detailedExplanation: "Explicación detallada del problema",
    attachments: "Archivos adjuntos",
    addFiles: "Agregar archivos",
    ticketCreated: "Ticket creado",
    ticketCreatedDesc: "El ticket de soporte se ha creado correctamente.",
    validationError: "Error de validación",
    fillRequiredFields: "Por favor complete todos los campos obligatorios.",
    ticketDetails: "Detalles del ticket",
    lastUpdated: "Última actualización",
    issueDescription: "Descripción del problema",
    assign: "Asignar",
    notifyUser: "Notificar usuario",
    noCommentsYet: "Aún no hay comentarios",
    writeComment: "Escribir un comentario...",
    internalNote: "Interno",
    internalNoteNotVisible: "Nota interna (no visible para el usuario)",
    commentAdded: "Comentario agregado",
    internalNoteAdded: "Nota interna agregada.",
    commentSentToUser: "Comentario enviado al usuario.",
    userNotifiedDesc: "Se ha enviado una notificación al usuario.",
    assignTicket: "Asignar ticket",
    selectAdmin: "Seleccionar admin",
    noteOptional: "Nota (Opcional)",
    noteToAdmin: "Nota opcional para el admin asignado",
    ticketAssigned: "Ticket asignado",
    ticketAssignedTo: "El ticket ha sido asignado a",
    updateStatusTitle: "Actualizar estado",
    selectStatus: "Seleccionar estado",
    statusUpdated: "Estado actualizado",
    statusUpdatedTo: "El estado del ticket se ha actualizado a",
    closeTicketTitle: "Cerrar ticket",
    closeTicketConfirm: "¿Estás seguro de que deseas cerrar este ticket? El usuario será notificado.",
    ticketClosed: "Ticket cerrado",
    ticketClosedDesc: "El ticket ha sido cerrado y el usuario ha sido notificado.",

    // Card labels
    applicantsLabel: "solicitantes",
    noOpportunitiesYetDesc: "Crea tu primera oportunidad para empezar a recibir solicitudes",

    // PostsCardView
    noPostsYetDesc: "Aún no hay publicaciones",
    createFirstPostToEngage: "Crea tu primera publicación para involucrar a los miembros",

    // RegistrationsDrawer
    registrations: "Registros",
    forEvent: "Para",
    searchAttendees: "Buscar asistentes...",
    allPayments: "Todos los pagos",
    allCheckInStatus: "Todos los estados",
    checkedIn: "Registrado",
    notCheckedIn: "No registrado",
    refundedPayment: "Reembolsado",
    attendee: "Asistente",
    contact: "Contacto",
    registeredAt: "Registrado",
    markAsCheckedIn: "Marcar como registrado",
    resendTicket: "Reenviar ticket",
    removeAttendee: "Eliminar asistente",
    noRegistrationsYet: "Aún no hay registros",
    shareEventToAttract: "Comparte este evento para atraer participantes.",

    // ApplicantsDrawer
    forOpportunity: "Para",
    searchByNameEmailPhone: "Buscar por nombre, email, teléfono",
    bulkActions: "Acciones masivas",
    shortlistSelected: "Preseleccionar",
    messageSelected: "Enviar mensaje",
    rejectSelected: "Rechazar",
    noApplicantsYet: "Aún no hay solicitantes",
    applicantsWillAppear: "Los solicitantes aparecerán aquí después de publicar tu oportunidad",
    appliedAt: "Aplicó el",
    score: "Puntuación",
    viewApplication: "Ver solicitud",
    shortlist: "Preseleccionar",
    message: "Mensaje",
    reject: "Rechazar",
    markHired: "Marcar contratado",
    hired: "Contratado",
    withdrawn: "Retirado",

    // Analytics page
    totalUsersLabel: "Total de usuarios",
    activePostsLabel: "Publicaciones activas",
    eventsCreated: "Eventos creados",
    productsServices: "Productos/Servicios",
    ordersCompleted: "Pedidos completados",
    activeGroupsLabel: "Grupos activos",
    supportTicketsLabel: "Tickets de soporte",
    userGrowthOverTime: "Crecimiento de usuarios",
    opportunitiesByStatus: "Oportunidades por estado",
    postsByCategory: "Publicaciones por categoría",
    eventsParticipation: "Participación en eventos",
    overviewTab: "Resumen",
    usersTab: "Usuarios",
    contentTab: "Contenido",
    commerceTab: "Comercio",
    refreshButton: "Actualizar",
    exportReportButton: "Exportar informe",

    // Audit Logs page
    totalLogsLabel: "Total de registros",
    todaysActivity: "Actividad de hoy",
    uniqueUsers: "Usuarios únicos",
    criticalActions: "Acciones críticas",
    analyticsButton: "Análisis",
    hideAnalyticsButton: "Ocultar análisis",
    refreshLogsButton: "Actualizar",
    exportLogsButton: "Exportar registros",
    searchLogsPlaceholder: "Buscar por usuario, acción u objeto",
    userTypeFilter: "Tipo de usuario",
    allUsersLabel: "Todos los usuarios",
    individualUser: "Individual",
    allActionsLabel: "Todas las acciones",
    allModulesLabel: "Todos los módulos",
    dateRangeLabel: "Rango de fechas",
    logsSelected: "registro(s) seleccionado(s)",
    exportSelectedButton: "Exportar selección",
    timestampColumn: "Marca de tiempo",
    userColumn: "Usuario",
    actionColumn: "Acción",
    moduleColumn: "Módulo",
    objectAffectedColumn: "Objeto afectado",
    ipAddressColumn: "Dirección IP",
    noLogsFound: "No se encontraron registros",
    noLogsFoundDesc: "Ningún registro coincide con sus filtros actuales.",
    
    // Additional page labels
    totalPosts: "Total de publicaciones",
    totalOpportunities: "Total de oportunidades",
    showingXOfYPosts: "Mostrando {filtered} de {total} publicaciones",
    showingXOfYOpportunities: "Mostrando {filtered} de {total} oportunidades",
    loadMore: "Cargar más",
    loadingMore: "Cargando…",
    showingXOfYMembers: "Mostrando {loaded} de {total} miembros",
    showingXOfYRequests: "Mostrando {loaded} de {total} solicitudes",
    revenueAllTime: "Ingresos (Histórico)",
    listings: "Anuncios",
    
    // Search placeholders
    searchPosts: "Buscar publicaciones...",
    searchOpportunities: "Buscar oportunidades...",
    searchEvents: "Buscar eventos...",
    searchListings: "Buscar anuncios...",
    
    // Filter labels and options
    statusPlaceholder: "Estado",
    mediaPlaceholder: "Medios",
    visibilityPlaceholder: "Visibilidad",
    typePlaceholder: "Tipo",
    sortPlaceholder: "Ordenar",
    unpublished: "No publicado",
    ongoing: "En curso",
    completed: "Completado",
    cancelled: "Cancelado",
    newestFirst: "Más reciente",
    oldestFirst: "Más antiguo",
    dateSoonest: "Fecha (Próxima)",
    dateLatest: "Fecha (Más tarde)",
    priceLowToHigh: "Precio: Menor a Mayor",
    priceHighToLow: "Precio: Mayor a Menor",

    // Vendor / Escrow translations
    vendor: "Vendedor",
    escrow: "Fideicomiso",
    escrowSettings: "Configuración de Fideicomiso",
    escrowProtection: "Protección de Fideicomiso",
    escrowMilestones: "Fideicomiso e Hitos",
    milestones: "Hitos",
    milestone: "Hito",
    milestoneName: "Nombre del hito",
    milestoneDescription: "Descripción (opcional)",
    milestonePercentage: "Porcentaje",
    addMilestone: "Agregar hito",
    deleteMilestone: "Eliminar hito",
    editMilestone: "Editar hito",
    totalAllocation: "Asignación total",
    buyerProtected: "Comprador protegido",
    fundsHeldUntilDelivery: "Fondos retenidos hasta la entrega",
    disputeWindow: "Ventana de disputa",
    timeToRaiseIssues: "Tiempo para reportar problemas",
    escrowFee: "Tarifa de fideicomiso",
    perTransaction: "Por transacción",
    defaultMilestoneTemplate: "Plantilla de hitos predeterminada",
    setUpStandardMilestones: "Configure sus hitos de pago estándar para nuevos pedidos",
    escrowConfiguration: "Configuración de fideicomiso",
    fineTuneEscrowSettings: "Ajuste su configuración de fideicomiso y liberación",
    preferredCurrency: "Moneda preferida",
    currencyForEscrow: "Moneda para sus transacciones de fideicomiso",
    minimumOrderAmount: "Monto mínimo de pedido",
    ordersBelowSkipEscrow: "Pedidos por debajo de este monto omiten fideicomiso",
    autoReleaseAfterDays: "Liberación automática después de (días)",
    autoReleaseNote: "Días para liberar automáticamente si el comprador no confirma. 0 para solo manual.",
    manualReleaseOnly: "Solo liberación manual - el comprador debe confirmar cada hito",
    disputeWindowDays: "Ventana de disputa (días)",
    daysToDispute: "Días para disputar después de la entrega",
    requireBuyerConfirmation: "Requerir confirmación del comprador",
    buyerMustConfirm: "El comprador debe confirmar cada hito antes de la liberación de fondos",
    escrowFeeInfo: "Información de tarifa de fideicomiso",
    escrowFeeDescription: "Se aplica una tarifa a cada transacción para cubrir el procesamiento y resolución de disputas.",
    inEscrow: "En Fideicomiso",
    escrowStatus: "Estado del fideicomiso",
    releaseMilestone: "Liberar hito",
    currencyRates: "Moneda y tipos de cambio",
    exchangeRates: "Tipos de cambio",
    refreshRates: "Actualizar tasas",
    ratesUpdated: "Los tipos de cambio han sido actualizados.",
    currencyConverter: "Conversor de moneda",
    convertAmounts: "Convertir montos entre monedas con tasas actuales",
    convertedAmount: "Monto convertido",
    platformDefaultCurrency: "Moneda predeterminada de la plataforma",
    allNewOrdersUseCurrency: "Todos los pedidos nuevos usarán esta moneda por defecto",
    manualRateOverride: "Anulación manual de tasa",
    manualRateNote: "Las tasas editadas manualmente no se actualizarán al refrescar.",
    secureTransactions: "Asegure sus transacciones con pagos por hitos",
    milestoneBasedPayments: "Pagos basados en hitos",
    // Services panel
    servicesTitle: "Servicios",
    servicesDescription:
      "Elige qué módulos para miembros están activados en tu asociación. Todos los servicios están activados por defecto — desmarca los que no quieras.",
    servicesSelectAll: "Seleccionar todo",
    servicesClearAll: "Borrar todo",
    servicesSave: "Guardar servicios",
    servicesSaving: "Guardando...",
    servicesSaved: "Servicios actualizados",
    servicesSavedDesc: "Tus servicios activados se guardaron correctamente.",
    servicesSaveFailed: "No se pudieron guardar los servicios.",

    // Roles & Admins
    rolesAdminsNav: "Roles y admins",
    rolesAdminsTitle: "Roles y admins",
    rolesAdminsSubtitle: "Gestiona los roles y las cuentas de admin de tu asociación",
    rolesAdminsNoAccessTitle: "Acceso restringido",
    rolesAdminsNoAccessDesc:
      "No tienes permiso para gestionar los roles y admins de esta asociación.",
    rolesTabRoles: "Roles",
    rolesTabAdmins: "Admins",
    rolesDescription:
      "Define roles personalizados y los permisos que otorgan dentro de tu asociación.",
    rolesCreate: "Crear rol",
    rolesEmpty: "Aún no hay roles. Crea tu primer rol para empezar.",
    rolesSystem: "Sistema",
    rolesNoPermissions: "Sin permisos",
    rolesErrorLoad: "No se pudieron cargar los roles.",
    rolesErrorCreate: "No se pudo crear el rol.",
    rolesFormTitle: "Crear un rol",
    rolesFormSubtitle: "Nombra el rol y elige los permisos que otorga.",
    rolesFormName: "Nombre del rol",
    rolesFormNamePlaceholder: "p. ej. Moderador de contenido",
    rolesFormDescriptionLabel: "Descripción (opcional)",
    rolesFormDescriptionPlaceholder: "¿Para qué sirve este rol?",
    rolesFormPermissions: "Permisos",
    rolesFormNameRequired: "Introduce un nombre de rol.",
    rolesFormPermissionsRequired: "Selecciona al menos un permiso.",
    rolesFormSubmit: "Crear rol",
    rolesFormCreated: "Rol creado",
    adminsDescription:
      "Gestiona las cuentas de admin y sus asignaciones de roles dentro de tu asociación.",
    adminsCreate: "Añadir admin",
    adminsLookup: "Buscar",
    adminsLookupPlaceholder: "Buscar un admin por ID",
    adminsEmpty: "Aún no hay admins que mostrar. Añade un admin o busca uno por ID.",
    adminsColAdmin: "Admin",
    adminsColType: "Tipo",
    adminsColRoles: "Roles",
    adminsColStatus: "Estado",
    adminsNoRoles: "Sin roles",
    adminsRevoke: "Revocar rol",
    adminsAssignRole: "Asignar rol",
    adminsActivate: "Activar",
    adminsDeactivate: "Desactivar",
    adminsRoleAssigned: "Rol asignado",
    adminsRoleRevoked: "Rol revocado",
    adminsStatusUpdated: "Estado actualizado",
    adminsErrorLoad: "No se pudieron cargar los admins.",
    adminsErrorLookup: "Admin no encontrado.",
    adminsErrorRevoke: "No se pudo revocar el rol.",
    adminsErrorStatus: "No se pudo actualizar el estado.",
    adminsErrorCreate: "No se pudo crear el admin.",
    adminsErrorAssign: "No se pudo asignar el rol.",
    adminsFormTitle: "Añadir un admin",
    adminsFormSubtitle: "Crea una cuenta de admin asociada a tu asociación.",
    adminsFormEmail: "Correo electrónico",
    adminsFormPassword: "Contraseña",
    adminsFormPasswordHint: "Al menos 8 caracteres.",
    adminsFormType: "Tipo de admin",
    adminsFormSubmit: "Crear admin",
    adminsFormCreated: "Admin creado",
    adminsFormEmailRequired: "Introduce una dirección de correo electrónico.",
    adminsFormPasswordRequired: "La contraseña debe tener al menos 8 caracteres.",
    adminsFormTypeRequired: "Elige un tipo de admin.",
    adminsAssignFormTitle: "Asignar un rol",
    adminsAssignFormSubtitle: "Asignar un rol a",
    adminsAssignFormRole: "Rol",
    adminsAssignFormSubmit: "Asignar rol",
    unknownUser: "Usuario desconocido",
    errorTryAgain: "Algo salió mal. Inténtalo de nuevo.",
    profileLoadFailed: "No se pudo cargar tu perfil.",
    profileUpdateFailed: "No se pudo guardar tu perfil.",
    uploadStartFailed: "No se pudo iniciar la subida.",
    passwordUpdateFailed: "No se pudo actualizar tu contraseña.",
    avatarUploadFailed: "No se pudo subir la foto.",
    avatarTypeInvalid: "Usa una foto JPG, PNG o WebP.",
    avatarTooLarge: "La foto es demasiado grande. El límite es de 5 MB.",
    twoFactorPromptTitle: "Protege tu cuenta de administrador",
    twoFactorPromptBody: "La verificación en dos pasos añade una segunda comprobación al iniciar sesión, de modo que una contraseña robada no basta para abrir esta consola. Se configura en un minuto aproximadamente.",
    twoFactorPromptTurnOn: "Activar la verificación en dos pasos",
    twoFactorPromptLater: "Recordármelo más tarde",
    adminsColTwoStep: "Dos pasos",
    adminsTwoStepOn: "Dos pasos activados",
    adminsTwoStepOff: "Dos pasos desactivados",
    adminsResetTwoStep: "Restablecer la verificación en dos pasos",
    adminsResetTwoStepTitle: "¿Restablecer la verificación en dos pasos?",
    adminsResetTwoStepBody: "Esto desactiva la verificación en dos pasos de este administrador. Iniciará sesión solo con su contraseña y deberá configurarla de nuevo desde su perfil.",
    adminsResetTwoStepReason: "Motivo (opcional)",
    adminsResetTwoStepConfirm: "Restablecer",
    adminsResetTwoStepDone: "Se restableció la verificación en dos pasos.",
    adminsResetTwoStepNotFound: "No se encontró a ese administrador.",
    adminsResetTwoStepNotAllowed: "No tienes permiso para restablecer la verificación en dos pasos de este administrador.",
    adminsResetTwoStepSelf: "No puedes restablecer tu propia verificación aquí. Usa tu perfil.",
    adminsResetTwoStepRateLimited: "Demasiados intentos. Inténtalo de nuevo en unos minutos.",
    adminsResetTwoStepFailed: "No se pudo restablecer la verificación en dos pasos.",
    twoFactorEnableFailed: "No se pudo iniciar la configuración de la verificación en dos pasos.",
    twoFactorVerifyFailed: "No se pudo verificar el código.",
    twoFactorDisableFailed: "No se pudo desactivar la verificación en dos pasos.",
    analyticsLoadFailed: "No se pudieron cargar las estadísticas.",
    ordersUnavailableTitle: "Los pedidos aún no están disponibles para las asociaciones",
    ordersUnavailableDesc: "Los pedidos de los anuncios de tu asociación aún no se pueden mostrar aquí.",
    yourAssociation: "Tu asociación",
    adminNotifTitle: "Notificaciones",
    adminNotifEmpty: "Nada requiere tu atención ahora mismo.",
    adminNotifMarkAllRead: "Marcar todo como leído",
    adminNotifLoadError: "No se pudieron cargar las notificaciones. Inténtalo de nuevo.",
    adminNotifUnread: "sin leer",
    adminNotifRefresh: "Actualizar",
    unknownOrganisation: "Organización desconocida",
    opportunityAmountInvalid: "Introduzca un importe válido con un máximo de 2 decimales (por ejemplo 1500.50). No puede ser negativo ni demasiado grande.",
    analyticsUnavailableTitle: "Las estadísticas aún no están disponibles",
    analyticsUnavailableDesc: "Estos gráficos aún no tienen fuente de datos, así que no se muestra ninguno.",
    evRegTitle: "Inscripción",
    evRegWhere: "¿Dónde se inscribe la gente?",
    evRegInApp: "En DiaspoPlug",
    evRegExternal: "En otro sitio web",
    evRegUrlLabel: "Sitio web de inscripción",
    evRegUrlPlaceholder: "https://example.com/register",
    evRegUrlHelp: "La gente verá un breve aviso de que sale de DiaspoPlug y luego la página se abrirá en una pestaña nueva.",
    evRegUrlInvalid: "Introduce una dirección web válida que empiece por http:// o https://.",
    evRegAlreadyOne: "{{count}} persona ya se inscribió aquí y conserva su inscripción.",
    evRegAlreadyOther: "{{count}} personas ya se inscribieron aquí y conservan su inscripción.",
    evRegFormTitle: "Formulario de inscripción",
    evRegFormHelp: "Las preguntas que la gente responde al inscribirse.",
    evRegDefaultBadge: "Predeterminado",
    evRegRequired: "Obligatorio",
    evRegRemove: "Quitar {{name}}",
    evRegMoveUp: "Subir {{name}}",
    evRegMoveDown: "Bajar {{name}}",
    evRegRestore: "Restaurar campos predeterminados",
    evRegAddDefaults: "Añadir campos predeterminados",
    evRegAddQuestion: "Añadir pregunta",
    evRegQuestion: "Pregunta",
    evRegQuestionPlaceholder: "p. ej. Requisitos alimentarios",
    evRegAnswerType: "Tipo de respuesta",
    evRegOptions: "Opciones",
    evRegOptionN: "Opción {{index}}",
    evRegAddOption: "Añadir opción",
    evRegRemoveOption: "Quitar la opción {{index}}",
    evRegExistingNote: "A quienes ya se inscribieron no se les harán las preguntas nuevas.",
    evRegEmptyForm: "Aún no hay preguntas.",
    evRegTypeText: "Texto corto",
    evRegTypeTextarea: "Texto largo",
    evRegTypeEmail: "Correo electrónico",
    evRegTypePhone: "Teléfono",
    evRegTypeNumber: "Número",
    evRegTypeDate: "Fecha",
    evRegTypeSelect: "Elección única",
    evRegTypeMultiselect: "Elección múltiple",
    evRegTypeCheckbox: "Casilla",
    evRegDefaultFullName: "Nombre completo",
    evRegDefaultEmail: "Correo electrónico",
    evRegDefaultPhone: "Número de teléfono",
    evRegDefaultJobTitle: "Cargo",
    evRegErrLabelRequired: "Escribe la pregunta.",
    evRegErrLabelTooLong: "La pregunta no puede superar los 150 caracteres.",
    evRegErrOptionsRequired: "Añade al menos una opción.",
    evRegErrOptionsTooMany: "Máximo 30 opciones.",
    evRegErrOptionTooLong: "Cada opción no puede superar los 80 caracteres.",
    evRegErrOptionsDuplicate: "Las opciones deben ser distintas entre sí.",
    evRegErrTooMany: "Un formulario puede tener como máximo 25 preguntas.",
    evRegErrForm: "Corrige primero las preguntas del formulario de inscripción.",
    evRegSaveFormFailed: "El evento se guardó, pero no se pudo guardar su formulario de inscripción: {{message}} Abre Editar para intentarlo de nuevo.",
    evRegViewAnswers: "Ver respuestas",
    evRegAnswersTitle: "Respuestas de la inscripción",
    evRegAnswersFor: "Respuestas de {{name}}",
    evRegNoAnswers: "No se registraron respuestas para esta inscripción.",
    evRegYes: "Sí",
    evRegNo: "No",
    evRegCsvQuantity: "Cantidad",
    evRegExportCsv: "Exportar CSV",
    evRegClose: "Cerrar",
    evRegNothingToExport: "Todavía no hay inscripciones que exportar.",
    evRegExportFailed: "No se pudieron exportar las inscripciones. Inténtalo de nuevo.",
    evRegColName: "Nombre",
    evRegColEmail: "Correo electrónico",
    evRegColRegistered: "Inscrito el",
    evRegColTicket: "Entrada",
    evRegColRegistration: "Inscripción",
    evRegColPayment: "Pago",
    evRegColCheckIn: "Registro de llegada",
    evRegLoadFailed: "No se pudieron cargar los ajustes de inscripción, así que no se pueden cambiar ahora. Cierra esta ventana y vuelve a abrir el evento para reintentar.",

    // Sidebar groups (merged menu) + Profile join policy
    navMenu: "Menú principal",
    openMenu: "Abrir el menú",
    navContent: "Contenido",
    navPeople: "Personas",
    navSupport: "Soporte",
    inviteOnlyOption: "Solo por invitación",
    paidSetOnPaymentTab: "De pago (se configura en la pestaña Pago)",
    // Set-password page (email + one-time code)
    setPasswordTitle: "Establece tu contraseña",
    setPasswordDescRequest: "Introduce tu dirección de correo electrónico y te enviaremos un código de un solo uso para establecer tu contraseña.",
    setPasswordDescReset: "Introduce el código que enviamos a {{email}} y elige tu contraseña.",
    setPasswordEmail: "Correo electrónico",
    setPasswordSendCode: "Enviarme un código",
    setPasswordSending: "Enviando…",
    setPasswordHaveCode: "Ya tengo un código",
    setPasswordCodeSent: "Si una cuenta de administrador usa este correo, hemos enviado un código.",
    setPasswordCode: "Código de un solo uso",
    setPasswordNewPassword: "Nueva contraseña",
    setPasswordConfirmPassword: "Confirmar nueva contraseña",
    setPasswordRules: "Al menos 12 caracteres, con una mayúscula, una minúscula, un número y un símbolo.",
    setPasswordShow: "Mostrar contraseña",
    setPasswordHide: "Ocultar contraseña",
    setPasswordSubmit: "Establecer contraseña",
    setPasswordSubmitting: "Guardando…",
    setPasswordResend: "Enviar un código nuevo",
    setPasswordDifferentEmail: "Usar otro correo electrónico",
    setPasswordBackToLogin: "Volver a iniciar sesión",
    setPasswordErrEmail: "Introduce una dirección de correo electrónico válida.",
    setPasswordErrCode: "Introduce el código de tu correo electrónico.",
    setPasswordErrTooShort: "La contraseña debe tener al menos 12 caracteres.",
    setPasswordErrTooLong: "La contraseña no puede tener más de 128 caracteres.",
    setPasswordErrUpper: "Añade al menos una letra mayúscula.",
    setPasswordErrLower: "Añade al menos una letra minúscula.",
    setPasswordErrNumber: "Añade al menos un número.",
    setPasswordErrSpecial: "Añade al menos un símbolo, por ejemplo ! o #.",
    setPasswordErrMismatch: "Las dos contraseñas no coinciden.",
    setPasswordErrInvalidCode: "Este código no es válido, ha caducado o ya se utilizó. Envía un código nuevo e inténtalo de nuevo.",
    setPasswordErrWeak: "Esa contraseña es demasiado común o apareció en una filtración de datos. Elige otra.",
    setPasswordErrGeneric: "No hemos podido establecer tu contraseña. Inténtalo de nuevo.",
    setPasswordErrSend: "No hemos podido enviar el código. Inténtalo de nuevo.",
    setPasswordSuccessTitle: "Contraseña establecida",
    setPasswordSuccessBody: "Tu contraseña se ha establecido. Inicia sesión con tu nueva contraseña.",
    adminSecCodeLabel: "Código de 6 dígitos",
    adminSecRetry: "Reintentar",
    adminSecCurrentPassword: "Contraseña actual",
    adminSecLoginTitle: "Verificación en dos pasos",
    adminSecLoginSubtitle: "Un paso más para terminar de iniciar sesión.",
    adminSecLoginEmailPrompt: "Hemos enviado un código a {{email}}",
    adminSecLoginTotpPrompt: "Introduce el código de 6 dígitos de tu aplicación de autenticación",
    adminSecLoginVerify: "Verificar e iniciar sesión",
    adminSecLoginVerifying: "Verificando…",
    adminSecLoginBack: "Volver a la contraseña",
    adminSecLoginResend: "Enviar un código nuevo",
    adminSecLoginResendIn: "Código nuevo en {{seconds}} s",
    adminSecLoginResent: "Un código nuevo está en camino.",
    adminSecErrorsGeneric: "Algo salió mal. Inténtalo de nuevo.",
    adminSecErrorsCodeFormat: "Introduce el código de 6 dígitos.",
    adminSecErrorsPasswordRequired: "Introduce tu contraseña actual.",
    adminSecErrorsProfileFailed: "No hemos podido guardar tus datos. Inténtalo de nuevo.",
    adminSecErrorsPasswordFailed: "No hemos podido cambiar tu contraseña. Inténtalo de nuevo.",
    adminSecErrorsADMIN_2FA_CODE_INVALID: "Ese código no es correcto. Compruébalo e inténtalo de nuevo.",
    adminSecErrorsADMIN_2FA_CODE_EXPIRED: "Este inicio de sesión ha caducado. Introduce tu contraseña de nuevo.",
    adminSecErrorsADMIN_2FA_TOO_MANY_ATTEMPTS: "Demasiados códigos incorrectos. Espera unos minutos e inicia sesión de nuevo.",
    adminSecErrorsADMIN_2FA_RESEND_COOLDOWN: "Espera un momento antes de pedir otro código.",
    adminSecErrorsADMIN_2FA_ALREADY_ENABLED: "La verificación en dos pasos ya está activa. Desactívala primero para cambiar el método.",
    adminSecErrorsADMIN_2FA_NOT_ENABLED: "La verificación en dos pasos no está activada.",
    adminSecErrorsADMIN_2FA_SETUP_NOT_STARTED: "La configuración no se ha iniciado o ha caducado. Empieza de nuevo.",
    adminSecErrorsADMIN_2FA_UNAVAILABLE: "La verificación en dos pasos no está disponible ahora. Inténtalo de nuevo en breve.",
    adminSecErrorsADMIN_PASSWORD_INCORRECT: "La contraseña actual no es correcta.",
    adminSecErrorsADMIN_PASSWORD_WEAK: "Esa contraseña es demasiado débil o común. Elige otra.",
    adminSecErrorsADMIN_PROFILE_INVALID: "Revisa tu nombre y teléfono. Usa un número internacional como +233201234567.",
    adminSecErrorsADMIN_RESET_CODE_INVALID: "Este código no es válido, ha caducado o ya se usó. Envía un código nuevo e inténtalo de nuevo.",
    adminSecErrorsADMIN_ACCOUNT_LOCKED: "Esta cuenta está bloqueada temporalmente tras demasiados intentos. Inténtalo más tarde.",
    adminSecErrorsRATE_LIMITED: "Demasiados intentos. Espera un minuto e inténtalo de nuevo.",
    adminSecPasswordChangedTitle: "Contraseña cambiada",
    adminSecPasswordChangedBody: "Inicia sesión de nuevo con tu nueva contraseña.",
    adminSecProfileNameTooLong: "Los nombres pueden tener 60 caracteres como máximo.",
    adminSecProfilePhoneFormat: "Introduce el teléfono en formato internacional, por ejemplo +233201234567.",
    adminSecProfileSavedNote: "Tu nombre y teléfono se guardan en tu cuenta de administrador. Los demás datos de esta página solo se quedan en este navegador.",
    adminSecTwoFactorTitle: "Autenticación de dos factores",
    adminSecTwoFactorDescription: "Pide un segundo código al iniciar sesión, así una contraseña robada no basta.",
    adminSecTwoFactorStatusLabel: "Método actual",
    adminSecTwoFactorMethodOff: "Desactivada",
    adminSecTwoFactorMethodApp: "Aplicación de autenticación",
    adminSecTwoFactorMethodEmail: "Códigos por correo",
    adminSecTwoFactorLoading: "Comprobando…",
    adminSecTwoFactorTurnOff: "Desactivar",
    adminSecTwoFactorUseApp: "Usar una aplicación de autenticación",
    adminSecTwoFactorSwitchToApp: "Cambiar a una aplicación de autenticación",
    adminSecTwoFactorAppExplain: "Una aplicación gratuita en tu teléfono (Google Authenticator, Authy, Microsoft Authenticator) muestra un código nuevo cada 30 segundos. Funciona sin cobertura.",
    adminSecTwoFactorUseEmail: "Usar códigos por correo",
    adminSecTwoFactorEmailExplain: "Enviamos un código de 6 dígitos a tu correo de administrador en cada inicio de sesión. Sencillo, pero necesitas tu bandeja de entrada.",
    adminSecTwoFactorAppTitle: "Configurar una aplicación de autenticación",
    adminSecTwoFactorAppSteps: "Escanea el código QR con tu aplicación y luego introduce el código de 6 dígitos que muestra.",
    adminSecTwoFactorPreparing: "Preparando tu código…",
    adminSecTwoFactorQrAlt: "Código QR para escanear con tu aplicación de autenticación",
    adminSecTwoFactorSecretHelp: "¿No puedes escanear? Introduce esta clave en tu aplicación.",
    adminSecTwoFactorSecretLabel: "Clave de configuración",
    adminSecTwoFactorCopy: "Copiar",
    adminSecTwoFactorCopied: "Copiado",
    adminSecTwoFactorCopyFailed: "No se pudo copiar. Selecciona la clave y cópiala a mano.",
    adminSecTwoFactorConfirmEnable: "Confirmar y activar",
    adminSecTwoFactorEnabledTitle: "El inicio de sesión de dos factores está activado",
    adminSecTwoFactorEnabledApp: "A partir de ahora necesitarás un código de tu aplicación de autenticación para iniciar sesión.",
    adminSecTwoFactorEnabledEmail: "A partir de ahora te enviaremos un código por correo en cada inicio de sesión.",
    adminSecTwoFactorDisabledTitle: "El inicio de sesión de dos factores está desactivado",
    adminSecTwoFactorDisabledBody: "Tu cuenta ahora solo está protegida por tu contraseña.",
    adminSecTwoFactorEmailTitle: "Activar códigos por correo",
    adminSecTwoFactorEmailSent: "Hemos enviado un código a {{email}}. Introdúcelo abajo.",
    adminSecTwoFactorEmailSending: "Enviando un código a tu correo…",
    adminSecTwoFactorDisableTitle: "Desactivar el inicio de sesión de dos factores",
    adminSecTwoFactorDisableAppHelp: "Introduce tu contraseña y el código actual de tu aplicación de autenticación.",
    adminSecTwoFactorDisableEmailHelp: "Introduce tu contraseña, pide un código por correo y luego introdúcelo.",
    adminSecTwoFactorSendCode: "Enviar código",
    setPasswordErrRateLimited: "Demasiados intentos. Espera un minuto e inténtalo de nuevo.",
  },
  it: {
    // Navigation
    dashboard: "Pannello di controllo",
    members: "Membri",
    posts: "Post",
    events: "Eventi",
    marketplace: "Mercato",
    orders: "Ordini",
    groups: "Gruppi",
    opportunities: "Opportunità",
    tickets: "Ticket di supporto",
    auditLogs: "Registro attività",
    settings: "Impostazioni",
    profile: "Profilo",
    logout: "Esci",
    analytics: "Analisi",
    associationProfile: "Profilo Associazione",
    supportTickets: "Segnalazioni e reclami",

    // Quick Actions
    quickActions: "Azioni rapide",
    newPost: "Post",
    newEvent: "Evento",
    newOpportunity: "Opportunità",
    newListing: "Annuncio",

    // Settings
    settingsTitle: "Impostazioni",
    settingsSubtitle: "Gestisci le tue preferenze e impostazioni account",
    languageAppearance: "Lingua e Aspetto",
    languageAppearanceDesc: "Controlla la lingua e il tema della tua dashboard.",
    language: "Lingua",
    theme: "Tema",
    notifications: "Notifiche",
    notificationsDesc: "Gestisci le preferenze di notifica.",
    emailNotifications: "Notifiche email",
    pushNotifications: "Notifiche push",
    smsNotifications: "Notifiche SMS",
    accessibility: "Accessibilità",
    accessibilityDesc: "Impostazioni di accessibilità per migliorare l'usabilità.",
    fontSize: "Dimensione carattere",
    highContrastMode: "Modalità alto contrasto",
    screenReaderSupport: "Supporto screen reader",
    securityPrivacy: "Sicurezza e Privacy",
    securityPrivacyDesc: "Gestisci le impostazioni di sicurezza dell'account.",
    changePassword: "Cambia password",
    twoFactorAuth: "Autenticazione a due fattori",
    sessionTimeout: "Timeout sessione",
    idleTitle: "Sei ancora lì?",
    idleBodyOne: "Verrai disconnesso tra {{count}} secondo per inattività.",
    idleBodyOther: "Verrai disconnesso tra {{count}} secondi per inattività.",
    idleStay: "Resta connesso",
    idleSignedOutTitle: "Disconnesso",
    idleSignedOutBody: "Sei stato disconnesso dopo un periodo di inattività. Accedi di nuovo per continuare.",
    sessionEndedTitle: "Sessione terminata",
    sessionEndedBody: "Non è stato possibile prolungare la sessione. Accedi di nuovo.",
    saveSettings: "Salva impostazioni",
    cancel: "Annulla",
    settingsSaved: "Impostazioni salvate con successo",

    // Common
    save: "Salva",
    search: "Cerca",
    filter: "Filtra",
    create: "Crea",
    edit: "Modifica",
    delete: "Elimina",
    view: "Visualizza",
    confirm: "Conferma",
    loading: "Caricamento...",
    refresh: "Aggiorna",
    viewAll: "Vedi tutto",
    saveChanges: "Salva modifiche",
    actions: "Azioni",
    status: "Stato",
    type: "Tipo",
    time: "Ora",
    name: "Nome",
    role: "Ruolo",
    phone: "Telefono",
    all: "Tutti",
    active: "Attivo",
    inactive: "Inattivo",
    pending: "In attesa",
    suspended: "Sospeso",
    rejected: "Rifiutato",
    remove: "Rimuovi",
    add: "Aggiungi",
    update: "Aggiorna",
    success: "Successo",
    error: "Errore",
    warning: "Avviso",
    info: "Info",
    clearFilters: "Pulisci filtri",
    sortBy: "Ordina per",
    ascending: "Crescente",
    descending: "Decrescente",
    newest: "Più recenti",
    oldest: "Più vecchi",

    // Dashboard
    welcomeBack: "Bentornato",
    totalMembers: "Membri totali",
    activeMembers: "Membri attivi (30g)",
    activePosts: "Post (30g)",
    activeOpportunities: "Opportunità attive",
    upcomingEvents: "Eventi in programma",
    activeListings: "Annunci attivi",
    totalOrders: "Ordini (30g)",
    revenue: "Ricavi (30g)",
    recentActivity: "Attività recente",
    last7Days: "Ultimi 7 giorni",
    last30Days: "Ultimi 30 giorni",
    last90Days: "Ultimi 90 giorni",
    lastYear: "Ultimo anno",
    engagementTrend: "Trend di coinvolgimento",
    comments: "Commenti",
    likes: "Mi piace",

    // Activity Feed
    newMemberJoined: "Nuovo membro iscritto",
    newPostPublished: "Nuovo post pubblicato",
    newOrderReceived: "Nuovo ordine ricevuto",
    eventRegistration: "Registrazione evento",
    membershipPending: "Iscrizione in attesa",

    // Profile
    associationProfileSettings: "Profilo e Impostazioni Associazione",
    associationProfileSubtitle: "Gestisci l'identità, la privacy, la monetizzazione e il branding della tua associazione.",
    basicInfo: "Info di base",
    contactInfo: "Contatti",
    membership: "Iscrizione",
    payment: "Pagamento",
    communities: "Comunità",
    admins: "Admin",
    associationIdentity: "Identità Associazione",
    associationName: "Nome Associazione",
    associationType: "Tipo di Associazione",
    privacyType: "Tipo di Privacy",
    description: "Descrizione",
    logo: "Logo",
    bannerImage: "Immagine banner",
    uploadLogo: "Carica logo",
    uploadBanner: "Carica banner",
    primaryContactDetails: "Dettagli contatto principale",
    contactEmail: "Email di contatto",
    contactPhone: "Telefono di contatto",
    website: "Sito web",
    address: "Indirizzo / Posizione",
    countriesServed: "Paesi serviti",
    memberPolicies: "Politiche membri",
    joinPolicy: "Politica di adesione",
    whoCanPost: "Chi può pubblicare",
    paidAssociation: "Associazione a pagamento",
    paymentType: "Tipo di pagamento",
    paymentAmount: "Importo pagamento",
    linkedCommunities: "Comunità collegate",
    adminAssignments: "Assegnazioni admin",
    manageAdmins: "Gestisci admin",
    assignNewAdmin: "Assegna nuovo admin",
    linkCommunities: "Collega comunità",
    communityName: "Nome comunità",
    unlink: "Scollega",
    linkRequestSent: "Richiesta inviata: in attesa dell'approvazione della comunità",
    linkRequestLinked: "Collegata",
    linkFailed: "Impossibile collegare la comunità",
    outgoingLinkRequests: "Richieste di collegamento inviate",
    outgoingLinkRequestsDesc: "Richieste inviate da questa associazione per essere collegata a una comunità.",
    noOutgoingLinkRequests: "Ancora nessuna richiesta di collegamento.",
    linkRequestStatusPending: "In attesa",
    linkRequestStatusApproved: "Approvata",
    linkRequestStatusDeclined: "Rifiutata",
    withdrawRequest: "Ritira richiesta",
    withdrawRequestAria: "Ritira la richiesta di collegamento a {name}",
    linkRequestWithdrawn: "Richiesta ritirata",
    withdrawFailed: "Impossibile ritirare la richiesta",
    linkRequestsLoadError: "Impossibile caricare le richieste di collegamento.",
    unknownCommunity: "Comunità sconosciuta",
    requestedOn: "Richiesto il {date}",
    linkRequestsRetry: "Riprova",
    linkCommunityTitle: "Collega una community",
    linkCommunityHelp: "Puoi inviare la richiesta solo alle community pubbliche. Gli amministratori della community approvano il collegamento.",
    communityPickerLabel: "Community",
    communityPickerPlaceholder: "Cerca community pubbliche per nome",
    pickerMinChars: "Digita almeno {count} caratteri per cercare.",
    pickerSearching: "Ricerca in corso…",
    communityPickerNoResults: "Nessuna community pubblica corrisponde. Prova con un altro nome.",
    pickerError: "La ricerca non è disponibile al momento. Riprova tra poco.",
    communityPickerResultsOne: "{count} community trovata",
    communityPickerResultsOther: "{count} community trovate",
    pickerSelected: "Selezionata: {name}",
    pickerClear: "Cancella selezione",
    communityAlreadyLinked: "Già collegata",
    communityRequestPending: "Richiesta in attesa",
    communityMembersCount: "{count} membri",
    sendLinkRequest: "Invia richiesta di collegamento",
    sendingLinkRequest: "Invio in corso…",
    pageLoadFailed: "Impossibile caricare questa pagina",
    pageLoadFailedHint: "L'app potrebbe essere stata aggiornata mentre era aperta. Ricarica per ottenere la versione più recente.",
    reloadPage: "Ricarica",
    personPickerLabel: "Trova una persona",
    personPickerPlaceholder: "Cerca per nome o @nomeutente",
    personPickerNoResults: "Nessuna persona trovata. Prova con un altro nome o @nomeutente.",
    personPickerResultsOne: "{count} persona trovata",
    personPickerResultsOther: "{count} persone trovate",
    invitePersonLabel: "Invita una persona",
    inviteSentTitle: "Invito inviato",
    inviteSentDesc: "{name} è stato invitato a unirsi.",
    inviteAlreadyMemberTitle: "Già membro",
    inviteAlreadyMemberDesc: "{name} è già membro, quindi non è stato inviato alcun invito.",
    inviteAlreadyRequestedTitle: "Ha già chiesto di unirsi",
    inviteAlreadyRequestedDesc: "{name} ha una richiesta di adesione in attesa. Controllala in In attesa.",
    inviteFailed: "Impossibile inviare l’invito",
    groupInviteDescription: "Cerca una persona per nome o @nomeutente. Apparirà nella scheda Inviti finché non accetta.",
    assignAdminMemberHint: "Solo i membri attuali di questa associazione possono diventare amministratori o moderatori.",
    assignAdminFailed: "Impossibile assegnare l’amministratore",
    roleChangeRefusedTitle: "Cambio di ruolo non ancora consentito",
    roleChangeRefusedDesc: "Il server non accetta ancora cambi di ruolo da questa console. Non è stato modificato nulla. Per ora chiedi a un amministratore della piattaforma di effettuare la modifica.",
    removeAdminFailed: "Impossibile rimuovere l’amministratore",
    applicantsSearchPlaceholder: "Cerca candidati per nome",
    analyticsNotAvailable: "Non disponibile",
    analyticsThisPeriod: "+{count} in questo periodo",
    trendMembers: "Membri",
    seriesNotAvailable: "{series}: non disponibile",
    memberTrendNoData: "La crescita dei membri non è disponibile al momento.",
    chartLegend: "Legenda del grafico",
    primaryAdmin: "Admin principale",
    admin: "Admin",
    subscriptionPeriod: "Periodo abbonamento",
    paymentCurrency: "Valuta pagamento",
    oneTime: "Una tantum",
    subscription: "Abbonamento",
    monthly: "Mensile",
    quarterly: "Trimestrale",
    yearly: "Annuale",
    openAnyone: "Aperto a tutti",
    approvalRequired: "Approvazione richiesta",
    adminsOnly: "Solo admin",
    publicType: "Pubblico",
    privateType: "Privato",

    // Members
    membersTitle: "Membri",
    membersSubtitle: "Gestisci i membri della tua associazione",
    inviteMember: "Invita membro",
    totalMembersCount: "Membri totali",
    pendingApprovals: "Approvazioni in attesa",
    activeThisMonth: "Attivi questo mese",
    memberSince: "Membro dal",
    member: "Membro",
    subAdmin: "Sub-admin",
    viewProfile: "Vedi profilo",
    changeRole: "Cambia ruolo",
    removeMember: "Rimuovi membro",
    noMembersYet: "Nessun membro ancora",
    inviteFirstMembers: "Invita i tuoi primi membri",
    searchByNamePhoneEmail: "Cerca per nome, telefono o email",
    membershipStatus: "Stato iscrizione",
    paymentStatus: "Stato pagamento",
    allStatus: "Tutti gli stati",
    allPayment: "Tutti i pagamenti",
    allRoles: "Tutti i ruoli",
    paidStatus: "Pagato",
    unpaidStatus: "Non pagato",
    expiredStatus: "Scaduto",
    subscriptionActive: "Abbonamento attivo",
    subscriptionFailed: "Abbonamento fallito",
    pendingApproval: "In attesa di approvazione",
    leftAssociation: "Ha lasciato l'associazione",
    nameAZ: "Nome (A-Z)",
    nameZA: "Nome (Z-A)",
    joinDateNewest: "Data iscrizione (più recente)",
    joinDateOldest: "Data iscrizione (più vecchia)",
    joinDate: "Data iscrizione",

    // Posts
    postsTitle: "Post",
    postsSubtitle: "Crea e gestisci i post dell'associazione",
    createPost: "Nuovo post",
    publishedPosts: "Pubblicati",
    draftPosts: "Bozze",
    scheduledPosts: "Programmati",
    published: "Pubblicato",
    draft: "Bozza",
    scheduled: "Programmato",
    allMedia: "Tutti i media",
    text: "Testo",
    image: "Immagine",
    video: "Video",
    allVisibility: "Tutti",
    membersOnly: "Solo membri",
    public: "Pubblico",
    postActions: "Azioni post",
    drafts: "Bozze",
    pinned: "Fissati",
    filters: "Filtri",
    mediaType: "Tipo media",
    visibility: "Visibilità",
    pickDateRange: "Seleziona intervallo date",
    clearAllFilters: "Pulisci tutti i filtri",
    archived: "Archiviato",
    removed: "Rimosso",
    link: "Link",
    noPostsYet: "Nessun post ancora",
    createFirstPost: "Crea il tuo primo post",
    selectAll: "Seleziona tutto",
    select: "Seleziona",
    titleExcerpt: "Titolo / Estratto",
    media: "Media",
    author: "Autore",
    engagement: "Coinvolgimento",
    publishedAt: "Pubblicato il",
    schedule: "Programma",
    unpin: "Togli fissaggio",
    pinToTop: "Fissa in alto",

    // Opportunities
    noOpportunitiesYet: "Nessuna opportunità ancora",
    createFirstOpportunity: "Crea la tua prima opportunità",
    opportunityActions: "Azioni opportunità",
    closed: "Chiuso",
    openDetails: "Apri dettagli",
    closeApplications: "Chiudi candidature",
    viewApplicants: "Vedi candidati",
    applicants: "Candidati",
    deadline: "Scadenza",
    open: "Aperto",
    other: "Altro",
    quickTips: "Suggerimenti rapidi",
    tipScreeningQuestions: "Aggiungi domande di screening per filtrare meglio i candidati",
    tipDeadline: "Imposta una scadenza chiara per le candidature",
    tipCVUploads: "Richiedi il caricamento del CV per ruoli professionali",

    // Dashboard extras
    vsLastMonth: "vs mese scorso",

    // Modal translations
    editEventLabel: "Modifica evento",
    basicInformation: "Informazioni di base",
    scheduleLocation: "Programma e posizione",
    ticketingCapacity: "Biglietteria e capacità",
    visibilitySettings: "Impostazioni visibilità",
    eventTitle: "Titolo evento",
    enterEventTitle: "Inserisci titolo evento",
    eventDescription: "Descrizione evento",
    enterEventDescription: "Inserisci descrizione evento",
    bannerImageLabel: "Immagine banner",
    clickToUpload: "Clicca per caricare",
    dragAndDrop: "o trascina e rilascia",
    imageFormat: "PNG, JPG o GIF (max. 5MB)",
    eventDate: "Data evento",
    pickDate: "Scegli data",
    startTime: "Ora inizio",
    endTime: "Ora fine",
    eventTypeLabel: "Tipo evento",
    inPerson: "Di persona",
    virtual: "Virtuale",
    location: "Posizione",
    enterVenueAddress: "Inserisci indirizzo sede",
    eventLocationLegend: "Luogo dell'evento",
    eventVenue: "Nome della sede",
    eventVenuePh: "es. Municipio",
    eventAddress: "Indirizzo",
    eventAddressPh: "Via e numero",
    eventCity: "Città",
    eventCityPh: "es. Accra",
    eventCountry: "Paese",
    eventCountryPh: "es. Ghana",
    eventLocationRequired: "Questo campo è obbligatorio.",
    eventLocationTooLong: "Troppo lungo (massimo 200 caratteri).",
    coverNoImage: "Nessuna immagine di copertina",
    coverTypeError: "Usa un'immagine PNG, JPG, WebP o GIF.",
    coverSizeError: "L'immagine deve essere di 5 MB o meno.",
    virtualLinkLabel: "Link virtuale",
    addVirtualLink: "Aggiungi link meeting",
    isPaidEvent: "Evento a pagamento",
    enableTicketPrice: "Attiva prezzo biglietto",
    currency: "Valuta",
    ticketPrice: "Prezzo biglietto",
    limitParticipants: "Limita partecipanti",
    setMaxAttendees: "Imposta numero massimo partecipanti",
    maxParticipants: "Max partecipanti",
    publishEventNow: "Pubblica evento ora",
    makeEventVisible: "Rendi visibile l'evento",
    sendNotification: "Invia notifica",
    notifyAllMembers: "Notifica tutti i membri",
    allowCommentsLabel: "Consenti commenti",
    letMembersComment: "Permetti ai membri di commentare",
    back: "Indietro",
    next: "Avanti",

    // Delete modal
    deleteEventTitle: "Elimina evento",
    deleteEventConfirm: "Sei sicuro di voler eliminare questo evento?",
    allRegistrationsLost: "Tutte le registrazioni andranno perse",
    eventRemovedFromFeeds: "L'evento sarà rimosso dai feed",

    // Post modal
    editPost: "Modifica post",
    draftSavedAt: "Bozza salvata alle",
    content: "Contenuto",
    options: "Opzioni",
    moderation: "Moderazione",
    title: "Titolo",
    titlePlaceholder: "Inserisci un titolo...",
    body: "Corpo",
    bodyPlaceholder: "Scrivi il contenuto del post...",
    tags: "Tag",
    addTag: "Aggiungi tag",
    membersLimitVisibility: "Limita visibilità ai membri",
    allowComments: "Consenti commenti",
    letMembersCommentPost: "Permetti ai membri di commentare il post",
    uploadImagesVideo: "Carica immagini o video",
    maxMediaSize: "Max 10MB per file",
    uploadImages: "Carica immagini",
    uploadVideo: "Carica video",
    accessibilityRequirement: "Requisito accessibilità",
    accessibilityNote: "Aggiungi testo alternativo per le immagini",
    pinToTopLabel: "Fissa in alto",
    pinToTopNote: "Questo post apparirà sempre in cima al feed",
    allowReactions: "Consenti reazioni",
    letMembersReact: "Permetti ai membri di reagire",
    notifyMembersLabel: "Notifica membri",
    notifyMembersNote: "Invia notifica quando pubblicato",
    schedulePublish: "Programma pubblicazione",
    setScheduleOptional: "Imposta data/ora per pubblicazione automatica (opzionale)",
    autoPublishNote: "Sarà pubblicato automaticamente all'ora programmata",
    requireReview: "Richiedi revisione",
    requireReviewNote: "Il post richiederà approvazione admin prima della pubblicazione",
    contentWarning: "Avviso contenuto",
    contentWarningNone: "Nessuno",
    contentWarningSensitive: "Contenuto sensibile",
    contentWarningAge: "Limitazione età",
    contentWarningNote: "Aggiungi un avviso per contenuti sensibili",
    preview: "Anteprima",
    saveDraft: "Salva bozza",
    composerInsertHashtag: "Inserisci un hashtag",
    composerHashtagSuggestions: "Suggerimenti hashtag",
    composerMentionSuggestions: "Suggerimenti di menzione",
    composerSearching: "Ricerca in corso…",
    composerPlaceholder: "Scrivi il tuo post... Digita @ per menzionare un utente, una comunità o un'associazione, oppure # per aggiungere un hashtag.",
    composerDraftRestored: "Bozza ripristinata",
    composerDraftRestoredDesc: "Abbiamo ripristinato il tuo testo non pubblicato da questo browser.",
    composerDiscardDraft: "Scarta bozza",
    composerDraftSaved: "Bozza salvata",
    composerDraftSavedDesc: "Conservata solo in questo browser. Viene eliminata quando esci.",
    composerDraftDiscarded: "Bozza scartata",
    composerAttachmentsNotSaved: "Gli allegati non vengono conservati nelle bozze.",
    composerOppHint: "Sembra che tu stia condividendo un'opportunità. Aggiungi i dettagli così i membri potranno trovarla e candidarsi.",
    composerOppAddDetails: "Aggiungi dettagli",
    composerOppNotNow: "Non ora",
    composerOppToolbar: "Aggiungi lavoro o opportunità",
    composerOppAttached: "Opportunità allegata",
    composerOppEdit: "Modifica dettagli",
    composerOppRemove: "Rimuovi opportunità",
    composerOppBadge: "Opportunità",
    composerOppBadgeLink: "Vedi in Opportunità",
    composerOppDlgTitle: "Dettagli dell'opportunità",
    composerOppDlgDesc: "Questi dettagli creano un annuncio che le persone possono trovare e a cui possono candidarsi. Le candidature si esaminano in Opportunità.",
    composerOppFTitle: "Titolo",
    composerOppFDescription: "Descrizione",
    composerOppFType: "Tipo",
    composerOppFAudience: "Chi può vederla",
    composerOppAudPublic: "Tutti",
    composerOppAudMembers: "Solo membri",
    composerOppFApply: "Come candidarsi",
    composerOppApplyForm: "Candidarsi sulla piattaforma",
    composerOppApplyLink: "Link esterno",
    composerOppApplyEmail: "Via e-mail",
    composerOppFLink: "Link per candidarsi",
    composerOppFEmail: "E-mail per le candidature",
    composerOppFLocation: "Luogo",
    composerOppFDelivery: "Modalità di lavoro",
    composerOppFCommitment: "Impegno",
    composerOppNotSet: "Non specificato",
    composerOppFPayMin: "Compenso da",
    composerOppFPayMax: "Compenso fino a",
    composerOppFCurrency: "Valuta",
    composerOppFDeadline: "Scadenza",
    composerOppPayHint: "Inserisci gli importi come numeri normali, ad es. 2500.50.",
    composerOppSave: "Salva dettagli",
    composerOppCancel: "Annulla",
    composerOppErrTitle: "Inserisci un titolo (max 200 caratteri).",
    composerOppErrDescription: "Inserisci una descrizione.",
    composerOppErrLink: "Inserisci un link valido che inizi con https://",
    composerOppErrEmail: "Inserisci un indirizzo e-mail valido.",
    composerOppErrPay: "Inserisci il compenso come numero, ad es. 2500 o 2500.50.",
    composerOppErrPayRange: "Il compenso minimo non può superare il massimo.",
    composerOppErrDeadline: "La scadenza non può essere nel passato.",
    composerOppErrOwnerMismatch: "Questa opportunità non appartiene all'account con cui pubblichi. Non è stato pubblicato nulla.",
    composerOppErrFailed: "Non è stato possibile pubblicare il post e l'opportunità. Non è stato pubblicato nulla. Riprova.",
    composerOppErrRateLimited: "Stai pubblicando troppo in fretta. Attendi un momento e riprova.",
    composerOppPostedTitle: "Post e opportunità pubblicati",
    composerOppPostedDesc: "Le candidature appariranno in Opportunità.",
    composerOppType_EMPLOYMENT: "Impiego",
    composerOppType_INTERNSHIP: "Tirocinio",
    composerOppType_CONTRACT: "Contratto",
    composerOppType_VOLUNTEER: "Volontariato",
    composerOppType_SCHOLARSHIP: "Borsa di studio",
    composerOppType_GRANT: "Sovvenzione",
    composerOppType_FELLOWSHIP: "Fellowship",
    composerOppType_PROGRAM: "Programma",
    composerOppType_INVESTMENT: "Investimento",
    composerOppType_INITIATIVE: "Iniziativa",
    composerOppDel_REMOTE: "Da remoto",
    composerOppDel_IN_PERSON: "In presenza",
    composerOppDel_HYBRID: "Ibrido",
    composerOppDel_ONLINE: "Online",
    composerOppCom_FULL_TIME: "Tempo pieno",
    composerOppCom_PART_TIME: "Part-time",
    composerOppCom_CONTRACT: "A contratto",
    composerOppCom_ONE_TIME: "Una tantum",
    composerOppCom_FLEXIBLE: "Flessibile",
    composerOppCom_PROJECT_BASED: "Per progetto",
    composerOppCom_ONGOING: "Continuativo",
    titleRequired: "Titolo richiesto",
    titleRequiredDesc: "Inserisci un titolo per il post",
    contentRequired: "Contenuto richiesto",
    contentRequiredDesc: "Inserisci contenuto per il post",

    // Delete post modal
    deletePost: "Elimina post",
    deletePostConfirm: "Sei sicuro di voler eliminare questo post?",
    commentsReactionsRemoved: "Tutti i commenti e le reazioni saranno rimossi",
    auditRecordKept: "Un record di audit sarà conservato",

    // Member modals
    inviteVia: "Invita tramite",
    emailAddress: "Indirizzo email",
    phoneNumber: "Numero di telefono",
    shareableLink: "Link condivisibile",
    joinLink: "Link di iscrizione",
    shareLinkNote: "Condividi questo link per permettere l'iscrizione",
    sendInvite: "Invia invito",
    sending: "Invio in corso...",
    invitationSent: "Invito inviato",
    inviteSentTo: "Invito inviato a",
    selectRole: "Seleziona ruolo",
    roleUpdated: "Ruolo aggiornato",
    roleChangedTo: "Ruolo cambiato in",
    updateRole: "Aggiorna ruolo",
    updating: "Aggiornamento...",
    promotingToAdmin: "Promuovendo ad admin",
    demotingAdmin: "Declassando admin",
    removeConfirm: "Conferma rimozione",
    loseAccessImmediately: "Perderà l'accesso immediatamente",
    removingAdminWarning: "Stai rimuovendo un admin",
    activeSubscriptionWarning: "Ha un abbonamento attivo che sarà cancellato",
    memberRemoved: "Membro rimosso",
    memberRemovedDesc: "Il membro è stato rimosso con successo",
    removing: "Rimozione...",

    // Events page
    eventsTitle: "Eventi",
    eventsSubtitle: "Crea e gestisci gli eventi dell'associazione",
    createEvent: "Crea evento",
    upcomingEventsCount: "Eventi in programma",
    totalRegistrations: "Registrazioni totali",
    ticketRevenue: "Ricavi biglietti",
    avgAttendance: "Partecipazione media",
    allTypes: "Tutti i tipi",
    free: "Gratuito",
    paid: "A pagamento",
    viewDetails: "Vedi dettagli",
    editEvent: "Modifica evento",
    manageRegistrations: "Gestisci registrazioni",
    unpublish: "Annulla pubblicazione",
    publish: "Pubblica",
    deleteEvent: "Elimina evento",
    registered: "Registrati",
    virtualEvent: "Evento virtuale",

    // Opportunities page
    opportunitiesTitle: "Opportunità",
    opportunitiesSubtitle: "Gestisci offerte di lavoro, ruoli di volontariato e opportunità di finanziamento",
    createOpportunity: "Nuova opportunità",
    openOpportunities: "Aperte",
    totalApplicants: "Candidati totali",
    shortlisted: "Selezionati",
    job: "Lavoro",
    volunteer: "Volontariato",
    training: "Formazione",
    funding: "Finanziamento",
    scholarship: "Borsa di studio",

    // Marketplace
    marketplaceTitle: "Mercato",
    marketplaceSubtitle: "Gestisci prodotti e servizi della tua associazione",
    addProductService: "Aggiungi prodotto/servizio",
    lowStockItems: "Articoli in esaurimento",
    product: "Prodotto",
    service: "Servizio",

    // Orders

    // Groups
    groupsTitle: "Gruppi",
    groupsSubtitle: "Gestisci i gruppi chat dell'associazione",
    createGroup: "Crea gruppo",
    activeGroups: "Gruppi attivi",
    totalGroupMembers: "Membri totali",

    // Tickets
    ticketsTitle: "Segnalazioni e reclami",
    ticketsSubtitle: "Gestisci le richieste di supporto dei membri",
    createTicket: "Crea ticket",
    openTickets: "Ticket aperti",
    resolvedTickets: "Risolti",
    avgResponseTime: "Tempo risposta medio",

    // Audit Logs
    auditLogsTitle: "Registro attività",
    auditLogsSubtitle: "Visualizza tutte le azioni utente e admin nella tua associazione",
    exportLogs: "Esporta log",
    totalActions: "Azioni totali",
    todayActions: "Oggi",
    thisWeekActions: "Questa settimana",

    // Analytics
    analyticsTitle: "Analisi e Report",
    analyticsSubtitle: "Visualizza analisi complete per la tua associazione",
    exportReport: "Esporta report",
    dateRange: "Intervallo date",
    today: "Oggi",
    thisWeek: "Questa settimana",
    thisMonth: "Questo mese",
    thisQuarter: "Questo trimestre",
    thisYear: "Quest'anno",
    customRange: "Intervallo personalizzato",

    // Login
    adminLogin: "Accesso Admin",
    loginSubtitle: "Accedi per gestire la tua dashboard admin",
    email: "Email",
    password: "Password",
    rememberMe: "Ricordami",
    forgotPassword: "Password dimenticata?",
    login: "Accedi",
    loggingIn: "Accesso in corso...",
    sendResetLink: "Invia link di reset",

    // Themes
    lightMode: "Modalità chiara",
    darkMode: "Modalità scura",
    systemDefault: "Predefinito sistema",

    // Font sizes
    small: "Piccolo",
    medium: "Medio",
    large: "Grande",
    extraLarge: "Extra grande",

    // Time periods
    minutes15: "15 minuti",
    minutes30: "30 minuti",
    hour1: "1 ora",
    hours4: "4 ore",
    never: "Mai",

    // Association Admin
    associationAdmin: "Admin Associazione",
    switchAssociation: "Cambia associazione",

    // Orders page
    refundedStatus: "Rimborsato",
    fulfilledStatus: "Evaso",
    cancelledStatus: "Annullato",

    // Tickets page
    ticketId: "ID Ticket",
    user: "Utente",
    category: "Categoria",
    subject: "Oggetto",
    priority: "Priorità",
    assignedTo: "Assegnato a",
    created: "Creato",
    totalTickets: "Ticket totali",
    inProgress: "In corso",
    resolved: "Risolto",
    hideAnalytics: "Nascondi analisi",
    showAnalytics: "Mostra analisi",
    searchByIdUserSubject: "Cerca per ID, utente o oggetto",
    allPriority: "Tutte le priorità",
    allCategories: "Tutte le categorie",
    low: "Bassa",
    high: "Alta",
    urgent: "Urgente",
    technical: "Tecnico",
    billing: "Fatturazione",
    productInquiry: "Richiesta prodotto",
    general: "Generale",
    unassigned: "Non assegnato",
    assignTo: "Assegna a",
    changeStatus: "Cambia stato",
    addReply: "Aggiungi risposta",
    closeTicket: "Chiudi ticket",
    noTicketsYet: "Nessun ticket ancora",

    // Groups page
    privacy: "Privacy",
    privateGroup: "Gruppo privato",
    publicGroup: "Gruppo pubblico",
    createdOn: "Creato il",
    editGroup: "Modifica gruppo",
    deleteGroup: "Elimina gruppo",
    manageMembers: "Gestisci membri",
    inviteLink: "Link invito",

    // Marketplace translations
    featured: "In evidenza",
    unlimited: "Illimitato",
    outOfStock: "Esaurito",
    inStock: "Disponibile",
    editListing: "Modifica annuncio",
    deleteListing: "Elimina annuncio",
    unpublishListing: "Annulla pubblicazione",
    publishListing: "Pubblica annuncio",
    addListing: "Aggiungi annuncio",
    basicInformationStep: "Informazioni di base",
    pricingInventory: "Prezzi e inventario",
    visibilityOptions: "Opzioni visibilità",
    enterProductServiceName: "Inserisci nome prodotto/servizio",
    enterDetailedDescription: "Inserisci descrizione dettagliata",
    selectCategory: "Seleziona categoria",
    typeAndPressEnter: "Scrivi e premi invio",
    mainImageRequired: "Immagine principale (richiesta)",
    clickUploadOrDrag: "Clicca o trascina per caricare",
    unlimitedInventory: "Inventario illimitato",
    noStockLimit: "Nessun limite di stock",
    inventoryQuantity: "Quantità inventario",
    quantityAvailable: "Quantità disponibile",
    allowPreorders: "Consenti preordini",
    acceptOrdersBeforeStock: "Accetta ordini prima della disponibilità",
    publishNow: "Pubblica ora",
    makeListingVisible: "Rendi visibile l'annuncio",
    allowReviews: "Consenti recensioni",
    letCustomersReview: "Permetti ai clienti di recensire",
    featuredListing: "Annuncio in evidenza",
    highlightListing: "Evidenzia l'annuncio",
    saveDraftListing: "Salva bozza",
    saveAndPublish: "Salva e pubblica",
    listingDetails: "Dettagli annuncio",
    unlimitedStock: "Stock illimitato",
    overview: "Panoramica",
    reviews: "Recensioni",
    statistics: "Statistiche",
    views: "Visualizzazioni",
    noReviewsYet: "Nessuna recensione ancora",
    reviewsDisabled: "Recensioni disabilitate",

    // Order/Marketplace modals
    deleteListingTitle: "Elimina annuncio",
    deleteListingConfirm: "Sei sicuro di voler eliminare questo annuncio?",
    ordersWillRemain: "Gli ordini esistenti rimarranno nel sistema",

    // Ticket modals
    createSupportTicket: "Crea ticket di supporto",
    userName: "Nome utente",
    enterUserName: "Inserisci nome utente",
    enterUserEmail: "Inserisci email utente",
    briefSummary: "Breve riepilogo",
    detailedExplanation: "Spiegazione dettagliata",
    attachments: "Allegati",
    addFiles: "Aggiungi file",
    ticketCreated: "Ticket creato",
    ticketCreatedDesc: "Il ticket è stato creato con successo",
    validationError: "Errore di validazione",
    fillRequiredFields: "Compila tutti i campi richiesti",
    ticketDetails: "Dettagli ticket",
    lastUpdated: "Ultimo aggiornamento",
    issueDescription: "Descrizione problema",
    assign: "Assegna",
    notifyUser: "Notifica utente",
    noCommentsYet: "Nessun commento ancora",
    writeComment: "Scrivi un commento...",
    internalNote: "Nota interna",
    internalNoteNotVisible: "Non visibile all'utente",
    commentAdded: "Commento aggiunto",
    internalNoteAdded: "Nota interna aggiunta",
    commentSentToUser: "Commento inviato all'utente",
    userNotifiedDesc: "L'utente è stato notificato",
    assignTicket: "Assegna ticket",
    selectAdmin: "Seleziona admin",
    noteOptional: "Nota (opzionale)",
    noteToAdmin: "Nota all'admin",
    ticketAssigned: "Ticket assegnato",
    ticketAssignedTo: "Ticket assegnato a",
    updateStatusTitle: "Aggiorna stato",
    selectStatus: "Seleziona stato",
    statusUpdated: "Stato aggiornato",
    statusUpdatedTo: "Stato aggiornato a",
    closeTicketTitle: "Chiudi ticket",
    closeTicketConfirm: "Sei sicuro di voler chiudere questo ticket?",
    ticketClosed: "Ticket chiuso",
    ticketClosedDesc: "Il ticket è stato chiuso con successo",

    // Card labels
    applicantsLabel: "Candidati",
    noOpportunitiesYetDesc: "Crea la tua prima opportunità per iniziare",

    // PostsCardView
    noPostsYetDesc: "Nessun post ancora",
    createFirstPostToEngage: "Crea il tuo primo post per coinvolgere i membri",

    // RegistrationsDrawer
    registrations: "Registrazioni",
    forEvent: "per l'evento",
    searchAttendees: "Cerca partecipanti",
    allPayments: "Tutti i pagamenti",
    allCheckInStatus: "Tutti gli stati check-in",
    checkedIn: "Check-in effettuato",
    notCheckedIn: "Check-in non effettuato",
    refundedPayment: "Pagamento rimborsato",
    attendee: "Partecipante",
    contact: "Contatto",
    registeredAt: "Registrato il",
    markAsCheckedIn: "Segna come check-in",
    resendTicket: "Reinvia biglietto",
    removeAttendee: "Rimuovi partecipante",
    noRegistrationsYet: "Nessuna registrazione ancora",
    shareEventToAttract: "Condividi l'evento per attirare partecipanti",

    // ApplicantsDrawer
    forOpportunity: "per l'opportunità",
    searchByNameEmailPhone: "Cerca per nome, email o telefono",
    bulkActions: "Azioni di massa",
    shortlistSelected: "Seleziona i selezionati",
    messageSelected: "Messaggio selezionati",
    rejectSelected: "Rifiuta selezionati",
    noApplicantsYet: "Nessun candidato ancora",
    applicantsWillAppear: "I candidati appariranno qui",
    appliedAt: "Candidato il",
    score: "Punteggio",
    viewApplication: "Vedi candidatura",
    shortlist: "Seleziona",
    message: "Messaggio",
    reject: "Rifiuta",
    markHired: "Segna come assunto",
    hired: "Assunto",
    withdrawn: "Ritirato",

    // Analytics page
    totalUsersLabel: "Utenti totali",
    activePostsLabel: "Post attivi",
    eventsCreated: "Eventi creati",
    productsServices: "Prodotti/Servizi",
    ordersCompleted: "Ordini completati",
    activeGroupsLabel: "Gruppi attivi",
    supportTicketsLabel: "Ticket di supporto",
    userGrowthOverTime: "Crescita utenti nel tempo",
    opportunitiesByStatus: "Opportunità per stato",
    postsByCategory: "Post per categoria",
    eventsParticipation: "Partecipazione eventi",
    overviewTab: "Panoramica",
    usersTab: "Utenti",
    contentTab: "Contenuto",
    commerceTab: "Commercio",
    refreshButton: "Aggiorna",
    exportReportButton: "Esporta report",

    // Audit Logs page
    totalLogsLabel: "Log totali",
    todaysActivity: "Attività di oggi",
    uniqueUsers: "Utenti unici",
    criticalActions: "Azioni critiche",
    analyticsButton: "Analisi",
    hideAnalyticsButton: "Nascondi analisi",
    refreshLogsButton: "Aggiorna log",
    exportLogsButton: "Esporta log",
    searchLogsPlaceholder: "Cerca nei log...",
    userTypeFilter: "Tipo utente",
    allUsersLabel: "Tutti gli utenti",
    individualUser: "Utente singolo",
    allActionsLabel: "Tutte le azioni",
    allModulesLabel: "Tutti i moduli",
    dateRangeLabel: "Intervallo date",
    logsSelected: "log selezionati",
    exportSelectedButton: "Esporta selezionati",
    timestampColumn: "Timestamp",
    userColumn: "Utente",
    actionColumn: "Azione",
    moduleColumn: "Modulo",
    objectAffectedColumn: "Oggetto interessato",
    ipAddressColumn: "Indirizzo IP",
    noLogsFound: "Nessun log trovato",
    noLogsFoundDesc: "Nessun log corrisponde ai tuoi criteri di ricerca",

    // Additional page labels
    totalPosts: "Post totali",
    totalOpportunities: "Opportunità totali",
    showingXOfYPosts: "Mostrando {x} di {y} post",
    showingXOfYOpportunities: "Mostrando {x} di {y} opportunità",
    loadMore: "Carica altri",
    loadingMore: "Caricamento…",
    showingXOfYMembers: "Mostrando {loaded} di {total} membri",
    showingXOfYRequests: "Mostrando {loaded} di {total} richieste",
    revenueAllTime: "Ricavi (totali)",
    listings: "Annunci",

    // Search placeholders
    searchPosts: "Cerca post...",
    searchOpportunities: "Cerca opportunità...",
    searchEvents: "Cerca eventi...",
    searchListings: "Cerca annunci...",

    // Filter labels and options
    statusPlaceholder: "Stato",
    mediaPlaceholder: "Media",
    visibilityPlaceholder: "Visibilità",
    typePlaceholder: "Tipo",
    sortPlaceholder: "Ordina",
    unpublished: "Non pubblicato",
    ongoing: "In corso",
    completed: "Completato",
    cancelled: "Annullato",
    newestFirst: "Più recenti",
    oldestFirst: "Più vecchi",
    dateSoonest: "Data (più vicina)",
    dateLatest: "Data (più lontana)",
    priceLowToHigh: "Prezzo: Basso-Alto",
    priceHighToLow: "Prezzo: Alto-Basso",

    // Vendor / Escrow translations
    vendor: "Venditore",
    escrow: "Deposito a garanzia",
    escrowSettings: "Impostazioni deposito",
    escrowProtection: "Protezione deposito",
    escrowMilestones: "Deposito e milestone",
    milestones: "Milestone",
    milestone: "Milestone",
    milestoneName: "Nome milestone",
    milestoneDescription: "Descrizione (opzionale)",
    milestonePercentage: "Percentuale",
    addMilestone: "Aggiungi milestone",
    deleteMilestone: "Elimina milestone",
    editMilestone: "Modifica milestone",
    totalAllocation: "Allocazione totale",
    buyerProtected: "Acquirente protetto",
    fundsHeldUntilDelivery: "Fondi trattenuti fino alla consegna",
    disputeWindow: "Finestra contestazione",
    timeToRaiseIssues: "Tempo per segnalare problemi",
    escrowFee: "Commissione deposito",
    perTransaction: "Per transazione",
    defaultMilestoneTemplate: "Modello milestone predefinito",
    setUpStandardMilestones: "Configura le tue milestone di pagamento standard per i nuovi ordini",
    escrowConfiguration: "Configurazione deposito",
    fineTuneEscrowSettings: "Perfeziona le impostazioni di deposito e rilascio",
    preferredCurrency: "Valuta preferita",
    currencyForEscrow: "Valuta per le transazioni in deposito",
    minimumOrderAmount: "Importo minimo ordine",
    ordersBelowSkipEscrow: "Ordini sotto questo importo saltano il deposito",
    autoReleaseAfterDays: "Rilascio automatico dopo (giorni)",
    autoReleaseNote: "Giorni per rilascio automatico se l'acquirente non conferma. 0 per solo manuale.",
    manualReleaseOnly: "Solo rilascio manuale - l'acquirente deve confermare ogni milestone",
    disputeWindowDays: "Finestra contestazione (giorni)",
    daysToDispute: "Giorni per contestare dopo la consegna",
    requireBuyerConfirmation: "Richiedi conferma acquirente",
    buyerMustConfirm: "L'acquirente deve confermare ogni milestone prima del rilascio fondi",
    escrowFeeInfo: "Info commissione deposito",
    escrowFeeDescription: "Una commissione viene applicata a ogni transazione per coprire elaborazione e risoluzione contestazioni.",
    inEscrow: "In deposito",
    escrowStatus: "Stato deposito",
    releaseMilestone: "Rilascia milestone",
    currencyRates: "Valuta e tassi di cambio",
    exchangeRates: "Tassi di cambio",
    refreshRates: "Aggiorna tassi",
    ratesUpdated: "I tassi di cambio sono stati aggiornati.",
    currencyConverter: "Convertitore valuta",
    convertAmounts: "Converti importi tra valute con tassi attuali",
    convertedAmount: "Importo convertito",
    platformDefaultCurrency: "Valuta predefinita piattaforma",
    allNewOrdersUseCurrency: "Tutti i nuovi ordini useranno questa valuta per impostazione predefinita",
    manualRateOverride: "Override manuale tasso",
    manualRateNote: "I tassi modificati manualmente non si aggiorneranno durante l'aggiornamento.",
    secureTransactions: "Proteggi le tue transazioni con pagamenti a milestone",
    milestoneBasedPayments: "Pagamenti basati su milestone",
    // Services panel
    servicesTitle: "Servizi",
    servicesDescription:
      "Scegli quali moduli rivolti ai membri sono attivi per la tua associazione. Tutti i servizi sono attivi per impostazione predefinita — deseleziona quelli che non desideri.",
    servicesSelectAll: "Seleziona tutto",
    servicesClearAll: "Cancella tutto",
    servicesSave: "Salva servizi",
    servicesSaving: "Salvataggio...",
    servicesSaved: "Servizi aggiornati",
    servicesSavedDesc: "I tuoi servizi attivi sono stati salvati con successo.",
    servicesSaveFailed: "Impossibile salvare i servizi.",

    // Roles & Admins
    rolesAdminsNav: "Ruoli e admin",
    rolesAdminsTitle: "Ruoli e admin",
    rolesAdminsSubtitle: "Gestisci i ruoli e gli account admin della tua associazione",
    rolesAdminsNoAccessTitle: "Accesso limitato",
    rolesAdminsNoAccessDesc:
      "Non hai l'autorizzazione per gestire i ruoli e gli admin di questa associazione.",
    rolesTabRoles: "Ruoli",
    rolesTabAdmins: "Admin",
    rolesDescription:
      "Definisci ruoli personalizzati e le autorizzazioni che concedono all'interno della tua associazione.",
    rolesCreate: "Crea ruolo",
    rolesEmpty: "Ancora nessun ruolo. Crea il tuo primo ruolo per iniziare.",
    rolesSystem: "Sistema",
    rolesNoPermissions: "Nessuna autorizzazione",
    rolesErrorLoad: "Impossibile caricare i ruoli.",
    rolesErrorCreate: "Impossibile creare il ruolo.",
    rolesFormTitle: "Crea un ruolo",
    rolesFormSubtitle: "Assegna un nome al ruolo e scegli le autorizzazioni che concede.",
    rolesFormName: "Nome del ruolo",
    rolesFormNamePlaceholder: "es. Moderatore dei contenuti",
    rolesFormDescriptionLabel: "Descrizione (facoltativa)",
    rolesFormDescriptionPlaceholder: "A cosa serve questo ruolo?",
    rolesFormPermissions: "Autorizzazioni",
    rolesFormNameRequired: "Inserisci un nome per il ruolo.",
    rolesFormPermissionsRequired: "Seleziona almeno un'autorizzazione.",
    rolesFormSubmit: "Crea ruolo",
    rolesFormCreated: "Ruolo creato",
    adminsDescription:
      "Gestisci gli account admin e le loro assegnazioni di ruoli all'interno della tua associazione.",
    adminsCreate: "Aggiungi admin",
    adminsLookup: "Cerca",
    adminsLookupPlaceholder: "Cerca un admin per ID",
    adminsEmpty: "Ancora nessun admin da mostrare. Aggiungi un admin o cercane uno per ID.",
    adminsColAdmin: "Admin",
    adminsColType: "Tipo",
    adminsColRoles: "Ruoli",
    adminsColStatus: "Stato",
    adminsNoRoles: "Nessun ruolo",
    adminsRevoke: "Revoca ruolo",
    adminsAssignRole: "Assegna ruolo",
    adminsActivate: "Attiva",
    adminsDeactivate: "Disattiva",
    adminsRoleAssigned: "Ruolo assegnato",
    adminsRoleRevoked: "Ruolo revocato",
    adminsStatusUpdated: "Stato aggiornato",
    adminsErrorLoad: "Impossibile caricare gli admin.",
    adminsErrorLookup: "Admin non trovato.",
    adminsErrorRevoke: "Impossibile revocare il ruolo.",
    adminsErrorStatus: "Impossibile aggiornare lo stato.",
    adminsErrorCreate: "Impossibile creare l'admin.",
    adminsErrorAssign: "Impossibile assegnare il ruolo.",
    adminsFormTitle: "Aggiungi un admin",
    adminsFormSubtitle: "Crea un account admin associato alla tua associazione.",
    adminsFormEmail: "E-mail",
    adminsFormPassword: "Password",
    adminsFormPasswordHint: "Almeno 8 caratteri.",
    adminsFormType: "Tipo di admin",
    adminsFormSubmit: "Crea admin",
    adminsFormCreated: "Admin creato",
    adminsFormEmailRequired: "Inserisci un indirizzo e-mail.",
    adminsFormPasswordRequired: "La password deve contenere almeno 8 caratteri.",
    adminsFormTypeRequired: "Scegli un tipo di admin.",
    adminsAssignFormTitle: "Assegna un ruolo",
    adminsAssignFormSubtitle: "Assegna un ruolo a",
    adminsAssignFormRole: "Ruolo",
    adminsAssignFormSubmit: "Assegna ruolo",
    unknownUser: "Utente sconosciuto",
    errorTryAgain: "Si è verificato un errore. Riprova.",
    profileLoadFailed: "Impossibile caricare il tuo profilo.",
    profileUpdateFailed: "Impossibile salvare il tuo profilo.",
    uploadStartFailed: "Impossibile avviare il caricamento.",
    passwordUpdateFailed: "Impossibile aggiornare la password.",
    avatarUploadFailed: "Impossibile caricare la foto.",
    avatarTypeInvalid: "Usa una foto JPG, PNG o WebP.",
    avatarTooLarge: "La foto è troppo grande. Il limite è 5 MB.",
    twoFactorPromptTitle: "Proteggi il tuo account amministratore",
    twoFactorPromptBody: "La verifica in due passaggi aggiunge un secondo controllo all’accesso, così una password rubata da sola non apre questa console. La configurazione richiede circa un minuto.",
    twoFactorPromptTurnOn: "Attiva la verifica in due passaggi",
    twoFactorPromptLater: "Ricordamelo più tardi",
    adminsColTwoStep: "Due passaggi",
    adminsTwoStepOn: "Due passaggi attivi",
    adminsTwoStepOff: "Due passaggi disattivati",
    adminsResetTwoStep: "Reimposta la verifica in due passaggi",
    adminsResetTwoStepTitle: "Reimpostare la verifica in due passaggi?",
    adminsResetTwoStepBody: "Questo disattiva la verifica in due passaggi per questo amministratore. Accederà solo con la password e dovrà configurarla di nuovo dal suo profilo.",
    adminsResetTwoStepReason: "Motivo (facoltativo)",
    adminsResetTwoStepConfirm: "Reimposta",
    adminsResetTwoStepDone: "La verifica in due passaggi è stata reimpostata.",
    adminsResetTwoStepNotFound: "Amministratore non trovato.",
    adminsResetTwoStepNotAllowed: "Non hai il permesso di reimpostare la verifica in due passaggi di questo amministratore.",
    adminsResetTwoStepSelf: "Non puoi reimpostare qui la tua verifica. Usa il tuo profilo.",
    adminsResetTwoStepRateLimited: "Troppi tentativi. Riprova tra qualche minuto.",
    adminsResetTwoStepFailed: "Impossibile reimpostare la verifica in due passaggi.",
    twoFactorEnableFailed: "Impossibile avviare la configurazione dell’autenticazione a due fattori.",
    twoFactorVerifyFailed: "Impossibile verificare il codice.",
    twoFactorDisableFailed: "Impossibile disattivare l’autenticazione a due fattori.",
    analyticsLoadFailed: "Impossibile caricare le statistiche.",
    ordersUnavailableTitle: "Gli ordini non sono ancora disponibili per le associazioni",
    ordersUnavailableDesc: "Gli ordini per gli annunci della tua associazione non possono ancora essere mostrati qui.",
    yourAssociation: "La tua associazione",
    adminNotifTitle: "Notifiche",
    adminNotifEmpty: "Al momento nulla richiede la tua attenzione.",
    adminNotifMarkAllRead: "Segna tutto come letto",
    adminNotifLoadError: "Impossibile caricare le notifiche. Riprova.",
    adminNotifUnread: "da leggere",
    adminNotifRefresh: "Aggiorna",
    unknownOrganisation: "Organizzazione sconosciuta",
    opportunityAmountInvalid: "Inserisci un importo valido con al massimo 2 decimali (ad esempio 1500.50). Non può essere negativo né troppo grande.",
    analyticsUnavailableTitle: "Le statistiche non sono ancora disponibili",
    analyticsUnavailableDesc: "Questi grafici non hanno ancora una fonte di dati, quindi non ne viene mostrato nessuno.",
    evRegTitle: "Registrazione",
    evRegWhere: "Dove si registrano le persone?",
    evRegInApp: "Su DiaspoPlug",
    evRegExternal: "Su un altro sito web",
    evRegUrlLabel: "Sito di registrazione",
    evRegUrlPlaceholder: "https://example.com/register",
    evRegUrlHelp: "Le persone vedranno un breve avviso che stanno lasciando DiaspoPlug, poi la pagina si aprirà in una nuova scheda.",
    evRegUrlInvalid: "Inserisci un indirizzo web valido che inizi con http:// o https://.",
    evRegAlreadyOne: "{{count}} persona si è già registrata qui e mantiene la registrazione.",
    evRegAlreadyOther: "{{count}} persone si sono già registrate qui e mantengono la registrazione.",
    evRegFormTitle: "Modulo di registrazione",
    evRegFormHelp: "Le domande a cui le persone rispondono quando si registrano.",
    evRegDefaultBadge: "Predefinito",
    evRegRequired: "Obbligatorio",
    evRegRemove: "Rimuovi {{name}}",
    evRegMoveUp: "Sposta {{name}} su",
    evRegMoveDown: "Sposta {{name}} giù",
    evRegRestore: "Ripristina i campi predefiniti",
    evRegAddDefaults: "Aggiungi i campi predefiniti",
    evRegAddQuestion: "Aggiungi domanda",
    evRegQuestion: "Domanda",
    evRegQuestionPlaceholder: "es. Esigenze alimentari",
    evRegAnswerType: "Tipo di risposta",
    evRegOptions: "Opzioni",
    evRegOptionN: "Opzione {{index}}",
    evRegAddOption: "Aggiungi opzione",
    evRegRemoveOption: "Rimuovi opzione {{index}}",
    evRegExistingNote: "Alle persone già registrate non verranno poste le nuove domande.",
    evRegEmptyForm: "Ancora nessuna domanda.",
    evRegTypeText: "Testo breve",
    evRegTypeTextarea: "Testo lungo",
    evRegTypeEmail: "E-mail",
    evRegTypePhone: "Telefono",
    evRegTypeNumber: "Numero",
    evRegTypeDate: "Data",
    evRegTypeSelect: "Scelta singola",
    evRegTypeMultiselect: "Scelta multipla",
    evRegTypeCheckbox: "Casella di controllo",
    evRegDefaultFullName: "Nome completo",
    evRegDefaultEmail: "Indirizzo e-mail",
    evRegDefaultPhone: "Numero di telefono",
    evRegDefaultJobTitle: "Professione",
    evRegErrLabelRequired: "Inserisci la domanda.",
    evRegErrLabelTooLong: "La domanda non può superare i 150 caratteri.",
    evRegErrOptionsRequired: "Aggiungi almeno un'opzione.",
    evRegErrOptionsTooMany: "Al massimo 30 opzioni.",
    evRegErrOptionTooLong: "Ogni opzione non può superare gli 80 caratteri.",
    evRegErrOptionsDuplicate: "Le opzioni devono essere diverse tra loro.",
    evRegErrTooMany: "Un modulo può avere al massimo 25 domande.",
    evRegErrForm: "Correggi prima le domande del modulo di registrazione.",
    evRegSaveFormFailed: "L'evento è stato salvato, ma non è stato possibile salvare il modulo di registrazione: {{message}} Apri Modifica per riprovare.",
    evRegViewAnswers: "Vedi le risposte",
    evRegAnswersTitle: "Risposte della registrazione",
    evRegAnswersFor: "Risposte di {{name}}",
    evRegNoAnswers: "Per questa registrazione non sono state registrate risposte.",
    evRegYes: "Sì",
    evRegNo: "No",
    evRegCsvQuantity: "Quantità",
    evRegExportCsv: "Esporta CSV",
    evRegClose: "Chiudi",
    evRegNothingToExport: "Non ci sono ancora registrazioni da esportare.",
    evRegExportFailed: "Non è stato possibile esportare le registrazioni. Riprova.",
    evRegColName: "Nome",
    evRegColEmail: "E-mail",
    evRegColRegistered: "Registrato il",
    evRegColTicket: "Biglietto",
    evRegColRegistration: "Registrazione",
    evRegColPayment: "Pagamento",
    evRegColCheckIn: "Check-in",
    evRegLoadFailed: "Non è stato possibile caricare le impostazioni di registrazione, quindi al momento non si possono modificare. Chiudi questa finestra e riapri l'evento per riprovare.",

    // Sidebar groups (merged menu) + Profile join policy
    navMenu: "Menu principale",
    openMenu: "Apri il menu",
    navContent: "Contenuti",
    navPeople: "Persone",
    navSupport: "Assistenza",
    inviteOnlyOption: "Solo su invito",
    paidSetOnPaymentTab: "A pagamento (impostato nella scheda Pagamento)",
    // Set-password page (email + one-time code)
    setPasswordTitle: "Imposta la tua password",
    setPasswordDescRequest: "Inserisci il tuo indirizzo e-mail e ti invieremo un codice monouso per impostare la password.",
    setPasswordDescReset: "Inserisci il codice inviato a {{email}} e scegli la tua password.",
    setPasswordEmail: "Indirizzo e-mail",
    setPasswordSendCode: "Inviami un codice",
    setPasswordSending: "Invio in corso…",
    setPasswordHaveCode: "Ho già un codice",
    setPasswordCodeSent: "Se un account amministratore usa questo indirizzo e-mail, abbiamo inviato un codice.",
    setPasswordCode: "Codice monouso",
    setPasswordNewPassword: "Nuova password",
    setPasswordConfirmPassword: "Conferma nuova password",
    setPasswordRules: "Almeno 12 caratteri, con una maiuscola, una minuscola, un numero e un simbolo.",
    setPasswordShow: "Mostra password",
    setPasswordHide: "Nascondi password",
    setPasswordSubmit: "Imposta password",
    setPasswordSubmitting: "Salvataggio…",
    setPasswordResend: "Invia un nuovo codice",
    setPasswordDifferentEmail: "Usa un altro indirizzo e-mail",
    setPasswordBackToLogin: "Torna all'accesso",
    setPasswordErrEmail: "Inserisci un indirizzo e-mail valido.",
    setPasswordErrCode: "Inserisci il codice ricevuto via e-mail.",
    setPasswordErrTooShort: "La password deve contenere almeno 12 caratteri.",
    setPasswordErrTooLong: "La password non può superare i 128 caratteri.",
    setPasswordErrUpper: "Aggiungi almeno una lettera maiuscola.",
    setPasswordErrLower: "Aggiungi almeno una lettera minuscola.",
    setPasswordErrNumber: "Aggiungi almeno un numero.",
    setPasswordErrSpecial: "Aggiungi almeno un simbolo, ad esempio ! o #.",
    setPasswordErrMismatch: "Le due password non corrispondono.",
    setPasswordErrInvalidCode: "Questo codice non è valido, è scaduto o è già stato usato. Invia un nuovo codice e riprova.",
    setPasswordErrWeak: "Questa password è troppo comune o è comparsa in una violazione di dati. Scegline un'altra.",
    setPasswordErrGeneric: "Non è stato possibile impostare la password. Riprova.",
    setPasswordErrSend: "Non è stato possibile inviare il codice. Riprova.",
    setPasswordSuccessTitle: "Password impostata",
    setPasswordSuccessBody: "La tua password è stata impostata. Accedi con la nuova password.",
    adminSecCodeLabel: "Codice a 6 cifre",
    adminSecRetry: "Riprova",
    adminSecCurrentPassword: "Password attuale",
    adminSecLoginTitle: "Verifica in due passaggi",
    adminSecLoginSubtitle: "Ancora un passaggio per completare l'accesso.",
    adminSecLoginEmailPrompt: "Abbiamo inviato un codice a {{email}}",
    adminSecLoginTotpPrompt: "Inserisci il codice a 6 cifre della tua app di autenticazione",
    adminSecLoginVerify: "Verifica e accedi",
    adminSecLoginVerifying: "Verifica in corso…",
    adminSecLoginBack: "Torna alla password",
    adminSecLoginResend: "Invia un nuovo codice",
    adminSecLoginResendIn: "Nuovo codice tra {{seconds}} s",
    adminSecLoginResent: "Un nuovo codice è in arrivo.",
    adminSecErrorsGeneric: "Qualcosa è andato storto. Riprova.",
    adminSecErrorsCodeFormat: "Inserisci il codice a 6 cifre.",
    adminSecErrorsPasswordRequired: "Inserisci la tua password attuale.",
    adminSecErrorsProfileFailed: "Non è stato possibile salvare i tuoi dati. Riprova.",
    adminSecErrorsPasswordFailed: "Non è stato possibile cambiare la password. Riprova.",
    adminSecErrorsADMIN_2FA_CODE_INVALID: "Quel codice non è corretto. Controllalo e riprova.",
    adminSecErrorsADMIN_2FA_CODE_EXPIRED: "Questo accesso è scaduto. Inserisci di nuovo la password.",
    adminSecErrorsADMIN_2FA_TOO_MANY_ATTEMPTS: "Troppi codici errati. Attendi qualche minuto, poi accedi di nuovo.",
    adminSecErrorsADMIN_2FA_RESEND_COOLDOWN: "Attendi un momento prima di chiedere un altro codice.",
    adminSecErrorsADMIN_2FA_ALREADY_ENABLED: "La verifica in due passaggi è già attiva. Disattivala prima per cambiare metodo.",
    adminSecErrorsADMIN_2FA_NOT_ENABLED: "La verifica in due passaggi non è attiva.",
    adminSecErrorsADMIN_2FA_SETUP_NOT_STARTED: "La configurazione non è stata avviata o è scaduta. Ricomincia.",
    adminSecErrorsADMIN_2FA_UNAVAILABLE: "La verifica in due passaggi non è disponibile al momento. Riprova tra poco.",
    adminSecErrorsADMIN_PASSWORD_INCORRECT: "La password attuale non è corretta.",
    adminSecErrorsADMIN_PASSWORD_WEAK: "Questa password è troppo debole o comune. Scegline un'altra.",
    adminSecErrorsADMIN_PROFILE_INVALID: "Controlla nome e numero di telefono. Usa un numero internazionale come +233201234567.",
    adminSecErrorsADMIN_RESET_CODE_INVALID: "Questo codice non è valido, è scaduto o è già stato usato. Invia un nuovo codice e riprova.",
    adminSecErrorsADMIN_ACCOUNT_LOCKED: "Questo account è temporaneamente bloccato dopo troppi tentativi. Riprova più tardi.",
    adminSecErrorsRATE_LIMITED: "Troppi tentativi. Attendi un minuto e riprova.",
    adminSecPasswordChangedTitle: "Password cambiata",
    adminSecPasswordChangedBody: "Accedi di nuovo con la nuova password.",
    adminSecProfileNameTooLong: "I nomi possono avere al massimo 60 caratteri.",
    adminSecProfilePhoneFormat: "Inserisci il telefono in formato internazionale, ad esempio +233201234567.",
    adminSecProfileSavedNote: "Nome e telefono vengono salvati nel tuo account amministratore. Gli altri dati di questa pagina restano solo in questo browser.",
    adminSecTwoFactorTitle: "Autenticazione a due fattori",
    adminSecTwoFactorDescription: "Chiede un secondo codice all'accesso, così una password rubata da sola non basta.",
    adminSecTwoFactorStatusLabel: "Metodo attuale",
    adminSecTwoFactorMethodOff: "Disattivata",
    adminSecTwoFactorMethodApp: "App di autenticazione",
    adminSecTwoFactorMethodEmail: "Codici via e-mail",
    adminSecTwoFactorLoading: "Verifica in corso…",
    adminSecTwoFactorTurnOff: "Disattiva",
    adminSecTwoFactorUseApp: "Usa un'app di autenticazione",
    adminSecTwoFactorSwitchToApp: "Passa a un'app di autenticazione",
    adminSecTwoFactorAppExplain: "Un'app gratuita sul telefono (Google Authenticator, Authy, Microsoft Authenticator) mostra un nuovo codice ogni 30 secondi. Funziona anche senza rete.",
    adminSecTwoFactorUseEmail: "Usa codici via e-mail",
    adminSecTwoFactorEmailExplain: "A ogni accesso inviamo un codice a 6 cifre al tuo indirizzo di amministratore. Semplice, ma serve la tua casella di posta.",
    adminSecTwoFactorAppTitle: "Configura un'app di autenticazione",
    adminSecTwoFactorAppSteps: "Scansiona il codice QR con la tua app, poi inserisci il codice a 6 cifre che mostra.",
    adminSecTwoFactorPreparing: "Preparazione del codice…",
    adminSecTwoFactorQrAlt: "Codice QR da scansionare con la tua app di autenticazione",
    adminSecTwoFactorSecretHelp: "Non riesci a scansionare? Digita invece questa chiave nella tua app.",
    adminSecTwoFactorSecretLabel: "Chiave di configurazione",
    adminSecTwoFactorCopy: "Copia",
    adminSecTwoFactorCopied: "Copiato",
    adminSecTwoFactorCopyFailed: "Impossibile copiare. Seleziona la chiave e copiala a mano.",
    adminSecTwoFactorConfirmEnable: "Conferma e attiva",
    adminSecTwoFactorEnabledTitle: "L'accesso a due fattori è attivo",
    adminSecTwoFactorEnabledApp: "D'ora in poi per accedere servirà un codice della tua app di autenticazione.",
    adminSecTwoFactorEnabledEmail: "D'ora in poi ti invieremo un codice via e-mail a ogni accesso.",
    adminSecTwoFactorDisabledTitle: "L'accesso a due fattori è disattivato",
    adminSecTwoFactorDisabledBody: "Il tuo account ora è protetto solo dalla password.",
    adminSecTwoFactorEmailTitle: "Attiva i codici via e-mail",
    adminSecTwoFactorEmailSent: "Abbiamo inviato un codice a {{email}}. Inseriscilo qui sotto.",
    adminSecTwoFactorEmailSending: "Invio di un codice alla tua e-mail…",
    adminSecTwoFactorDisableTitle: "Disattiva l'accesso a due fattori",
    adminSecTwoFactorDisableAppHelp: "Inserisci la password e il codice attuale della tua app di autenticazione.",
    adminSecTwoFactorDisableEmailHelp: "Inserisci la password, chiedi un codice via e-mail, poi inseriscilo.",
    adminSecTwoFactorSendCode: "Invia codice",
    setPasswordErrRateLimited: "Troppi tentativi. Attendi un minuto e riprova.",
  },
};

export type { TranslationKeys };

export function getTranslation(language: Language): TranslationKeys {
  return translations[language] || translations.en;
}

export function useTranslation(language: Language) {
  return getTranslation(language);
}
