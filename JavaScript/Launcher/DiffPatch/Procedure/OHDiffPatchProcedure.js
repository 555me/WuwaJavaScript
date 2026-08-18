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
        this.dX0 = new OHPresetResourceConsumer_1.OHPresetResourceConsumer;
        this.Cpy = !1;
        this.ppy = !1, LauncherLog_1.LauncherLog.Info("Create OpenHarmony DiffPatchProcedure"), NearbyQuitGate_1.NearbyQuitGate.SetPresenter(async () =>
        {
            await this.ViewMgr?.ShowDialog(!1, "HotFixTipsTitle", "HotFix_OH_NearbyTransfer", void 0, void 0, "ConfirmText"), AppUtil_1.AppUtil.QuitGame("Nearby Receive Complete"), await this.ViewMgr?.WaitFrame()
        });
        this.mX0 = UE.OHNearbyNotifyLib.GetNotify();
        this.vpy = e =>
        {
            6 === e && this.ypy()
        };
        this.mX0?.OnTransferEvent.Add(this.vpy);
        6 === this.mX0?.GetLastTransferState() && this.ypy()
    }
    ypy()
    {
        this.ppy || (this.ppy = !0, LauncherLog_1.LauncherLog.Info("NotifyNearbyReceiveComplete"), NearbyQuitGate_1.NearbyQuitGate.Trip(); this.Spy?.Stop())
    }
    async UpdateResource(e, r, t)
    {
        this.Spy = r;
        this.Cpy = t;
        try
        {
            return await super.UpdateResource(e, r, t)
        }
        finally
        {
            this.Spy = void 0
        }
    }
    async OnAfterResolveManifests(e)
    {
        LauncherLog_1.LauncherLog.Info("OpenHarmony OnAfterResolveManifests"), await this.dX0.ConsumeAfterManifest(e; this.ViewMgr; this.Cpy)
    }
    CleanupPresetResources()
    {
        LauncherLog_1.LauncherLog.Info("OpenHarmony CleanupPresetResources");
        this.mX0 && (this.mX0.OnTransferEvent.Remove(this.vpy); this.mX0 = void 0);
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
