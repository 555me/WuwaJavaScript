"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightFailView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivityCorniceMeetingSettleView_1 = require("../../CorniceMeeting/ActivityCorniceMeetingSettleView"),
    FAIL_OUTLINE_COLOR = "B33100FF",
    FAIL_TEXT_COLOR = "F08086FF";
class MotorFightFailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ButtonMap = void 0, this.cbf = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController
                .ReChallengeMotorFightDungeon()
        }, this.dbf = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController.LeaveInstanceDungeon()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText],
            [2, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [14, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.ButtonMap = new Map, await this.ZFe()
    }
    OnBeforeShow() {
        var i = this.GetText(1),
            t = i.GetOwner()
            .GetComponentByClass(UE.UIEffectOutline.StaticClass());
        LguiUtil_1.LguiUtil.SetLocalTextNew(i, "GenericPromptTypes_4_GeneralText"), i.SetColor(UE.Color.FromHex(
                FAIL_TEXT_COLOR)), i.outlineColor = UE.Color.FromHex(FAIL_OUTLINE_COLOR), t.SetOutlineColor(UE
                .Color.FromHex(FAIL_OUTLINE_COLOR)), this.PlaySequence("Fail"), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(14), "MotorFightGame_FailInfo"), this.GetText(14)
            ?.SetUIActive(!0)
    }
    async ZFe() {
        this.GetItem(5)
            ?.SetUIActive(!1);
        var i = this.i3e(this.GetItem(5), 0, this.dbf),
            t = this.i3e(this.GetItem(5), 1, this.cbf),
            i = (await Promise.all([i, t]), this.ButtonMap.get(0)),
            t = this.ButtonMap.get(1);
        i.SetBtnText("Leave"), t.SetBtnText("ChallengeAgain")
    }
    async i3e(i, t, e) {
        var r = this.GetItem(5),
            s = this.GetItem(4),
            r = LguiUtil_1.LguiUtil.DuplicateActor(r.GetOwner(), s),
            s = new ActivityCorniceMeetingSettleView_1.ActivityCorniceMeetingButton;
        this.ButtonMap.set(t, s), await s.InitializeAsync(r, e), s.SetActive(!0)
    }
}
exports.MotorFightFailView = MotorFightFailView;
//# sourceMappingURL=MotorFightFailView.js.map
