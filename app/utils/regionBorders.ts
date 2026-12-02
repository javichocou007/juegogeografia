import { CONCELLOS_PATHS, type ConcelloId } from "../data/concellos";
import {
    CONCELLOS_POR_COMARCA,
    CONCELLOS_POR_PROVINCIA,
    type Comarca,
    type Provincia,
} from "../data/comarcas";

const PATH_BY_ID: ReadonlyMap<ConcelloId, string> = new Map(
    CONCELLOS_PATHS.map((concello) => [concello.id, concello.d])
);

const provinciaBorderCache = new Map<Provincia, string>();
const comarcaBorderCache = new Map<Comarca, string>();

interface BoundaryNeighbor {
    to: string;
    key: string;
}

/**
 * Calcula el contorno exterior SVG (en uno o varios lazos cerrados `M ... Z`)
 * para un conjunto de concellos, cancelando las aristas interiores compartidas.
 */
function computeOuterBorderPath(concellos: readonly ConcelloId[]): string {
    const edgeCounts = new Map<string, number>();
    const edgeEndpoints = new Map<string, readonly [string, string]>();

    for (const id of concellos) {
        const d = PATH_BY_ID.get(id);
        if (!d) continue;

        const subpaths = d.split("Z");
        for (const rawSubpath of subpaths) {
            const trimmed = rawSubpath.trim();
            if (!trimmed) continue;

            const tokens = trimmed.slice(1).trim().split(/\s+/);
            const numPts = tokens.length >> 1;
            if (numPts < 2) continue;

            let prev = `${tokens[(numPts - 1) * 2]} ${tokens[(numPts - 1) * 2 + 1]}`;
            for (let i = 0; i < numPts; i++) {
                const curr = `${tokens[i * 2]} ${tokens[i * 2 + 1]}`;
                if (curr !== prev) {
                    const key = prev < curr ? `${prev}|${curr}` : `${curr}|${prev}`;
                    const nextCount = (edgeCounts.get(key) ?? 0) + 1;
                    edgeCounts.set(key, nextCount);
                    if (nextCount === 1) {
                        edgeEndpoints.set(key, [prev, curr]);
                    }
                }
                prev = curr;
            }
        }
    }

    const adj = new Map<string, BoundaryNeighbor[]>();
    for (const [key, count] of edgeCounts.entries()) {
        if (count !== 1) continue;
        const endpoints = edgeEndpoints.get(key);
        if (!endpoints) continue;

        const [a, b] = endpoints;
        let listA = adj.get(a);
        if (!listA) {
            listA = [];
            adj.set(a, listA);
        }
        listA.push({ to: b, key });

        let listB = adj.get(b);
        if (!listB) {
            listB = [];
            adj.set(b, listB);
        }
        listB.push({ to: a, key });
    }

    const used = new Set<string>();
    const loops: string[] = [];

    for (const [start, neighbors] of adj.entries()) {
        for (const firstEdge of neighbors) {
            if (used.has(firstEdge.key)) continue;

            const pts: string[] = [start];
            let curr = start;
            let edge: BoundaryNeighbor | undefined = firstEdge;

            while (edge) {
                used.add(edge.key);
                curr = edge.to;
                if (curr === start) break;
                pts.push(curr);

                const nextNeighbors = adj.get(curr);
                edge = nextNeighbors?.find((candidate) => !used.has(candidate.key));
            }

            loops.push(`M ${pts.join(" ")} Z`);
        }
    }

    return loops.join(" ");
}

export function getProvinciaBorderPath(provincia: Provincia): string {
    const cached = provinciaBorderCache.get(provincia);
    if (cached !== undefined) return cached;

    const borderPath = computeOuterBorderPath(CONCELLOS_POR_PROVINCIA[provincia]);
    provinciaBorderCache.set(provincia, borderPath);
    return borderPath;
}

export function getComarcaBorderPath(comarca: Comarca): string {
    const cached = comarcaBorderCache.get(comarca);
    if (cached !== undefined) return cached;

    const borderPath = computeOuterBorderPath(CONCELLOS_POR_COMARCA[comarca]);
    comarcaBorderCache.set(comarca, borderPath);
    return borderPath;
}
