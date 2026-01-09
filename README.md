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

## Frontend

how to get style: `npx shadcn@latest create --preset "https://ui.shadcn.com/init?base=radix&style=lyra&baseColor=neutral&theme=lime&iconLibrary=hugeicons&font=nunito-sans&menuAccent=subtle&menuColor=default&radius=none&template=vite" --template vite`
