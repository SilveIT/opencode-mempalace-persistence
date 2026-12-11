import { Plugin as PluginV2 } from "@opencode/plugin";
declare function resolveMcpBin(opts?: {
    env?: Record<string, string | undefined>;
    home?: string;
    platform?: string;
}): string;
declare function mcpServerEntry(bin: string): Record<string, unknown>;
declare function registerMcpServer(existing: any, bin: string, opts?: {
    manual?: string;
}): {
    entry: Record<string, unknown> | null;
    reason: string;
};
declare function procArgv(pid: number): string[] | null;
declare function procState(pid: number): string | null;
declare function procAlive(pid: number): boolean;
declare function procParent(pid: number): number | null;
declare function reapDetachedMines(): number[];
declare function server({ client }: any): Promise<any>;
declare const _default: {
    id: string;
    setup: (context: PluginV2.Context) => Promise<PluginV2.Cleanup | void> | PluginV2.Cleanup | void;
    server: typeof server;
};
export default _default;
export { resolveMcpBin, mcpServerEntry, registerMcpServer, procArgv, procState, procAlive, procParent, reapDetachedMines, };
