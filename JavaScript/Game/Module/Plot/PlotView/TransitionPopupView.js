"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TransitionPopupView = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    TransitionPopupById_1 = require("../../../../Core/Define/ConfigQuery/TransitionPopupById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class TransitionPopupView extends UiViewBase_1.UiViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        var e = this.OpenParam,
            e = TransitionPopupById_1.configTransitionPopupById.GetConfig(e.BoardId),
            i = this.GetText(0),
            r = this.GetText(1);
        e ? (e.Title ? i?.ShowTextNew(e.Title) : i?.SetUIActive(!1), e.ContentText ? r?.ShowTextNew(e
            .ContentText) : r?.SetUIActive(!1)) : (i?.SetUIActive(!1), r?.SetUIActive(!1))
    }
    OnAfterShow() {
        TimerSystem_1.TimerSystem.Delay(() => {
                this.CloseMe()
            }, ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TransitionPopupTime * CommonDefine_1
            .MILLIONSECOND_PER_SECOND)
    }
}
exports.TransitionPopupView = TransitionPopupView;
//# sourceMappingURL=TransitionPopupView.js.map
