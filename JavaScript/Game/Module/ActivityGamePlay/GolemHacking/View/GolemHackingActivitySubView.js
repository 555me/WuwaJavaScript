"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingActivitySubView = void 0;
const UE = require("ue"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../../Activity/View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../Activity/View/SubView/ActivitySubViewGeneralInfo"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
class GolemHackingActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.CommonInfoPanel = void 0, this.iGu = () => {
            ModelManager_1.ModelManager.GameModeModel.IsMulti ? ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId("IntrusionProtocolActivity_CoopBlockTips") :
                UiManager_1.UiManager.OpenView("GolemHackingLevelMainView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIArtText],
            [2, UE.UIText],
            [3, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            e = (this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this
                .CommonInfoPanel.SetData(this.ActivityBaseData), e.push(this.CommonInfoPanel
                    .CreateThenShowByActorAsync(this.GetItem(0)
                        .GetOwner())), await Promise.all(e), this.CommonInfoPanel.SetClickFunc(this.iGu), this
                .CommonInfoPanel.SetBtnText("PrefabTextItem_279519334_Text"), ActivityControllerHolder_1
                .ActivityControllerHolder.GolemHackingController.GetActivityData());
        this.CommonInfoPanel.SetFunctionRedDotVisible(e.RedPointShowState)
    }
    OnRefreshView() {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData(),
            [e, i] = (this.CommonInfoPanel.SetFunctionRedDotVisible(e.RedPointShowState), e
                .GetGroupProgressState());
        this.GetArtText(1)
            ?.SetText("" + e), this.GetText(2)
            ?.SetText("" + i), this.GetTexture(3)
            ?.SetFillAmount(e / i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshCommonActivityRedDot, this.ActivityBaseData.Id)
    }
}
exports.GolemHackingActivitySubView = GolemHackingActivitySubView;
//# sourceMappingURL=GolemHackingActivitySubView.js.map
