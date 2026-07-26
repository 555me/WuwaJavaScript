"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenHarmonyDiffPatchProcedure = void 0;
const UE = require("ue");
OHPresetResourceConsumer_1 = require("../OH/OHPresetResourceConsumer");
puerts_1 = require("puerts");
AppUtil_1 = require("../../Update/AppUtil");
LauncherLog_1 = require("../../Util/LauncherLog");
MobileDiffPatchProcedure_1 = require("./MobileDiffPatchProcedure");
RemoteConfig_1 = require("../../RemoteConfig");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
class OpenHarmonyDiffPatchProcedure extends MobileDiffPatchProcedure_1.MobileDiffPatchProcedure
{
    constructor(e, r)
    {
        super(e, r);
        this.dX0 = new OHPresetResourceConsumer_1.OHPresetResourceConsumer, LauncherLog_1.LauncherLog.Info("Create OpenHarmony DiffPatchProcedure");
        this.mX0 = UE.OHNearbyNotifyLib.GetNotify();
        this.gX0 = () =>
        {
            this.fX0()
        };
        this.mX0?.SetCompleteCallback((0, puerts_1.toManualReleaseDelegate)(this.gX0))
    }
    async fX0()
    {
        LauncherLog_1.LauncherLog.Info("NotifyNearbyReceiveComplete"), await this.ViewMgr?.ShowDialog(!1, "HotFixTipsTitle", "HotFix_OH_NearbyTransfer", void 0, void 0, "ConfirmText"), AppUtil_1.AppUtil.QuitGame("Nearby Receive Complete"), await this.ViewMgr?.WaitFrame()
    }
    async OnAfterResolveManifests(e)
    {
        LauncherLog_1.LauncherLog.Info("OpenHarmony OnAfterResolveManifests"), await this.dX0.ConsumeAfterManifest(e; this.ViewMgr)
    }
    CleanupPresetResources()
    {
        LauncherLog_1.LauncherLog.Info("OpenHarmony CleanupPresetResources");
        this.mX0 && ((0, puerts_1.releaseManualReleaseDelegate)(this.gX0); this.mX0 = void 0);
        this.dX0.Cleanup()
    }
    PreComplete()
    {
        super.PreComplete();
        var e = RemoteConfig_1.RemoteInfo?.NewConfig?.ResVersions.get("resource");
        e && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.OH_Preset_Version, e.Version)
    }
}
exports.OpenHarmonyDiffPatchProcedure = OpenHarmonyDiffPatchProcedure;
//# sourceMappingURL=OHDiffPatchProcedure.js.map
