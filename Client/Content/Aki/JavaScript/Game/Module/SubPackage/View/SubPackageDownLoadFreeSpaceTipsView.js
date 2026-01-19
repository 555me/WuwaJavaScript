"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubPackageDownLoadFreeSpaceTipsView = void 0;
const UE = require("ue"),
    VideoResUpdate_1 = require("../../../../Launcher/DiffPatch/Update/VideoResUpdate"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class SubPackageDownLoadFreeSpaceTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.xGm = 0, this.uHe = () => {
            this.CloseMe()
        }, this.L3e = () => {
            var e = VideoResUpdate_1.VideoResUpdate.GetFreeSpace();
            ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageSpace(this.xGm) - ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(this.xGm) < e ? (ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading([this.xGm]), this.CloseMe()) : this.Og()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIText]
        ], this.BtnBindInfo = [
            [2, this.uHe],
            [3, this.L3e]
        ]
    }
    OnStart() {
        this.xGm = this.OpenParam, this.xGm && this.Og(), ModelManager_1.ModelManager.SubPackageDownLoadModel.HaveTipsOutOfSpaceList.push(this.xGm);
        var e = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageSpace(this.xGm) - ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(this.xGm);
        ControllerHolder_1.ControllerHolder.SubPackageController.ReportSubPackageOutOfSpaceLogEvent(this.xGm, e, VideoResUpdate_1.VideoResUpdate.GetFreeSpace())
    }
    OnBeforeShow() {
        this.ChildPopView?.PopItem?.SetBackBtnShowState(!1)
    }
    Og() {
        var e = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageSpace(this.xGm) - ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(this.xGm),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "DownLoadText_NeedSpace", ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e)), VideoResUpdate_1.VideoResUpdate.GetFreeSpace());
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "DownLoadText_LeftSpace", `<color=#c25757>${ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e)}</color>`)
    }
}
exports.SubPackageDownLoadFreeSpaceTipsView = SubPackageDownLoadFreeSpaceTipsView;
//# sourceMappingURL=SubPackageDownLoadFreeSpaceTipsView.js.map