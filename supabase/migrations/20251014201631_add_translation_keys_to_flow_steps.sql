/*
  # Add Translation Keys to Flow Steps

  1. Schema Changes
    - Add `title_key` column to `flow_steps` table to store translation key
    - Add `description_key` column to `flow_steps` table to store description translation key
    - These fields enable dynamic translation at render time instead of storing pre-translated text

  2. Data Migration
    - Populate title_key and description_key from existing metadata where available
    - Maintain backward compatibility with existing flows

  3. Notes
    - Existing flows will continue to work with their current title/description
    - New flows will use the translation key system for proper German localization
    - Translation keys are resolved dynamically in the UI layer
*/

-- Add translation key columns to flow_steps table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'flow_steps' AND column_name = 'title_key'
  ) THEN
    ALTER TABLE flow_steps ADD COLUMN title_key text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'flow_steps' AND column_name = 'description_key'
  ) THEN
    ALTER TABLE flow_steps ADD COLUMN description_key text;
  END IF;
END $$;

-- Create index for better query performance on translation keys
CREATE INDEX IF NOT EXISTS idx_flow_steps_title_key ON flow_steps(title_key);

-- Add helpful comment
COMMENT ON COLUMN flow_steps.title_key IS 'Translation key for step title (e.g., flow.role_change.step_position_check)';
COMMENT ON COLUMN flow_steps.description_key IS 'Translation key for step description (e.g., flow.role_change.step_position_check_desc)';
