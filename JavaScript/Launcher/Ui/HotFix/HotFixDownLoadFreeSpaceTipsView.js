"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotFixDownLoadFreeSpaceTipsView = void 0;
const VideoResUpdate_1 = require("../../DiffPatch/Update/VideoResUpdate"),
    HotPatchLogReport_1 = require("../../HotPatchLogReport"),
    ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LaunchComponentsAction_1 = require("../LaunchComponentsAction"),
    HotFixBtnUiItem_1 = require("./HotFixBtnUiItem"),
    HotFixManager_1 = require("./HotFixManager"),
    mbBytes = BigInt(1048576);
class HotFixDownLoadFreeSpaceTipsView extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.SetDownLoadActiveCallBack = void 0, this.SetClearSubPackagePopActiveCallBack =
            void 0, this.lfp = BigInt(0)
    }
    OnStart() {
        this.AttachElement(2, HotFixBtnUiItem_1.HotFixBtnUiItem)
            .BindClickCallback(() => {
                this.SetActive(!1), LauncherLog_1.LauncherLog.Info(
                        "HotFixDownLoadFreeSpaceTipsView CancelBtn"), 0 < this.lfp &&
                    ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() ? (this
                        .SetClearSubPackagePopActiveCallBack?.(!0, () => {
                            this.SetActive(!0)
                        }), new HotPatchLogReport_1.InitialMobileResCleanUpViewStateLog(Number(this.lfp /
                                mbBytes), HotFixManager_1.HotFixManager.LoginData?.Uid ?? "",
                            ResourceUpdateManager_1.ResourceDiffUpdaterManager.TraceId.toString(), 2)
                        .Report()) : this.SetDownLoadActiveCallBack?.(!0)
            }), this.AttachElement(3, HotFixBtnUiItem_1.HotFixBtnUiItem)
            .BindClickCallback(() => {
                LauncherLog_1.LauncherLog.Info("HotFixDownLoadFreeSpaceTipsView ConfirmBtn"), this.Og();
                var e = VideoResUpdate_1.VideoResUpdate.GetFreeSpace();
                HotFixManager_1.HotFixManager.NeedDownLoadByte < e ? (HotFixManager_1.HotFixManager
                    .DownLoadViewChoseDoneCallBack?.(), HotFixManager_1.HotFixManager
                    .FreeSpaceCheckDoneCallBack?.(), this.SetActive(!1)) : this.Og()
            }), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(5), "Download_NoSpace"), HotFixManager_1
            .HotFixManager.SetLocalText(this.GetText(6), "Download_Retry"), HotFixManager_1.HotFixManager
            .SetLocalText(this.GetText(8), "Download_DownLoadBtnRetry")
    }
    OnShow() {
        this.Og(), this.lfp = HotFixManager_1.HotFixManager.GetAllCanClearSpace();
        var e = this.GetElement(2);
        this.GetButton(2)
            .SetSelfInteractive(0 < this.lfp), 0 < this.lfp && ResourceUpdateManager_1
            .ResourceDiffUpdaterManager.IsGrayBoxHit() ? (e.SetText("HotFixSubPackageClearButton_Out",
                    HotFixManager_1.HotFixManager.ByteConverter(this.lfp)), new HotPatchLogReport_1
                .StorageAlertLog(Number(this.lfp / mbBytes), HotFixManager_1.HotFixManager.LoginData?.Uid ?? "")
                .Report()) : e.SetText("HotFixSubPackageHaveNoSpaceClear")
    }
    Og() {
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(0), "DownLoadText_NeedSpace", HotFixManager_1
            .HotFixManager.ByteConverter(HotFixManager_1.HotFixManager.NeedDownLoadByte));
        var e = VideoResUpdate_1.VideoResUpdate.GetFreeSpace();
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), "DownLoadText_LeftSpace",
            `<color=#c25757>${HotFixManager_1.HotFixManager.ByteConverter(e)}</color>`)
    }
}
exports.HotFixDownLoadFreeSpaceTipsView = HotFixDownLoadFreeSpaceTipsView;
//# sourceMappingURL=HotFixDownLoadFreeSpaceTipsView.js.map
