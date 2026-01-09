# SouthCast

## Project structure

```mermaid
graph TD
    repo[repo] --> frontend[frontend]
    repo --> backend[backend]
    backend --> user[user]
    backend --> chat[chat]
    backend --> voice[voice]
    backend --> video[video]
```
   
## Techstack

- Rust
- GoLang
- Supabase (Auth/DB)
- Docker
- Shadcn (UX)
  - React with VITE
