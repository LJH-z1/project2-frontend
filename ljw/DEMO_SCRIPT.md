# Demo Script - Social Anti-Fake News System

## 2-Minute English Presentation Script

---

**Introduction (15 seconds)**

Hi everyone! Today I'm excited to showcase my Social Anti-Fake News System - a full-stack web application built with Vue 3, TypeScript, and Vite. This project demonstrates modern frontend development practices while addressing the critical issue of misinformation in our digital age.

---

**Main Features Demo (60 seconds)**

Let me walk you through the key features:

**First, the News Feed** - The homepage displays a paginated list of news articles with filtering capabilities. Users can browse through different categories like Technology, Entertainment, and Society. Each news item shows a status indicator - whether it's been verified as fake or real based on community voting.

**Next, News Details & Voting** - When you click on any news article, you'll see the full story. Here's where the interactive features come in. Users can vote whether they believe the news is real or fake, and leave comments explaining their reasoning. They can even attach images to support their claims. All comments are persisted to localStorage, so your contributions remain even after refreshing.

**The Voting System** - What makes this interesting is the dynamic status calculation. The system aggregates all votes and comments, then automatically updates the news status. If the majority votes "fake," the article's status changes in real-time, and this is reflected back in the news list.

**User Authentication** - The app includes a simple login and registration system. Users can create accounts locally, and their session is maintained using localStorage.

**Profile Page** - Once logged in, users can visit their profile to see statistics about their contributions - how many comments they've made, and view their recent 5 comments with quick links back to the original articles.

---

**Technical Highlights (30 seconds)**

From a technical perspective, this project showcases several modern development practices:

- **Vue 3 Composition API** for reactive, maintainable components
- **Pinia** for global state management, handling news data and comments across components
- **Vue Router 4** with hash-based routing for seamless navigation
- **TypeScript** for type safety and better developer experience
- **NProgress** integration for smooth loading feedback during route transitions
- **Responsive design** using pure CSS, ensuring the app works beautifully on both desktop and mobile devices

The architecture follows a clean separation of concerns with dedicated stores for news and comments, making the codebase scalable and easy to maintain.

---

**Closing (15 seconds)**

This project demonstrates how modern web technologies can be combined to create engaging, interactive applications that address real-world problems. The codebase is well-structured, type-safe, and ready for further enhancements like backend integration or advanced verification algorithms.

Thank you for watching! I'm happy to answer any questions.

---

## Speaking Tips

- **Pace**: Speak at approximately 120-140 words per minute for a natural flow
- **Total Duration**: ~2 minutes (120 seconds)
- **Word Count**: Approximately 280 words
- **Practice**: Rehearse 2-3 times to ensure smooth delivery
- **Visual Cues**: 
  - Point to specific UI elements while describing them
  - Show the voting interaction in real-time
  - Demonstrate the status change after voting
  - Navigate between pages to show routing

## Key Points to Emphasize

1. **Real-time status updates** based on community voting
2. **Clean architecture** with Pinia state management
3. **Type safety** with TypeScript
4. **User engagement** through comments and voting
5. **Responsive design** for all devices

