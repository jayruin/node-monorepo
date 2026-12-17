import { StrokesRender } from "./StrokesRender";
import {
    Checkbox,
    ColorInput,
    Group,
    NumberInput,
    Select,
    Stack,
    TextInput,
} from "@mantine/core";
import { use, useState } from "react";

const loadStrokes = async () => {
    const baseUrl = import.meta.env.VITE_STROKES_BASE_URL;
    const strokes = await import(
        /* @vite-ignore */ new URL("strokes-core.js", baseUrl).href
    );
    const sourceNames = [
        "zh-hanziwriter",
        "ja-kanjivg",
        "ja-animcjk",
        "ko-animcjk",
        "zhHans-animcjk",
        "zhHant-animcjk",
    ];
    for (const sourceName of sourceNames) {
        const source = await import(
            /* @vite-ignore */ new URL(`${sourceName}.source.js`, baseUrl).href
        );
        strokes.registerSource(source);
    }
    const formatNames = ["canvas-2d", "svg-css", "svg-smil", "svg-wa"];
    for (const formatName of formatNames) {
        const format = await import(
            /* @vite-ignore */ new URL(`${formatName}.format.js`, baseUrl).href
        );
        strokes.registerFormat(format);
    }
    return strokes;
};

const strokesPromise = loadStrokes();

export function StrokesDemo() {
    const strokes = use(strokesPromise);

    const sources: Array<string> = [...strokes.getSources()];
    const formats: Array<string> = [...strokes.getFormats()];
    const fullOptions = strokes.getFullOptions();

    const [characterString, setCharacterString] = useState("字");
    const [source, setSource] = useState(sources[0]);
    const [format, setFormat] = useState(formats[0]);
    const [options, setOptions] = useState(fullOptions);

    return (
        <Stack>
            <Group>
                <TextInput
                    label="Character"
                    maxLength={1}
                    value={characterString}
                    onChange={(event) =>
                        setCharacterString(event.currentTarget.value)
                    }
                />
                <Select
                    label="Source"
                    data={sources}
                    allowDeselect={false}
                    value={source}
                    onChange={(value) => {
                        if (value) {
                            setSource(value);
                        }
                    }}
                />
                <Select
                    label="Format"
                    data={formats}
                    allowDeselect={false}
                    value={format}
                    onChange={(value) => {
                        if (value) {
                            setFormat(value);
                        }
                    }}
                />
                <Checkbox
                    label="Include Grid"
                    checked={options.includeGrid}
                    onChange={(event) =>
                        setOptions({
                            ...options,
                            includeGrid: event.currentTarget.checked,
                        })
                    }
                />
                <ColorInput
                    label="Grid Color"
                    value={options.gridColor}
                    onChange={(value) =>
                        setOptions({ ...options, gridColor: value })
                    }
                />
                <NumberInput
                    label="Grid Rows"
                    min={1}
                    step={1}
                    value={options.gridRows}
                    onChange={(value) => {
                        if (
                            typeof value === "number" &&
                            Number.isFinite(value)
                        ) {
                            setOptions({ ...options, gridRows: value });
                        }
                    }}
                />
                <NumberInput
                    label="Grid Columns"
                    min={1}
                    step={1}
                    value={options.gridColumns}
                    onChange={(value) => {
                        if (
                            typeof value === "number" &&
                            Number.isFinite(value)
                        ) {
                            setOptions({ ...options, gridColumns: value });
                        }
                    }}
                />
                <Checkbox
                    label="Include Background"
                    checked={options.includeBackground}
                    onChange={(event) =>
                        setOptions({
                            ...options,
                            includeBackground: event.currentTarget.checked,
                        })
                    }
                />
                <ColorInput
                    label="Background Color"
                    value={options.backgroundColor}
                    onChange={(value) =>
                        setOptions({ ...options, backgroundColor: value })
                    }
                />
                <Checkbox
                    label="Include Preview"
                    checked={options.includePreview}
                    onChange={(event) =>
                        setOptions({
                            ...options,
                            includePreview: event.currentTarget.checked,
                        })
                    }
                />
                <ColorInput
                    label="Preview Color"
                    value={options.previewColor}
                    onChange={(value) =>
                        setOptions({ ...options, previewColor: value })
                    }
                />
                <ColorInput
                    label="Stroke Color"
                    value={options.strokeColor}
                    onChange={(value) =>
                        setOptions({ ...options, strokeColor: value })
                    }
                />
                <NumberInput
                    label="Pause Ratio"
                    min={0}
                    max={0.99}
                    step={0.01}
                    value={options.pauseRatio}
                    onChange={(value) => {
                        if (
                            typeof value === "number" &&
                            Number.isFinite(value)
                        ) {
                            setOptions({ ...options, pauseRatio: value });
                        }
                    }}
                />
                <NumberInput
                    label="Total Stroke Duration"
                    min={1}
                    step={1}
                    value={options.totalStrokeDuration}
                    onChange={(value) => {
                        if (
                            typeof value === "number" &&
                            Number.isFinite(value)
                        ) {
                            setOptions({
                                ...options,
                                totalStrokeDuration: value,
                            });
                        }
                    }}
                />
            </Group>
            <StrokesRender
                strokes={strokes}
                characterString={characterString}
                source={source}
                format={format}
                options={options}
            />
        </Stack>
    );
}
