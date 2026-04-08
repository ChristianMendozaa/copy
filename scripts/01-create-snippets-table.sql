-- Create snippets table for code clipboard functionality
CREATE TABLE IF NOT EXISTS snippets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  language VARCHAR(100) DEFAULT 'text',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_snippets_created_at ON snippets(created_at DESC);

-- Enable Row Level Security
ALTER TABLE snippets ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to read all snippets
CREATE POLICY "Allow public read access" 
  ON snippets 
  FOR SELECT 
  TO anon, authenticated 
  USING (true);

-- Allow anonymous users to insert snippets
CREATE POLICY "Allow public insert access" 
  ON snippets 
  FOR INSERT 
  TO anon, authenticated 
  WITH CHECK (true);

-- Allow anonymous users to delete snippets
CREATE POLICY "Allow public delete access" 
  ON snippets 
  FOR DELETE 
  TO anon, authenticated 
  USING (true);

-- Allow anonymous users to update snippets
CREATE POLICY "Allow public update access" 
  ON snippets 
  FOR UPDATE 
  TO anon, authenticated 
  USING (true);
