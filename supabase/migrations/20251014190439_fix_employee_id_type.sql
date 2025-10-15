/*
  # Fix Employee ID Column Type

  1. Changes
    - Change target_employee_id from uuid to text to support mock employee IDs
    - This allows storing employee IDs like "emp-1", "emp-2", etc.
    
  2. Notes
    - Safe migration that preserves existing data
    - No data loss as column is converted from uuid to text
*/

-- Change target_employee_id column type from uuid to text
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'flows' 
    AND column_name = 'target_employee_id'
    AND data_type = 'uuid'
  ) THEN
    ALTER TABLE flows ALTER COLUMN target_employee_id TYPE text USING target_employee_id::text;
  END IF;
END $$;
