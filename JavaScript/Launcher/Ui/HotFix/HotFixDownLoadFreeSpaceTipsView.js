"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotFixDownLoadFreeSpaceTipsView = void 0;
const VideoResUpdate_1 = require("../../DiffPatch/Update/VideoResUpdate"),
    Platform_1 = require("../../Platform/Platform"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LaunchComponentsAction_1 = require("../LaunchComponentsAction"),
    HotFixBtnUiItem_1 = require("./HotFixBtnUiItem"),
    HotFixManager_1 = require("./HotFixManager");
class HotFixDownLoadFreeSpaceTipsView extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.SetDownLoadActiveCallBack = void 0, this.SetClearSubPackagePopActiveCallBack = void 0, this.otp = BigInt(0)
    }
    OnStart() {
        this.AttachElement(2, HotFixBtnUiItem_1.HotFixBtnUiItem).BindClickCallback(() => {
            LauncherLog_1.LauncherLog.Info("HotFixDownLoadFreeSpaceTipsView CancelBtn"), 0 < this.otp && Platform_1.Platform.IsMobilePlatform() && this.SetClearSubPackagePopActiveCallBack?.(!0, () => {
                this.SetActive(!0)
            }), this.SetActive(!1)
        }), this.AttachElement(3, HotFixBtnUiItem_1.HotFixBtnUiItem).BindClickCallback(() => {
            LauncherLog_1.LauncherLog.Info("HotFixDownLoadFreeSpaceTipsView ConfirmBtn"), this.Og();
            var t = VideoResUpdate_1.VideoResUpdate.GetFreeSpace();
            HotFixManager_1.HotFixManager.NeedDownLoadByte < t ? (HotFixManager_1.HotFixManager.DownLoadViewChoseDoneCallBack?.(), this.SetActive(!1)) : this.Og()
        }), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(5), "Download_NoSpace"), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(6), "Download_Retry"), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(8), "Download_DownLoadBtnRetry")
    }
    OnShow() {
        this.Og(), this.otp = HotFixManager_1.HotFixManager.GetAllCanClearSpace();
        var t = this.GetElement(3);
        this.GetButton(3).SetSelfInteractive(0 < this.otp), 0 < this.otp && Platform_1.Platform.IsMobilePlatform() ? t.SetText("HotFixSubPackageClearButton_Out", HotFixManager_1.HotFixManager.ByteConverter(this.otp)) : t.SetText("HotFixSubPackageHaveNoSpaceClear")
    }
    Og() {
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(0), "DownLoadText_NeedSpace", HotFixManager_1.HotFixManager.ByteConverter(HotFixManager_1.HotFixManager.NeedDownLoadByte));
        var t = VideoResUpdate_1.VideoResUpdate.GetFreeSpace();
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), "DownLoadText_LeftSpace", `<color=#c25757>${HotFixManager_1.HotFixManager.ByteConverter(t)}</color>`)
    }
}
exports.HotFixDownLoadFreeSpaceTipsView = HotFixDownLoadFreeSpaceTipsView;
//# sourceMappingURL=HotFixDownLoadFreeSpaceTipsView.js.map