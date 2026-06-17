"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerScoreLevelRuleView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    WheelTowerScoreLevelTargetItem_1 = require("../Component/RoundSelect/WheelTowerScoreLevelTargetItem");
class WheelTowerScoreLevelRuleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.F_C = void 0, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .AMo), this.F_C = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this
                .GetItem(3)
                .GetOwner(), () => new WheelTowerScoreLevelTargetItem_1.WheelTowerScoreLevelTargetItem);
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetScoreLevelList(),
            e = (await this.F_C.RefreshByDataAsync(e), ModelManager_1.ModelManager.WheelTowerModel.EndlessMode ?
                "WheelTowerModeTitle_Endless" : "WheelTowerModeTitle_Normal");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e)
    }
}
exports.WheelTowerScoreLevelRuleView = WheelTowerScoreLevelRuleView;
//# sourceMappingURL=WheelTowerScoreLevelRuleView.js.map
