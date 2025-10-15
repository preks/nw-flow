/*
  # Create FLOWs System Tables

  1. New Tables
    - `flows`
      - `id` (uuid, primary key)
      - `title` (text)
      - `type` (text) - Role_Change, Certification_Renewal, Onboarding, etc.
      - `status` (text) - Active, Completed, Paused
      - `priority` (text) - Critical, High, Medium, Low
      - `target_employee_id` (uuid) - reference to employee
      - `target_employee_name` (text)
      - `initiator_name` (text)
      - `description` (text)
      - `progress` (integer) - 0-100
      - `steps_completed` (integer)
      - `total_steps` (integer)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      - `completed_at` (timestamptz, nullable)
      - `metadata` (jsonb) - flexible storage for flow-specific data

    - `flow_steps`
      - `id` (uuid, primary key)
      - `flow_id` (uuid, foreign key to flows)
      - `step_number` (integer)
      - `title` (text)
      - `description` (text)
      - `assigned_to` (text)
      - `status` (text) - Pending, InProgress, Completed, Blocked
      - `completed_at` (timestamptz, nullable)
      - `created_at` (timestamptz)

    - `flow_events`
      - `id` (uuid, primary key)
      - `flow_id` (uuid, foreign key to flows)
      - `event_type` (text) - created, updated, step_completed, status_changed, etc.
      - `description` (text)
      - `user_name` (text)
      - `metadata` (jsonb)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to read and create flows
*/

-- Create flows table
CREATE TABLE IF NOT EXISTS flows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  type text NOT NULL,
  status text NOT NULL DEFAULT 'Active',
  priority text NOT NULL DEFAULT 'Medium',
  target_employee_id uuid,
  target_employee_name text,
  initiator_name text NOT NULL,
  description text,
  progress integer DEFAULT 0,
  steps_completed integer DEFAULT 0,
  total_steps integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Create flow_steps table
CREATE TABLE IF NOT EXISTS flow_steps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  flow_id uuid NOT NULL REFERENCES flows(id) ON DELETE CASCADE,
  step_number integer NOT NULL,
  title text NOT NULL,
  description text,
  assigned_to text,
  status text NOT NULL DEFAULT 'Pending',
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create flow_events table
CREATE TABLE IF NOT EXISTS flow_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  flow_id uuid NOT NULL REFERENCES flows(id) ON DELETE CASCADE,
  event_type text NOT NULL,
  description text NOT NULL,
  user_name text NOT NULL,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_flows_status ON flows(status);
CREATE INDEX IF NOT EXISTS idx_flows_created_at ON flows(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_flow_steps_flow_id ON flow_steps(flow_id);
CREATE INDEX IF NOT EXISTS idx_flow_events_flow_id ON flow_events(flow_id);

-- Enable Row Level Security
ALTER TABLE flows ENABLE ROW LEVEL SECURITY;
ALTER TABLE flow_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE flow_events ENABLE ROW LEVEL SECURITY;

-- Create policies for flows table
CREATE POLICY "Anyone can view flows"
  ON flows FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can create flows"
  ON flows FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update flows"
  ON flows FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create policies for flow_steps table
CREATE POLICY "Anyone can view flow steps"
  ON flow_steps FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can create flow steps"
  ON flow_steps FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update flow steps"
  ON flow_steps FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create policies for flow_events table
CREATE POLICY "Anyone can view flow events"
  ON flow_events FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can create flow events"
  ON flow_events FOR INSERT
  TO authenticated
  WITH CHECK (true);
