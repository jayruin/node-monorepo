import { Loading } from "./Loading";
import styles from "./StrokesRender.module.css";
import { Alert, Box, Center } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

interface Props {
    strokes: any;
    characterString: string;
    source: string;
    format: string;
    options: any;
}

export function StrokesRender({
    strokes,
    characterString,
    source,
    format,
    options,
}: Props) {
    const {
        isPending,
        data: animation,
        error,
        isError,
    } = useQuery({
        queryKey: [characterString, source, format, JSON.stringify(options)],
        queryFn: () =>
            strokes.strokes({
                source,
                format,
                options,
            })(characterString),
    });
    const containerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const container = containerRef?.current;
        if (!animation || !container) return;
        animation.element.classList.add(styles["animation"]);
        container.replaceChildren(animation.element);
        return () => {
            animation?.dispose();
            animation?.element.remove();
        };
    }, [animation]);
    if (isPending) {
        return <Loading />;
    }
    if (isError) {
        return <Alert color="red">{error.message}</Alert>;
    }
    return (
        <Center>
            <Box
                ref={containerRef}
                onClick={() => {
                    if (!animation) {
                        return;
                    }
                    if (animation.isPaused()) {
                        animation.resume();
                    } else {
                        animation.pause();
                    }
                }}
                w={300}
                h={300}
            ></Box>
        </Center>
    );
}
