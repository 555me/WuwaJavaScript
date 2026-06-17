"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdamSmasherChallengeFailView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    TrainingView_1 = require("../../../../TrainingDegree/TrainingView"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    AdamSmasherController_1 = require("./AdamSmasherController");
class AdamSmasherChallengeFailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.xOe = 0, this.e3t = void 0, this.Czp = void 0, this.bHl = void 0, this.pzp =
        () => {
            AdamSmasherController_1.AdamSmasherController.OpenAdamSmasherSelectView(), this.CloseMe()
        }, this.AHl = () => {
            AdamSmasherController_1.AdamSmasherController.ReChallenge(this.xOe), this.CloseMe()
        }, this.WW0 = () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon(),
                this.CloseMe()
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
        var e = this.OpenParam,
            e = (this.xOe = e?.StageId ?? 0, e?.IsActivityEnded ?? !1),
            t = (this.Czp = new ButtonItem_1.ButtonItem, [this.Czp.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())]);
        e ? this.GetItem(3)
            ?.SetUIActive(!1) : (this.bHl = new ButtonItem_1.ButtonItem, t.push(this.bHl
                .CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner()))), await Promise.all(t), e ? (this.Czp.SetFunction(this.WW0), this.Czp
                .SetLocalTextNew("Text_GymReturnToWorld_Text")) : (this.Czp.SetFunction(this.pzp), this.bHl
                .SetFunction(this.AHl), this.Czp.SetLocalTextNew("ConfirmBox_505_ButtonText_0"), this.bHl
                .SetLocalTextNew("Text_GymReChallenge_Text")), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                5), "Text_GymFail_Text")
    }
    OnStart() {
        this.e3t = new TrainingView_1.TrainingView, this.e3t.Show(this.GetHorizontalLayout(7))
    }
}
exports.AdamSmasherChallengeFailView = AdamSmasherChallengeFailView;
//# sourceMappingURL=AdamSmasherChallengeFailView.js.map
