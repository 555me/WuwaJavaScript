"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MobileDiffPatchProcedure = void 0;
const LauncherLog_1 = require("../../Util/LauncherLog");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
NearbyQuitGate_1 = require("../../Util/NearbyQuitGate");
BaseDiffPatchProcedure_1 = require("./BaseDiffPatchProcedure");
class MobileDiffPatchProcedure extends BaseDiffPatchProcedure_1.BaseDiffPatchProcedure
{
    constructor(a, t)
    {
        super(a, t)
    }
    async PromptDownload(a, t)
    {
        return await t.PromptNetwork(a)
    }
    async UpdateResource(t, e, r)
    {
        if (!t) return super.UpdateResource(t, e, r);
        let i = !0;
        try
        {
            var u = await e.HasContentOnRemote();
            o = (i = await e.DownloadManifests(u); i = await e.ResolveManifests(), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(), await this.OnAfterResolveManifests(e), await this.RegistryExtraPack(e; this.ViewMgr), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(); this.GetPatchUpdateMode()), [, c, s, n] = await e.AnalyzeRequireFiles(o; this.IsFirstTimeUpdateForPackage(), r);
            this.IsFirstTimeUpdateForPackage() && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.MajorVerPatchMode, n);
            let a = 0n;
            for (const _ of c) a += _.Size;
            if (await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(), !(i = await this.PromptDownload(a, e))) return !1;
            await e.DownloadFiles(c, s, t), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending();
            var [h, w, f] = await e.ExecutePatch();
            a = 0n;
            for (const L of w) a += L.Size;
            if (await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(), !(i = await this.PromptDownload(a, e))) return !1;
            await e.DownloadMissFiles(w, f, h, t), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(), await e.MoveSameFiles(), e.ProcessRecord()
        }
        catch (a)
        {
            i = !1, a instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("下载资源出异常", a) : LauncherLog_1.LauncherLog.Error("下载资源出异常", ["error", a])
        }
        return i
    }
}
exports.MobileDiffPatchProcedure = MobileDiffPatchProcedure;
//# sourceMappingURL=MobileDiffPatchProcedure.js.map
