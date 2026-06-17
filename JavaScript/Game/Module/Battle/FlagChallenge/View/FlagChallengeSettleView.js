"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeSettleView = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    FlagChallengeDefine_1 = require("../../../FlagChallenge/FlagChallengeDefine"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SUCCESS_OUTLINE_COLOR = "C48B29FF",
    SUCCESS_TEXT_COLOR = "f2efd5";
class FlagChallengeSettleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ButtonMap = void 0, this.LevelPanel = void 0, this.$Fe = void 0, this.rrp = !
            1, this.XsC = () => {
                var e = ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId,
                    t = ModelManager_1.ModelManager.FlagChallengeModel.GetRecommendLevel(e, !1);
                t && ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeMainView(e, t)
            }, this.dbf = () => {
                ControllerHolder_1.ControllerHolder.FlagChallengeBattleController.LeaveFlagChallengeInstance()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [20, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.ButtonMap = new Map, await this.ZFe(), await this.YsC(), this.mGe(), this.Fuo()
    }
    OnBeforeShow() {
        this.Z8C(), this.orp()
    }
    OnBeforeHide() {
        this.o3e()
    }
    OnBeforeDestroy() {
        this.o3e(), this.rrp = !1
    }
    mGe() {
        var e = this.GetText(1);
        e.SetColor(UE.Color.FromHex("C48B29FF")), e.ShowTextNew("GenericPromptTypes_3_GeneralText");
        var t = e.GetOwner()
            .GetComponentByClass(UE.UIEffectOutline.StaticClass());
        e.outlineColor = UE.Color.FromHex(SUCCESS_OUTLINE_COLOR), this.GetTexture(2)
            .SetColor(UE.Color.FromHex("8C754D7F")), t.SetOutlineColor(UE.Color.FromHex(SUCCESS_OUTLINE_COLOR)),
            e.SetColor(UE.Color.FromHex(SUCCESS_TEXT_COLOR))
    }
    Z8C() {
        let e = FlagChallengeDefine_1.FLAG_CHALLENGE_SETTLE_AUTO_LEAVE_TIME + 1;
        this.$Fe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            e <= 0 ? (TimerSystem_1.GameplayTimerSystem.Remove(this.$Fe), this.dbf()) : this.ButtonMap
                .get(0)
                .SetFloatText("InstanceDungeonLeftTimeToAutoLeave", (e--)
                    .toString())
        }, CommonDefine_1.MILLIONSECOND_PER_SECOND)
    }
    orp() {
        this.rrp || (this.PlaySequence("Success"), this.rrp = !0)
    }
    Fuo() {
        var e = ModelManager_1.ModelManager.FlagChallengeBattleModel.SettleInfo,
            t = e.Level,
            i = e.CacheLevel,
            i = MathUtils_1.MathUtils.Clamp(t - i, 0, t),
            e = e.BoxLevel;
        this.LevelPanel.SetLevelText(t.toString(), i.toString(), e.toString())
    }
    o3e() {
        TimerSystem_1.GameplayTimerSystem.Has(this.$Fe) && TimerSystem_1.GameplayTimerSystem.Remove(this.$Fe),
            this.$Fe = void 0
    }
    async ZFe() {
        this.GetItem(5)
            ?.SetUIActive(!1);
        var e = this.i3e(this.GetItem(5), 0, this.dbf),
            t = this.i3e(this.GetItem(5), 1, this.XsC),
            e = (await Promise.all([e, t]), this.ButtonMap.get(0)),
            t = this.ButtonMap.get(1),
            e = (e.SetBtnTextNew("Morale_32_Victory_QuitButt"), t.SetBtnTextNew("Morale_32_Victory_NextButt"),
                ModelManager_1.ModelManager.FlagChallengeModel.GetRecommendLevel(ModelManager_1.ModelManager
                    .FlagChallengeBattleModel.ActivityId, !1));
        e || t.SetUiActive(!1)
    }
    async YsC() {
        var e = new FlagChallengeResultLevelPanel,
            t = this.GetItem(20);
        await e.CreateThenShowByResourceIdAsync("UiItem_MoraleResult", t), this.LevelPanel = e
    }
    async i3e(e, t, i) {
        var s = this.GetItem(5),
            a = this.GetItem(4),
            s = LguiUtil_1.LguiUtil.DuplicateActor(s.GetOwner(), a),
            a = new FlagChallengeSettleButton;
        this.ButtonMap.set(t, a), await a.InitializeAsync(s, i), a.SetActive(!0)
    }
}
exports.FlagChallengeSettleView = FlagChallengeSettleView;
class FlagChallengeResultLevelPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UISprite]
        ]
    }
    SetLevelText(e, t, i) {
        this.GetArtText(0)
            .SetText(e), this.GetText(2)
            .SetText(t), this.GetText(1)
            .SetText(i)
    }
}
class FlagChallengeSettleButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.RFe = void 0, this.UFe = () => {
            this.RFe?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.UFe]
        ]
    }
    OnBeforeShow() {
        this.GetText(0)
            .SetText(""), this.GetText(2)
            .SetText("")
    }
    async InitializeAsync(e, t) {
        this.RFe = t, await this.CreateByActorAsync(e)
    }
    SetFloatText(e, ...t) {
        this.GetText(2)
            .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(2), e, t)
    }
    SetBtnTextNew(e, ...t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e, t)
    }
}
//# sourceMappingURL=FlagChallengeSettleView.js.map
