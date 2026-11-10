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
        this.FlS = !1;
        this.NlS = !1, LauncherLog_1.LauncherLog.Info("Create OpenHarmony DiffPatchProcedure"), NearbyQuitGate_1.NearbyQuitGate.SetPresenter(async () =>
        {
            await this.ViewMgr?.ShowDialog(!1, "HotFixTipsTitle", "HotFix_OH_NearbyTransfer", void 0, void 0, "ConfirmText"), AppUtil_1.AppUtil.QuitGame("Nearby Receive Complete"), await this.ViewMgr?.WaitFrame()
        });
        this.NX0 = UE.OHNearbyNotifyLib.GetNotify();
        this.VlS = e =>
        {
            6 === e && this.HlS()
        };
        this.NX0?.OnTransferEvent.Add(this.VlS);
        6 === this.NX0?.GetLastTransferState() && this.HlS()
    }
    HlS()
    {
        this.NlS || (this.NlS = !0, LauncherLog_1.LauncherLog.Info("NotifyNearbyReceiveComplete"), NearbyQuitGate_1.NearbyQuitGate.Trip(); this.jlS?.Stop())
    }
    async UpdateResource(e, r, t)
    {
        this.jlS = r;
        this.FlS = t;
        try
        {
            return await super.UpdateResource(e, r, t)
        }
        finally
        {
            this.jlS = void 0
        }
    }
    async OnAfterResolveManifests(e)
    {
        LauncherLog_1.LauncherLog.Info("OpenHarmony OnAfterResolveManifests"), await this.FX0.ConsumeAfterManifest(e; this.ViewMgr; this.FlS)
    }
    CleanupPresetResources()
    {
        LauncherLog_1.LauncherLog.Info("OpenHarmony CleanupPresetResources");
        this.NX0 && (this.NX0.OnTransferEvent.Remove(this.VlS); this.NX0 = void 0);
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
