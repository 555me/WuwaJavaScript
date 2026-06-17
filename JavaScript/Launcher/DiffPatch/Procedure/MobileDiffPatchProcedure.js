"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MobileDiffPatchProcedure = void 0;
const LauncherLog_1 = require("../../Util/LauncherLog"),
    LauncherStorageLib_1 = require("../../Util/LauncherStorageLib"),
    BaseDiffPatchProcedure_1 = require("./BaseDiffPatchProcedure");
class MobileDiffPatchProcedure extends BaseDiffPatchProcedure_1.BaseDiffPatchProcedure {
    constructor(r, e) {
        super(r, e)
    }
    async PromptDownload(r, e) {
        return await e.PromptNetwork(r)
    }
    async UpdateResource(e, a, t) {
        if (!e) return super.UpdateResource(e, a, t);
        let i = !0;
        try {
            var o = await a.HasContentOnRemote(),
                c = (i = await a.DownloadManifests(o), i = await a.ResolveManifests(), await this
                    .RegistryExtraPack(a, this.ViewMgr), await this.OnAfterResolveManifests(a), this
                    .GetPatchUpdateMode()),
                [, s, u, n] = await a.AnalyzeRequireFiles(c, this.IsFirstTimeUpdateForPackage(), t);
            this.IsFirstTimeUpdateForPackage() && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(
                LauncherStorageLib_1.ELauncherStorageDeviceKey.MajorVerPatchMode, n);
            let r = 0n;
            for (const w of s) r += w.Size;
            if (!(i = await this.PromptDownload(r, a))) return !1;
            await a.DownloadFiles(s, u, e);
            var [h, f, L] = await a.ExecutePatch();
            r = 0n;
            for (const P of f) r += P.Size;
            if (!(i = await this.PromptDownload(r, a))) return !1;
            await a.DownloadMissFiles(f, L, h, e), await a.MoveSameFiles(), a.ProcessRecord()
        } catch (r) {
            i = !1, r instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("下载资源出异常", r) : LauncherLog_1
                .LauncherLog.Error("下载资源出异常", ["error", r])
        }
        return i
    }
}
exports.MobileDiffPatchProcedure = MobileDiffPatchProcedure;
//# sourceMappingURL=MobileDiffPatchProcedure.js.map
