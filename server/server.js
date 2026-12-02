import express from 'express'
import { createClient } from '@supabase/supabase-js'

const app = express()
const PORT = 3000

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
)

app.get('/', (req, res) => {
  res.send('Server is running!')
})

app.get('/notes', async (req, res) => {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .order('id')

  if (error) {
    return res.status(500).json({ error: error.message })
  }

  res.json(data)
})

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})