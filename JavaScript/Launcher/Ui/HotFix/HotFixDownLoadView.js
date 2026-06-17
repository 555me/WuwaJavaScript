"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotFixDownLoadView = void 0;
const LauncherConfigLib_1 = require("../../Define/LauncherConfigLib"),
    VideoResUpdate_1 = require("../../DiffPatch/Update/VideoResUpdate"),
    HotPatchLogReport_1 = require("../../HotPatchLogReport"),
    HotPatchInputDefine_1 = require("../../PlayerInput/HotPatchInputDefine"),
    HotPatchInputManager_1 = require("../../PlayerInput/HotPatchInputManager"),
    ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LaunchComponentsAction_1 = require("../LaunchComponentsAction"),
    HotFixBtnUiItem_1 = require("./HotFixBtnUiItem"),
    HotFixLayout_1 = require("./HotFixLayout"),
    HotFixManager_1 = require("./HotFixManager"),
    mbBytes = BigInt(1048576);
class HotFixDownLoadView extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.HF1 = -1, this.rN1 = void 0, this.ebl = void 0, this
            .SetFreeSpaceTipsPopActiveCallBack = void 0, this.SetClearSubPackagePopActiveCallBack = void 0, this
            .kqe = (t, e) => {
                this.ebl?.SetToggleState(0), this.ebl = e, this.QF1(t)
            }, this.$ct = (t, e) => {
                0 !== t && HotPatchInputDefine_1.axisMappings.手柄右摇杆垂直方向 === e && this
                    .GetUiScrollViewWithScrollBar(12)
                    .SetVelocity(t * HotPatchInputDefine_1.SCROLLBAR_INTERVAL)
            }, this.Srt = (t, e) => {
                t && ("手柄左边上键" !== e && "手柄左摇杆上" !== e || this._5c(), "手柄左边下键" !== e && "手柄左摇杆下" !== e || this
                    .l5c())
            }
    }
    OnStart() {
        var t = this.AttachElement(8, HotFixBtnUiItem_1.HotFixBtnUiItem);
        t.BindClickCallback(() => {
            LauncherLog_1.LauncherLog.Info("HotFixDownLoadView ClickBtnCallback", [
                "this.SelectTabIndex", this.HF1
            ]), HotFixManager_1.HotFixManager.ResDownLoadType = this.HF1;
            var t = Number(ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetResSize(this.HF1)),
                e = (HotFixManager_1.HotFixManager.NeedDownLoadByte = t, VideoResUpdate_1.VideoResUpdate
                    .GetFreeSpace());
            t <= e ? (HotFixManager_1.HotFixManager.DownLoadViewChoseDoneCallBack?.(), HotFixManager_1
                    .HotFixManager.FreeSpaceCheckDoneCallBack?.()) : this.SetFreeSpaceTipsPopActive(!0),
                this.SetActive(!1)
        }), t.SetText("Download_DownLoadBtnText");
        this.AttachElement(9, HotFixBtnUiItem_1.HotFixBtnUiItem)
            .BindClickCallback(() => {
                this.SetClearSubPackagePopActiveCallBack?.(!0, () => {
                    this.SetActive(!0)
                });
                var t = HotFixManager_1.HotFixManager.GetAllCanClearSpace();
                new HotPatchLogReport_1.InitialMobileResCleanUpViewStateLog(Number(t / mbBytes),
                        HotFixManager_1.HotFixManager.LoginData?.Uid ?? "", ResourceUpdateManager_1
                        .ResourceDiffUpdaterManager.TraceId.toString(), 1)
                    .Report(), this.SetActive(!1)
            });
        var t = this.GetLayout(1),
            e = this.GetItem(0)
            .GetOwner();
        this.rN1 = new HotFixLayout_1.HotFixLayout(t, () => {
            var t = new HotFixDownLoadTabItem;
            return t.OnClickExtendToggleCallBack = this.kqe, t
        }, e), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(11),
            "PrefabTextItem_1851234659_Text")
    }
    OnHide() {
        HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAxis(HotPatchInputDefine_1.axisMappings
                .手柄右摇杆垂直方向, this.$ct), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction(
                "手柄左摇杆上", this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左摇杆下",
                this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左边上键", this
            .Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左边下键", this.Srt)
    }
    OnShow() {
        var e = [];
        for (let t = 1; t <= 2; t++) {
            var a = {
                TabId: t
            };
            e.push(a)
        }
        this.rN1.RefreshByData(e), this.rN1.GetLayoutItemByIndex(0)
            .Select();
        var t = HotFixManager_1.HotFixManager.GetAllCanClearSpace(),
            i = (this.GetButton(9)
                .SetSelfInteractive(0 < t), this.GetElement(9));
        0 < t ? i.SetText("HotFixSubPackageClearButton_Out", HotFixManager_1.HotFixManager.ByteConverter(t)) : i
            .SetText("HotFixSubPackageHaveNoSpaceClear"), HotPatchInputManager_1.HotPatchInputManager
            .RegisterInputAxis(HotPatchInputDefine_1.axisMappings.手柄右摇杆垂直方向, this.$ct), HotPatchInputManager_1
            .HotPatchInputManager.RegisterInputAction("手柄左摇杆上", this.Srt), HotPatchInputManager_1
            .HotPatchInputManager.RegisterInputAction("手柄左摇杆下", this.Srt), HotPatchInputManager_1
            .HotPatchInputManager.RegisterInputAction("手柄左边上键", this.Srt), HotPatchInputManager_1
            .HotPatchInputManager.RegisterInputAction("手柄左边下键", this.Srt)
    }
    QF1(t) {
        this.HF1 = t;
        t = LauncherConfigLib_1.LauncherConfigLib.GetDownLoadTabConfig(t + ""), HotFixManager_1.HotFixManager
            .SetLocalText(this.GetText(2), t.ContentTitle), HotFixManager_1.HotFixManager.SetLocalText(this
                .GetText(3), t.Content), t = VideoResUpdate_1.VideoResUpdate.GetFreeSpace();
        t > ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetResSize(this.HF1) ? HotFixManager_1
            .HotFixManager.SetLocalText(this.GetText(4), "DownLoadText_LeftSpace",
                `<color=#36cd33>${HotFixManager_1.HotFixManager.ByteConverter(t)}</color>`) : HotFixManager_1
            .HotFixManager.SetLocalText(this.GetText(4), "DownLoadText_LeftSpace",
                `<color=#c25757>${HotFixManager_1.HotFixManager.ByteConverter(t)}</color>`)
    }
    SetFreeSpaceTipsPopActive(t) {
        this.SetFreeSpaceTipsPopActiveCallBack?.(t), LauncherLog_1.LauncherLog.Info(
            "SetHotFixDownLoadFreeSpaceTipsViewActive", ["value", t])
    }
    _5c() {
        this.D41(Math.max(0, this.HF1 - 1 - 1))
    }
    l5c() {
        this.D41(Math.min(1, this.HF1 - 1 + 1))
    }
    D41(t) {
        this.rN1.GetLayoutItemByIndex(t)
            .Select()
    }
}
exports.HotFixDownLoadView = HotFixDownLoadView;
class HotFixDownLoadTabItem extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.vua = 0, this.OnClickExtendToggleCallBack = void 0
    }
    SetRootActor(t) {
        this.SetRootActorLaunchComponentsAction(t)
    }
    OnStart() {
        const e = this.GetExtendToggle(0);
        e.OnStateChange.Add(t => {
            1 === t && this.OnClickExtendToggleCallBack && this.OnClickExtendToggleCallBack(this.vua, e)
        })
    }
    Refresh(t) {
        this.vua = t.TabId;
        t = LauncherConfigLib_1.LauncherConfigLib.GetDownLoadTabConfig(this.vua + ""), HotFixManager_1
            .HotFixManager.SetLocalText(this.GetText(1), t?.Title), t = ResourceUpdateManager_1
            .ResourceDiffUpdaterManager.GetResSize(this.vua);
        this.GetText(2)
            .SetText(HotFixManager_1.HotFixManager.ByteConverter(t)), LauncherLog_1.LauncherLog.Info(
                "HotFixDownLoadTabItem", ["byte", t])
    }
    Select() {
        this.GetExtendToggle(0)
            .SetToggleState(1, !0)
    }
}
//# sourceMappingURL=HotFixDownLoadView.js.map
