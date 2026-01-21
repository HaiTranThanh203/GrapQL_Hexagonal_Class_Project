// src/main.ts
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { connectToDatabase } from "./adapters/driven/database/mongodb";
// Import GraphQL
import { typeDefs } from './adapters/driving/api/typeDefs';
import { resolvers } from './adapters/driving/api/resolvers';
import { MyContext } from './adapters/driving/api/context';

// Import Container vừa tạo
import { initializeContainer } from './di/container';

dotenv.config();

const startServer = async () => {
  // 1. Kết nối Database
  await connectToDatabase(); 
  // 2. KHỞI TẠO CONTAINER (Chỉ 1 dòng duy nhất!)
  // Toàn bộ logic new Class() đã bị đẩy sang file kia
  const container = initializeContainer();

  // 3. Setup Apollo Server
  const server = new ApolloServer<MyContext>({
    typeDefs,
    resolvers,
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    
    // 4. Inject Container vào Context
    // Vì container đã khớp interface MyContext, ta chỉ cần return nó
    context: async () => container,
  });

  console.log(`🚀 Server ready at: ${url}`);
};

startServer();