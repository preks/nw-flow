/*
  # Fix RLS Policies for Anonymous Access

  1. Changes
    - Drop existing restrictive policies
    - Create new policies that allow both authenticated and anonymous users
    - This is needed for the demo app which doesn't have authentication
    
  2. Security Note
    - For production, these policies should be restricted to authenticated users only
    - Current setup allows anonymous access for demo purposes
*/

-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Anyone can view flows" ON flows;
DROP POLICY IF EXISTS "Anyone can create flows" ON flows;
DROP POLICY IF EXISTS "Anyone can update flows" ON flows;

DROP POLICY IF EXISTS "Anyone can view flow steps" ON flow_steps;
DROP POLICY IF EXISTS "Anyone can create flow steps" ON flow_steps;
DROP POLICY IF EXISTS "Anyone can update flow steps" ON flow_steps;

DROP POLICY IF EXISTS "Anyone can view flow events" ON flow_events;
DROP POLICY IF EXISTS "Anyone can create flow events" ON flow_events;

-- Create new policies that allow anonymous access (for demo purposes)
CREATE POLICY "Allow all access to flows"
  ON flows
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all access to flow steps"
  ON flow_steps
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all access to flow events"
  ON flow_events
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);
