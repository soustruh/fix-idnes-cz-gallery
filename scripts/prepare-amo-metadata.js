import { writeFileSync } from "node:fs";

const notes = process.env.RELEASE_NOTES;
const metadataPath = `${process.env.RUNNER_TEMP}/amo-metadata.json`;
if (!notes?.trim()) {
    throw new Error("Add release notes to the GitHub release before publishing");
}

const metadata = {
    version: {
        release_notes: {
            "en-US": notes,
        },
    },
};
writeFileSync(metadataPath, JSON.stringify(metadata));
