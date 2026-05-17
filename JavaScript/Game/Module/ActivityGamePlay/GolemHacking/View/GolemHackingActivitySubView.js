"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingActivitySubView = void 0;
const UE = require("ue"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../../Activity/View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../Activity/View/SubView/ActivitySubViewGeneralInfo");
class GolemHackingActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.CommonInfoPanel = void 0, this.iGu = () => {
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
        var i = [],
            i = (this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.CommonInfoPanel.SetData(this.ActivityBaseData), i.push(this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), await Promise.all(i), this.CommonInfoPanel.SetClickFunc(this.iGu), this.CommonInfoPanel.SetBtnText("PrefabTextItem_279519334_Text"), ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData());
        this.CommonInfoPanel.SetFunctionRedDotVisible(i.RedPointShowState)
    }
    OnRefreshView() {
        var i = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData(),
            [i, e] = (this.CommonInfoPanel.SetFunctionRedDotVisible(i.RedPointShowState), i.GetGroupProgressState());
        this.GetArtText(1)?.SetText("" + i), this.GetText(2)?.SetText("" + e), this.GetTexture(3)?.SetFillAmount(i / e)
    }
}
exports.GolemHackingActivitySubView = GolemHackingActivitySubView;
//# sourceMappingURL=GolemHackingActivitySubView.js.map