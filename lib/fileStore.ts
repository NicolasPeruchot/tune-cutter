import * as FileSystem from "expo-file-system";
import * as SecureStore from "expo-secure-store";

const SONGS_KEY = "songs";

export type CachedFile = { uri: string; name: string };

async function readSongsList(): Promise<number[]> {
    try {
        const txt = await SecureStore.getItemAsync(SONGS_KEY);
        if (!txt) return [];
        return txt.split("-").map(s => parseInt(s, 10)).filter(n => !Number.isNaN(n));
    } catch (err) {
        console.error("Error reading songs list from SecureStore:", err);
        return [];
    }
}

async function writeSongsList(list: number[]) {
    try {
        const txt = list.join("-");
        await SecureStore.setItemAsync(SONGS_KEY, txt);
    } catch (err) {
        console.error("Error writing songs list to SecureStore:", err);
    }
}

export async function loadCachedFiles(): Promise<CachedFile[]> {
    try {
        const ids = await readSongsList();
        const files: CachedFile[] = [];
        for (const id of ids) {
            try {
                const txt = await SecureStore.getItemAsync(String(id));
                if (!txt) continue;
                const parsed = JSON.parse(txt) as CachedFile;
                files.push(parsed);
            } catch (err) {
                console.warn(`Error reading song ${id} from SecureStore:`, err);
            }
        }
        return files;
    } catch (err) {
        console.error("Error loading cached files:", err);
        return [];
    }
}

export async function persistCachedFiles(list: CachedFile[]) {
    try {
        const existing = await readSongsList();
        const newIds: number[] = [];

        for (let i = 0; i < list.length; i++) {
            const id = i + 1;
            newIds.push(id);
            try {
                await SecureStore.setItemAsync(String(id), JSON.stringify(list[i]));
            } catch (err) {
                console.error(`Error saving song ${id} to SecureStore:`, err);
            }
        }

        for (const id of existing) {
            if (!newIds.includes(id)) {
                try {
                    // attempt to delete the stored file from disk if present
                    try {
                        const txt = await SecureStore.getItemAsync(String(id));
                        if (txt) {
                            const parsed = JSON.parse(txt) as CachedFile;
                            if (parsed && parsed.uri) {
                                try {
                                    await FileSystem.deleteAsync(parsed.uri, { idempotent: true });
                                } catch (err) {
                                    console.warn(`Error deleting file ${parsed.uri} from FS:`, err);
                                }
                            }
                        }
                    } catch (err) {
                        console.warn(`Error reading SecureStore key ${id} before delete:`, err);
                    }
                    await SecureStore.deleteItemAsync(String(id));
                } catch (err) {
                    console.warn(`Error deleting old song key ${id}:`, err);
                }
            }
        }

        await writeSongsList(newIds);
    } catch (err) {
        console.error("Error persisting cached files:", err);
    }
}

export async function addFileFromUri(uri: string, name?: string): Promise<CachedFile> {
    const baseName = (name || `audio-${Date.now()}`).replace(/[^a-zA-Z0-9._-]/g, "_");
    const item: CachedFile = { uri, name: name || baseName };

    try {
        const ids = await readSongsList();
        const nextId = ids.length > 0 ? Math.max(...ids) + 1 : 1;
        ids.push(nextId);
        await SecureStore.setItemAsync(String(nextId), JSON.stringify(item));
        await writeSongsList(ids);
    } catch (err) {
        console.error("Error adding file to SecureStore songs list:", err);
    }

    return item;
}

export async function deleteSongByUri(uri: string) {
    try {
        const ids = await readSongsList();
        const remaining: number[] = [];
        for (const id of ids) {
            try {
                const txt = await SecureStore.getItemAsync(String(id));
                if (!txt) continue;
                const parsed = JSON.parse(txt) as CachedFile;
                if (parsed.uri === uri) {
                    try {
                        // delete physical file if present
                        try {
                            await FileSystem.deleteAsync(parsed.uri, { idempotent: true });
                        } catch (err) {
                            console.warn(`Error deleting file ${parsed.uri} from FS:`, err);
                        }
                        await SecureStore.deleteItemAsync(String(id));
                    } catch (err) {
                        console.warn(`Error deleting SecureStore key ${id}:`, err);
                    }
                } else {
                    remaining.push(id);
                }
            } catch (err) {
                console.warn(`Error processing song ${id} during delete:`, err);
            }
        }

        const filesToKeep: CachedFile[] = [];
        for (const id of remaining) {
            const txt = await SecureStore.getItemAsync(String(id));
            if (txt) {
                try {
                    filesToKeep.push(JSON.parse(txt) as CachedFile);
                } catch (err) {
                }
            }
        }
        await persistCachedFiles(filesToKeep);
    } catch (err) {
        console.error("Error deleting song by uri:", err);
    }
}



