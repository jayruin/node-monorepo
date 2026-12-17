import { Loading } from "./Loading";
import { StrokesDemo } from "./StrokesDemo";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense } from "react";

const queryClient = new QueryClient();

export function App() {
    return (
        <MantineProvider defaultColorScheme="auto">
            <QueryClientProvider client={queryClient}>
                <Suspense fallback={<Loading />}>
                    <StrokesDemo />
                </Suspense>
            </QueryClientProvider>
        </MantineProvider>
    );
}
