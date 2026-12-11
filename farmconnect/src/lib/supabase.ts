import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * SQL Schema migration script for users wanting to deploy to real Supabase
 */
export const SUPABASE_SCHEMA_SQL = `
-- FarmConnect Supabase Database Schema

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  email text unique not null,
  role text not null check (role in ('farmer', 'buyer', 'restaurant', 'supermarket', 'wholesaler', 'admin')),
  phone text,
  location text,
  avatar text,
  company_name text,
  verified boolean default false,
  verification_status text default 'unverified',
  bio text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Products table
create table if not exists products (
  id uuid default uuid_generate_v4() primary key,
  farmer_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  category text not null,
  description text,
  price numeric not null,
  unit text not null,
  available_qty numeric not null,
  min_order_qty numeric default 1,
  grade text not null,
  location text not null,
  region text,
  images text[] default '{}',
  harvest_date date,
  is_organic boolean default false,
  in_season boolean default true,
  bulk_discounts jsonb default '[]',
  status text default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Orders table
create table if not exists orders (
  id uuid default uuid_generate_v4() primary key,
  order_number text unique not null,
  buyer_id uuid references profiles(id) not null,
  farmer_id uuid references profiles(id) not null,
  items jsonb not null,
  subtotal numeric not null,
  delivery_fee numeric default 0,
  total numeric not null,
  delivery_type text not null,
  delivery_address jsonb,
  payment_method text not null,
  payment_status text default 'escrow_held',
  status text default 'Pending',
  timeline jsonb default '[]',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Messages table
create table if not exists messages (
  id uuid default uuid_generate_v4() primary key,
  conversation_id text not null,
  sender_id uuid references profiles(id) not null,
  recipient_id uuid references profiles(id) not null,
  content text not null,
  read boolean default false,
  inquiry jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
`;

