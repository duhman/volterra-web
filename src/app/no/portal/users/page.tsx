"use client";

import { useState, memo, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Users,
  UserCircle,
  Mail,
  Phone,
  Shield,
  Edit2,
  Check,
  X,
  Crown,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePortalAuth } from "@/components/portal/PortalAuthContext";
import { Breadcrumb, toast } from "@/components/portal/ui";
import type { BoardMember } from "@/lib/portal/mock-data";
import { cn } from "@/lib/utils";

// Hoisted outside component - static data
const ROLE_ICONS: Record<string, typeof Crown> = {
  Styreleder: Crown,
  Nestleder: Shield,
  Styremedlem: UserCircle,
};

interface BoardMemberCardProps {
  member: BoardMember;
  onUpdate: (id: string, updates: Partial<BoardMember>) => void;
}

const BoardMemberCard = memo(function BoardMemberCard({
  member,
  onUpdate,
}: BoardMemberCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: member.name,
    email: member.email,
    phone: member.phone,
    role: member.role,
  });

  const Icon = ROLE_ICONS[member.role] || UserCircle;

  const handleSave = useCallback(() => {
    onUpdate(member.id, editData);
    setIsEditing(false);
    toast.success(`${editData.name} er oppdatert`);
  }, [member.id, editData, onUpdate]);

  const handleCancel = useCallback(() => {
    setEditData({
      name: member.name,
      email: member.email,
      phone: member.phone,
      role: member.role,
    });
    setIsEditing(false);
  }, [member.name, member.email, member.phone, member.role]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="portal-card p-5"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg",
              member.role === "Styreleder"
                ? "bg-amber-100 text-amber-700"
                : member.role === "Nestleder"
                  ? "bg-muted/20 text-muted"
                  : "bg-snow text-dark/60",
            )}
          >
            {member.name.charAt(0)}
          </div>
          <div>
            {isEditing ? (
              <Input
                value={editData.name}
                onChange={(e) =>
                  setEditData((prev) => ({ ...prev, name: e.target.value }))
                }
                className="h-8 font-semibold"
              />
            ) : (
              <h3 className="font-semibold text-dark">{member.name}</h3>
            )}
            <div className="flex items-center gap-1 mt-1">
              <Icon className="w-3 h-3 text-dark/60" />
              {isEditing ? (
                <Select
                  value={editData.role}
                  onValueChange={(
                    value: "Styreleder" | "Nestleder" | "Styremedlem",
                  ) => setEditData((prev) => ({ ...prev, role: value }))}
                >
                  <SelectTrigger className="h-6 w-32 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Styreleder">Styreleder</SelectItem>
                    <SelectItem value="Nestleder">Nestleder</SelectItem>
                    <SelectItem value="Styremedlem">Styremedlem</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <span className="text-xs text-dark/60">{member.role}</span>
              )}
            </div>
          </div>
        </div>
        {!isEditing && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(true)}
            className="text-dark/60 hover:text-dark"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-dark/60" />
          {isEditing ? (
            <Input
              type="email"
              value={editData.email}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, email: e.target.value }))
              }
              className="h-8 text-sm"
            />
          ) : (
            <a
              href={`mailto:${member.email}`}
              className="text-sm text-muted hover:underline"
            >
              {member.email}
            </a>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-dark/60" />
          {isEditing ? (
            <Input
              type="tel"
              value={editData.phone}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="h-8 text-sm"
            />
          ) : (
            <a
              href={`tel:${member.phone}`}
              className="text-sm text-muted hover:underline"
            >
              {member.phone}
            </a>
          )}
        </div>
      </div>

      {isEditing && (
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-snow">
          <Button
            size="sm"
            onClick={handleSave}
            className="bg-dark hover:bg-dark/90"
          >
            <Check className="w-4 h-4 mr-1" />
            Lagre
          </Button>
          <Button size="sm" variant="outline" onClick={handleCancel}>
            <X className="w-4 h-4 mr-1" />
            Avbryt
          </Button>
        </div>
      )}
    </motion.div>
  );
});

function SubscriberList() {
  const { facility } = usePortalAuth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="portal-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Zap className="w-5 h-5 text-muted" />
          <h3 className="text-lg font-semibold text-dark">
            Abonnenter på delt lading
          </h3>
        </div>
        <span className="text-sm text-dark/60">
          {facility.subscribers.length} totalt
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-snow">
              <th className="text-left py-3 px-2 text-xs font-medium text-dark/60 uppercase tracking-wide">
                Navn
              </th>
              <th className="text-left py-3 px-2 text-xs font-medium text-dark/60 uppercase tracking-wide">
                E-post
              </th>
              <th className="text-left py-3 px-2 text-xs font-medium text-dark/60 uppercase tracking-wide">
                Leilighet
              </th>
              <th className="text-left py-3 px-2 text-xs font-medium text-dark/60 uppercase tracking-wide">
                Siden
              </th>
            </tr>
          </thead>
          <tbody>
            {facility.subscribers.map((subscriber, index) => (
              <motion.tr
                key={subscriber.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.05 * index }}
                className="border-b border-snow/50 hover:bg-snow/30 transition-colors"
              >
                <td className="py-3 px-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-muted/10 flex items-center justify-center text-xs font-medium text-muted">
                      {subscriber.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-dark">
                      {subscriber.name}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-2">
                  <span className="text-sm text-dark/60">
                    {subscriber.email}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <span className="text-sm text-dark/60">
                    {subscriber.unit}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <span className="text-sm text-dark/60">
                    {subscriber.since.toLocaleDateString("nb-NO", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export default function UsersPage() {
  const { facility, updateBoardMember } = usePortalAuth();

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb />

      {/* Header */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl lg:text-3xl font-bold text-dark"
        >
          Brukere
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-dark/60 mt-1"
        >
          Administrer styremedlemmer og se abonnenter
        </motion.p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="portal-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-muted" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark">
                {facility.boardMembers.length}
              </p>
              <p className="text-xs text-dark/60">Styremedlemmer</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="portal-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sea/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-sea" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark">
                {facility.subscribers.length}
              </p>
              <p className="text-xs text-dark/60">Abonnenter</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Board Members */}
      <div>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg font-semibold text-dark mb-4"
        >
          Styremedlemmer
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facility.boardMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <BoardMemberCard member={member} onUpdate={updateBoardMember} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subscribers */}
      <SubscriberList />
    </div>
  );
}
