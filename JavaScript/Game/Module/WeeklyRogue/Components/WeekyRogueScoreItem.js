"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueScoreItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class WeeklyRogueScoreItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.rV_ = () => {
            UiManager_1.UiManager.OpenView("ActivityRewardPopUpView", ModelManager_1.ModelManager
                .WeeklyRogueModel.GetScoreRewardData(), (e, r) => {
                    e && UiManager_1.UiManager.IsViewShow("WeeklyRogueActivityView") && UiManager_1
                        .UiManager.GetViewByName("WeeklyRogueActivityView")
                        ?.AddChildViewById(r)
                })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.rV_]
        ]
    }
    OnBeforeShow() {
        this.RefreshScore(), RedDotController_1.RedDotController.BindRedDot("WeeklyRogueScoreReward", this
            .GetItem(3))
    }
    OnBeforeHide() {
        RedDotController_1.RedDotController.UnBindGivenUi("WeeklyRogueScoreReward", this.GetItem(3))
    }
    RefreshScore() {
        var e = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData,
            r = e.GetCycleConfig();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "PrefabTextItem_1382682910_Text", e.Score
            .toString(), r.MaxScore)
    }
}
exports.WeeklyRogueScoreItem = WeeklyRogueScoreItem;
//# sourceMappingURL=WeekyRogueScoreItem.js.map
