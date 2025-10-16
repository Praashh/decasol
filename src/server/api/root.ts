import { createCallerFactory, createTRPCRouter, protectedProcedure } from "~/server/api/trpc";


// dummy router is just to get rid of caller error in server.ts ref: https://www.answeroverflow.com/m/1310304375956049950, Will be removed soon
const dummyRouter = createTRPCRouter({
    dummy: protectedProcedure.query(()=>{

    })
})
export const appRouter = createTRPCRouter({
    dummyRouter
});

export type AppRouter = typeof appRouter;


export const createCaller = createCallerFactory(appRouter);
