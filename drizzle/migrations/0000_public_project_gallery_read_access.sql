CREATE POLICY "Anyone can view public project photos"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (bucket_id = 'project-gallery');