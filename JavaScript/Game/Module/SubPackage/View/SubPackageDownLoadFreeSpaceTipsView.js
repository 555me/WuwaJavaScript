"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubPackageDownLoadFreeSpaceTipsView = void 0;
const UE = require("ue"),
    VideoResUpdate_1 = require("../../../../Launcher/DiffPatch/Update/VideoResUpdate"),
    ResourceUpdateManager_1 = require("../../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class SubPackageDownLoadFreeSpaceTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.KFm = 0, this.uHe = () => {
            0 < ModelManager_1.ModelManager.SubPackageDownLoadModel.GetAllCanClearSpace() &&
                ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() ? UiManager_1.UiManager
                .OpenView("SubPackageDownLoadMobileClearPopView", this.KFm) : this.CloseMe()
        }, this.L3e = () => {
            var e = VideoResUpdate_1.VideoResUpdate.GetFreeSpace();
            ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageSpace(this.KFm) -
                ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(this
                .KFm) < e ? (ControllerHolder_1.ControllerHolder.SubPackageController
                    .PrioritySubPackageDownLoading([this.KFm]), this.CloseMe()) : (this.Og(), this.ZGe())
        }, this.Ao0 = () => {
            this.Og(), this.ZGe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [2, this.uHe],
            [3, this.L3e]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshSubPackClearData, this.Ao0)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshSubPackClearData, this.Ao0)
    }
    OnStart() {
        this.KFm = this.OpenParam, ModelManager_1.ModelManager.SubPackageDownLoadModel.HaveTipsOutOfSpaceList
            .push(this.KFm);
        var e = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageSpace(this.KFm) -
            ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(this.KFm);
        ControllerHolder_1.ControllerHolder.SubPackageController.ReportSubPackageOutOfSpaceLogEvent(this.KFm, e,
            VideoResUpdate_1.VideoResUpdate.GetFreeSpace())
    }
    OnBeforeShow() {
        this.Og(), this.ZGe()
    }
    Og() {
        var e = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageSpace(this.KFm) -
            ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(this.KFm),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "DownLoadText_NeedSpace", ModelManager_1
                    .ModelManager.SubPackageDownLoadModel.ByteConverter(e)), VideoResUpdate_1.VideoResUpdate
                .GetFreeSpace());
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "DownLoadText_LeftSpace",
            `<color=#c25757>${ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e)}</color>`
            )
    }
    ZGe() {
        var e = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetAllCanClearSpace();
        0 < e && ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() ? LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(6), "SubPackageCanClearButton", ModelManager_1.ModelManager
                .SubPackageDownLoadModel.ByteConverter(e)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                6), "SubPackageHaveNoSpaceClear"), this.GetButton(2)
            .SetSelfInteractive(0 < e)
    }
}
exports.SubPackageDownLoadFreeSpaceTipsView = SubPackageDownLoadFreeSpaceTipsView;
//# sourceMappingURL=SubPackageDownLoadFreeSpaceTipsView.js.map
