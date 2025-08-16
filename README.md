#  Dashboard Prototype

## Research
As part of the assessment, I reviewed several modern AI-driven dashboards and UI platforms.  
Key references included:
- **ChatGPT Web UI** – clean header and sidebar navigation for quick access.  
- **Notion Sidebar** – structured sidebar for easy navigation.  
- **Vercel Dashboard** – simple dropdowns and responsive grid-based design.
- **LinkedIn Header** – professional header layout with profile navigation.  


From these, I extracted four core features for my prototype:  
1. **Header** – header with profile and notification elements.  
2. **Sidebar** – collapsible menu for quick access to sections.  
3. **Dashboard Layout** – grid-based structure for cards/content.  
4. **Dropdown** – simple and reusable UI control.  

---

## Design
- **Mockup Tool**: Figma was used to sketch the header, sidebar, and dashboard layout.  
- **Tailwind Mapping**:  
  - Header → `flex`, `justify-between`, `items-center`, `px-6`.  
  - Sidebar → `w-64`, `h-screen`, `bg-white`, `flex`, `flex-col`.  
  - Dashboard layout → `grid`, `flex-1`, `gap-4`, `p-4`.  
  - Dropdown → `mt-1`, `space-y-2`.  

🔗 **Figma Mockup Link**: [Figma Link](https://www.figma.com/design/vZQhDanukP5nKsUaeYJCmh/Untitled?node-id=2002-2&t=f1VtVyp0x48rqH8R-0)

---

## Development
- **Framework**: Next.js + TypeScript (strict mode enabled).  
- **Styling**: Tailwind CSS for fast prototyping and consistent design system.  
- **Componentization**:  
  - `Header.tsx` – top navigation.  
  - `Sidebar.tsx` – collapsible navigation.  
  - `DashboardLayout.tsx` – main content grid.  
  - `Dropdown.tsx` – reusable dropdown menu.  
- **Assets**: Icons and images placed under `/assets/` for easy access.  

### Known Limitations
- Sidebar is static and not yet fully collapsible.  

---

## Deliverables
- **Deployed Prototype URL**: [https://dashboard-design-7nb8je0od-gayathri-devi-ps-projects.vercel.app/] 
- **GitHub Repository**: [https://github.com/Gayathridevi8/Dashboard-Design]
- **Figma/XD File Link**: [https://www.figma.com/design/vZQhDanukP5nKsUaeYJCmh/Untitled?node-id=2002-2&t=aeLurLVeaLgwh9SJ-0]




