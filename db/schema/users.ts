import {pgTable, serial, text, varchar, integer, timestamp, primaryKey, boolean} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import {AdapterAccountType} from "@auth/core/adapters";
import postgres, { Sql } from "postgres";
import {drizzle, DrizzleD1Database} from "drizzle-orm/d1";

const connectionString: string = process.env.DATABASE_URL || '';
const pool: Sql = postgres(connectionString, { max: 1 })

export const db: DrizzleD1Database<Record<string, never>> = drizzle(pool)

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 256 }),
    email: text('email').unique(),
    emailVerified: timestamp("emailVerified", { mode: "date" }),
    image: text("image"),
});

export const userRelations = relations(users, ({ many }) => ({
    teams: many(teams),
}));

export const teams = pgTable('teams', {
   id: serial('id').primaryKey(),
   teamId: integer('team_id'),
   userId: integer('user_id')
});

export const teamRelations = relations(teams, ({one}) => ({
    user: one(users, {
        fields: [teams.userId],
        references: [users.id]
    })
}));

export const accounts = pgTable(
    "account",
    {
        userId: integer("userId")
            .notNull()
            .references(() => users.id, { onDelete: "cascade" }),
        type: text("type").$type<AdapterAccountType>().notNull(),
        provider: text("provider").notNull(),
        providerAccountId: text("providerAccountId").notNull(),
        refresh_token: text("refresh_token"),
        access_token: text("access_token"),
        expires_at: integer("expires_at"),
        token_type: text("token_type"),
        scope: text("scope"),
        id_token: text("id_token"),
        session_state: text("session_state"),
    },
    (account) => [
        {
            compoundKey: primaryKey({
                columns: [account.provider, account.providerAccountId],
            }),
        },
    ]
)

export const sessions = pgTable("session", {
    sessionToken: text("sessionToken").primaryKey(),
    userId: integer("userId")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),
    expires: timestamp("expires", { mode: "date" }).notNull(),
})

export const verificationTokens = pgTable(
    "verificationToken",
    {
        identifier: text("identifier").notNull(),
        token: text("token").notNull(),
        expires: timestamp("expires", { mode: "date" }).notNull(),
    },
    (verificationToken) => [
        {
            compositePk: primaryKey({
                columns: [verificationToken.identifier, verificationToken.token],
            }),
        },
    ]
)

export const authenticators = pgTable(
    "authenticator",
    {
        credentialID: text("credentialID").notNull().unique(),
        userId: integer("userId")
            .notNull()
            .references(() => users.id, { onDelete: "cascade" }),
        providerAccountId: text("providerAccountId").notNull(),
        credentialPublicKey: text("credentialPublicKey").notNull(),
        counter: integer("counter").notNull(),
        credentialDeviceType: text("credentialDeviceType").notNull(),
        credentialBackedUp: boolean("credentialBackedUp").notNull(),
        transports: text("transports"),
    },
    (authenticator) => [
        {
            compositePK: primaryKey({
                columns: [authenticator.userId, authenticator.credentialID],
            }),
        },
    ]
)