"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdamSmasherChallengeFailView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    TrainingView_1 = require("../../../../TrainingDegree/TrainingView"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    AdamSmasherController_1 = require("./AdamSmasherController");
class AdamSmasherChallengeFailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.xOe = 0, this.e3t = void 0, this.KHp = void 0, this.bHl = void 0, this.QHp = () => {
            AdamSmasherController_1.AdamSmasherController.OpenAdamSmasherSelectView(), this.CloseMe()
        }, this.AHl = () => {
            AdamSmasherController_1.AdamSmasherController.ReChallenge(this.xOe), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIButtonComponent],
            [9, UE.UIText],
            [10, UE.UITexture],
            [11, UE.UIText],
            [12, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        this.xOe = e?.StageId ?? 0, this.KHp = new ButtonItem_1.ButtonItem, this.bHl = new ButtonItem_1.ButtonItem, await Promise.all([this.KHp?.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.bHl?.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())]), this.KHp.SetFunction(this.QHp), this.bHl.SetFunction(this.AHl), this.KHp.SetLocalTextNew("ConfirmBox_505_ButtonText_0"), this.bHl.SetLocalTextNew("Text_GymReChallenge_Text"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "Text_GymFail_Text")
    }
    OnStart() {
        this.e3t = new TrainingView_1.TrainingView, this.e3t.Show(this.GetHorizontalLayout(7))
    }
}
exports.AdamSmasherChallengeFailView = AdamSmasherChallengeFailView;
//# sourceMappingURL=AdamSmasherChallengeFailView.js.map