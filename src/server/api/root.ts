import { createCallerFactory, createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { methodRouter } from "./method";


export const appRouter = createTRPCRouter({
    methods: methodRouter,
});

export type AppRouter = typeof appRouter;


export const createCaller = createCallerFactory(appRouter);
