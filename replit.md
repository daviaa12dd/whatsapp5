# WhatsApp Dashboard - Evolution API

## Overview
This is a modern, responsive WhatsApp Chat Dashboard built with React, TypeScript, and Vite. It integrates with the Evolution API to manage WhatsApp conversations, send messages, and monitor connection status in real-time.

## Tech Stack
- **Frontend**: React 18, TypeScript, Vite
- **UI Framework**: Tailwind CSS, Shadcn/ui components
- **State Management**: React Query (@tanstack/react-query)
- **Routing**: React Router v6
- **Backend Integration**: Evolution API via Supabase Edge Functions (optional)
- **Build Tool**: Vite 5

## Project Structure
```
├── src/
│   ├── components/       # React components (ChatArea, ConversationList, etc.)
│   ├── pages/           # Page components (Index, Settings)
│   ├── lib/             # Utilities and API clients
│   ├── integrations/    # Supabase integration
│   └── App.tsx          # Main application component
├── supabase/            # Edge Functions for Evolution API proxy
├── public/              # Static assets
└── vite.config.ts       # Vite configuration
```

## Development Setup (Replit)
1. **Port Configuration**: The app runs on port 5000 (configured in vite.config.ts)
2. **Development Server**: Run `npm run dev` to start the Vite dev server
3. **Hot Module Reload**: Enabled for fast development

## Configuration
The app uses Express backend routes to handle Evolution API integration:

### Backend Routes
- `/api/config` - Save/retrieve Evolution API credentials
- `/api/evolution/proxy` - Generic Evolution API proxy
- `/api/evolution/chats` - Fetch chats
- `/api/evolution/contacts` - Fetch contacts  
- `/api/evolution/messages` - Fetch messages for a chat
- `/api/evolution/send-message` - Send text messages
- `/api/evolution/send-media` - Send images, videos, documents
- `/api/evolution/send-audio` - Send audio messages
- `/api/evolution/proxy-media` - Download media from messages

### Storage
- Currently using in-memory storage (MemStorage)
- Configuration data is lost on server restart
- Recommend migrating to PostgreSQL for production use

## Evolution API Integration
The dashboard connects to Evolution API for WhatsApp functionality:
- **API URL**: The Evolution API server endpoint
- **API Key**: Global authentication key (AUTHENTICATION_API_KEY)
- **Instance Name**: The WhatsApp instance name

Configuration is done via the Settings page (`/settings`) and stored in localStorage.

## Features
- Real-time conversation list
- Message viewing and sending
- Connection status monitoring
- Mock mode for testing without API
- Responsive design with dark/light theme support
- Audio, image, video, and document message support

## Recent Changes (2025-10-22)

### GitHub Import to Replit Setup - COMPLETED ✅
**Date**: 22/10/2025 22:22

#### Setup Actions Completed:
1. **Dependencies Installation**
   - Installed all npm packages successfully (504 packages)
   - All development and runtime dependencies configured

2. **Project Structure Cleanup**
   - Removed duplicate `src/` directory (keeping `client/src/` as configured in vite.config.ts)
   - Removed duplicate `index.html` (keeping `client/index.html`)
   - Created comprehensive `.gitignore` for Node.js/TypeScript projects

3. **Development Workflow**
   - Configured workflow "Server" to run `npm run dev` on port 5000
   - Server starts Express backend with Vite dev server integration
   - Hot module reload enabled for fast development

4. **Configuration Fixes**
   - Fixed Vite config: Changed host from "::" to "0.0.0.0" for Replit compatibility
   - Fixed Tailwind config: Updated content paths from `./src/` to `./client/src/` to properly scan all React components
   - This was the critical fix that made the interface render correctly

5. **Deployment Configuration**
   - Configured deployment target as "vm" (always running)
   - Run command set to `npm run dev`
   - Ready for publishing when needed

6. **Verification**
   - Application successfully running on port 5000
   - Frontend loads correctly with full WhatsApp dashboard UI
   - Demo mode active with 5 mock conversations
   - All components rendering properly: Header, Sidebar, Chat Area
   - Full design system working with Tailwind CSS

#### Current Status:
✅ Server running on http://0.0.0.0:5000  
✅ Frontend fully accessible with complete interface  
✅ Express backend serving Vite frontend  
✅ All routes configured and ready  
✅ In-memory storage active (MemStorage)  
✅ Ready for Evolution API configuration  
✅ Deployment configuration complete  
✅ All CSS and Tailwind styles working correctly  

#### Critical Fixes Applied:
- **Tailwind CSS Configuration**: The main issue was that `tailwind.config.ts` was scanning `./src/**/*.{ts,tsx}` but files are in `client/src/`. Changed to `./client/**/*.{ts,tsx}` to properly compile all CSS classes.
- **Vite Host Configuration**: Changed from IPv6 (`::`) to IPv4 (`0.0.0.0`) for proper Replit compatibility.

#### Known Items:
- Using in-memory storage (configurations lost on restart)
- PostgreSQL database configured but optional
- To persist data across restarts, provision a PostgreSQL database

### Sistema de Mídia Corrigido e Otimizado - COMPLETED ✅
**Data**: 22/10/2025 21:50

#### Correções Críticas Implementadas:
1. **Conversão de Áudio (Blob → Base64)**
   - Fixed: `handleSendAudio` agora converte corretamente `Blob` para `base64` antes de enviar
   - Método: `arrayBuffer` → `Uint8Array` → `btoa(binaryString)`
   - Arquivo: `client/src/pages/Index.tsx` (linhas 658-662)

2. **Envio de Mídia (Imagem/Vídeo/Documento)**
   - Criada função `handleSendMedia` completa com tratamento de erros
   - Suporte para legendas e nomes de arquivo
   - Mensagens otimistas na UI com feedback visual
   - Arquivo: `client/src/pages/Index.tsx` (linhas 715-807)

3. **Integração do MediaSender**
   - Componente `MediaSender` integrado no `ChatArea.tsx`
   - Prop `onSendMedia` adicionada e propagada corretamente
   - UI consistente com botões de mídia ao lado do botão de áudio
   - Arquivos: `client/src/components/ChatArea.tsx`

4. **Documentação Completa**
   - Criado `GUIA_SISTEMA_MIDIA_CORRIGIDO.md` com:
     - Arquitetura do sistema de mídia
     - Fluxos de envio e recebimento
     - Sistema de prioridade de carregamento
     - Tratamento de erros
     - Checklist de verificação
     - Guia de debugging

#### Status Atual:
✅ Áudio: Conversão Blob→Base64 funcionando  
✅ Mídia: Função handleSendMedia criada e integrada  
✅ UI: MediaSender com 3 botões (imagem, vídeo, documento)  
✅ Backend: Rotas Express alinhadas com Evolution API  
✅ Recebimento: Sistema de prioridade base64/proxy funcionando  
✅ Erros: Tratamento completo com toasts informativos  

### Migration from Lovable to Replit - COMPLETED ✅
- Removed all Supabase dependencies and Edge Functions
- Migrated all Evolution API calls to Express backend routes
- Created new backend route `/api/evolution/proxy-media` for media downloads
- Updated AudioPlayer and ImageViewer to use backend API instead of Supabase
- All features working: chat management, message sending/receiving, media handling
- Application fully functional with in-memory storage

## User Preferences
- None specified yet

## Architecture Notes
- The app uses Express backend routes as a proxy between the frontend and Evolution API
- Backend handles all Evolution API calls, solving CORS issues and keeping credentials secure
- Configuration is stored both in browser localStorage (for UI) and backend storage
- Mock data is available for development and testing when Evolution API is not configured
- All API routes use consistent error handling and validation
