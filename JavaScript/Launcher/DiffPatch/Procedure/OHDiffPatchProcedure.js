"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenHarmonyDiffPatchProcedure = void 0;
const UE = require("ue"),
    OHPresetResourceConsumer_1 = require("../OH/OHPresetResourceConsumer"),
    BaseDiffPatchProcedure_1 = require("./BaseDiffPatchProcedure"),
    puerts_1 = require("puerts"),
    AppUtil_1 = require("../../Update/AppUtil"),
    LauncherLog_1 = require("../../Util/LauncherLog");
class OpenHarmonyDiffPatchProcedure extends BaseDiffPatchProcedure_1.BaseDiffPatchProcedure {
    constructor(e, r) {
        super(e, r), this.TQ0 = new OHPresetResourceConsumer_1.OHPresetResourceConsumer, LauncherLog_1
            .LauncherLog.Info("Create OpenHarmony DiffPatchProcedure"), this.RQ0 = UE.OHNearbyNotifyLib
            .GetNotify(), this.LQ0 = () => {
                this.wQ0()
            }, this.RQ0?.SetCompleteCallback((0, puerts_1.toManualReleaseDelegate)(this.LQ0))
    }
    async wQ0() {
        LauncherLog_1.LauncherLog.Info("NotifyNearbyReceiveComplete"), await this.ViewMgr?.ShowDialog(!1,
                "HotFixTipsTitle", "HotFix_OH_NearbyTransfer", void 0, void 0, "ConfirmText"), AppUtil_1.AppUtil
            .QuitGame("Nearby Receive Complete"), await this.ViewMgr?.WaitFrame()
    }
    async OnAfterResolveManifests(e) {
        LauncherLog_1.LauncherLog.Info("OpenHarmony OnAfterResolveManifests"), await this.TQ0
            .ConsumeAfterManifest(e, this.ViewMgr)
    }
    CleanupPresetResources() {
        LauncherLog_1.LauncherLog.Info("OpenHarmony CleanupPresetResources"), this.RQ0 && ((0, puerts_1
            .releaseManualReleaseDelegate)(this.LQ0), this.RQ0 = void 0), this.TQ0.Cleanup()
    }
}
exports.OpenHarmonyDiffPatchProcedure = OpenHarmonyDiffPatchProcedure;
//# sourceMappingURL=OHDiffPatchProcedure.js.map
