import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Update base to '/<your-repo-name>/' before deploying to a project repo.
// If you deploy to <username>.github.io root repo, set base to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/REPO_NAME/',
})
