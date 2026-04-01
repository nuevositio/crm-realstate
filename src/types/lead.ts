import type { UserSummary } from "./user";
import type { PropertyCard } from "./property";

export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "VISIT_SCHEDULED"
  | "INTERESTED"
  | "CLOSED"
  | "DISCARDED";

export type LeadSource =
  | "WEB_PROPERTY_FORM"
  | "WEB_CONTACT_FORM"
  | "PHONE"
  | "WHATSAPP"
  | "EMAIL"
  | "MANUAL";

export interface LeadNote {
  id: string;
  leadId: string;
  authorId: string;
  author?: UserSummary;
  content: string;
  createdAt: Date;
}

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  message: string | null;
  status: LeadStatus;
  source: LeadSource;
  propertyId: string | null;
  property?: PropertyCard | null;
  assignedToId: string | null;
  assignedTo?: UserSummary | null;
  notes?: LeadNote[];
  createdAt: Date;
  updatedAt: Date;
}

export type LeadSummary = Pick<
  Lead,
  | "id"
  | "fullName"
  | "email"
  | "phone"
  | "status"
  | "source"
  | "propertyId"
  | "assignedToId"
  | "createdAt"
>;
