-- Create reservations table for storing Nike shoe reservations
CREATE TABLE IF NOT EXISTS reservations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  endereco TEXT NOT NULL,
  tamanho TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create settings table for app configuration (like nike_in_stock)
CREATE TABLE IF NOT EXISTS settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default settings
INSERT INTO settings (key, value) 
VALUES ('nike_in_stock', 'false')
ON CONFLICT (key) DO NOTHING;

-- Enable Row Level Security
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since this is a simple store app)
CREATE POLICY "Allow public read on reservations" ON reservations
  FOR SELECT USING (true);

CREATE POLICY "Allow public insert on reservations" ON reservations
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read on settings" ON settings
  FOR SELECT USING (true);

CREATE POLICY "Allow public update on settings" ON settings
  FOR UPDATE USING (true);
