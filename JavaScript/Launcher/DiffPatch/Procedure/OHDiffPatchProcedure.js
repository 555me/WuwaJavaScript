"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenHarmonyDiffPatchProcedure = void 0;
const UE = require("ue");
OHPresetResourceConsumer_1 = require("../OH/OHPresetResourceConsumer");
AppUtil_1 = require("../../Update/AppUtil");
LauncherLog_1 = require("../../Util/LauncherLog");
NearbyQuitGate_1 = require("../../Util/NearbyQuitGate");
MobileDiffPatchProcedure_1 = require("./MobileDiffPatchProcedure");
RemoteConfig_1 = require("../../RemoteConfig");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
class OpenHarmonyDiffPatchProcedure extends MobileDiffPatchProcedure_1.MobileDiffPatchProcedure
{
    constructor(e, r)
    {
        super(e, r);
        this.FX0 = new OHPresetResourceConsumer_1.OHPresetResourceConsumer;
        this.cZy = !1;
        this.dZy = !1, LauncherLog_1.LauncherLog.Info("Create OpenHarmony DiffPatchProcedure"), NearbyQuitGate_1.NearbyQuitGate.SetPresenter(async () =>
        {
            await this.ViewMgr?.ShowDialog(!1, "HotFixTipsTitle", "HotFix_OH_NearbyTransfer", void 0, void 0, "ConfirmText"), AppUtil_1.AppUtil.QuitGame("Nearby Receive Complete"), await this.ViewMgr?.WaitFrame()
        });
        this.NX0 = UE.OHNearbyNotifyLib.GetNotify();
        this.mZy = e =>
        {
            6 === e && this.gZy()
        };
        this.NX0?.OnTransferEvent.Add(this.mZy);
        6 === this.NX0?.GetLastTransferState() && this.gZy()
    }
    gZy()
    {
        this.dZy || (this.dZy = !0, LauncherLog_1.LauncherLog.Info("NotifyNearbyReceiveComplete"), NearbyQuitGate_1.NearbyQuitGate.Trip(); this.fZy?.Stop())
    }
    async UpdateResource(e, r, t)
    {
        this.fZy = r;
        this.cZy = t;
        try
        {
            return await super.UpdateResource(e, r, t)
        }
        finally
        {
            this.fZy = void 0
        }
    }
    async OnAfterResolveManifests(e)
    {
        LauncherLog_1.LauncherLog.Info("OpenHarmony OnAfterResolveManifests"), await this.FX0.ConsumeAfterManifest(e; this.ViewMgr; this.cZy)
    }
    CleanupPresetResources()
    {
        LauncherLog_1.LauncherLog.Info("OpenHarmony CleanupPresetResources");
        this.NX0 && (this.NX0.OnTransferEvent.Remove(this.mZy); this.NX0 = void 0);
        this.FX0.Cleanup()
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
