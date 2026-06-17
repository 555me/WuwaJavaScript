"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeLevelTabItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    FlagChallengeDefine_1 = require("../FlagChallengeDefine"),
    FlagChallengeUtils_1 = require("../FlagChallengeUtils");
class FlagChallengeLevelTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.WYl = void 0, this.chC = void 0, this.bpC = !1, this
            .TimerHandle = void 0, this.kqe = e => {
                this.WYl?.(this.Pe.Id)
            }, this.gke = () => !this.Pe.IsLocked() && (this.chC?.(this.Pe.Id) ?? !0), this.yMa = () => {
                var e;
                this.Pe.IsLocked() && (this.Pe.IsReachUnlockTime() ? ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("Morale_32_Main_TimeLocked_Tips", this.Pe
                        .GetUnlockLevel()) : (e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat7(this.Pe
                            .GetRemainTime() * MathUtils_1.MathUtils.MillisecondToSecond)
                        .CountDownText, ControllerHolder_1.ControllerHolder.ScrollingTipsController
                        .ShowTipsByTextId("Morale_32_Main_LvLocked_Tips", e)))
            }, this.oep = () => {
                var e;
                this.Pe && (e = this.GetExtendToggle(0), this.Og(1 === e.GetToggleState()))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UISprite],
            [6, UE.UIText],
            [7, UE.UIArtText],
            [8, UE.UISprite],
            [9, UE.UISprite],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        var e = this.GetExtendToggle(0);
        e.CanExecuteChange.Bind(this.gke), e.OnUndeterminedClicked.Add(this.yMa), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnFlagChallengeUpdateLevelData, this.oep)
    }
    OnBeforeDestroy() {
        this.bpC && this.Pe && (RedDotController_1.RedDotController.UnBindGivenUi(
                "RedDotFlagChallengeActivityLevelNewlyUnlocked", this.GetItem(10), this.Pe.Id), this.bpC = !
            1), this.xHe(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnFlagChallengeUpdateLevelData, this.oep)
    }
    Refresh(e, t, i) {
        this.Pe = e, this.Og(t)
    }
    GetKey(e, t) {
        return e.Id
    }
    Og(e) {
        this.xHe(), this.bpC || (RedDotController_1.RedDotController.BindRedDot(
                "RedDotFlagChallengeActivityLevelNewlyUnlocked", this.GetItem(10), void 0, this.Pe.Id), this
            .bpC = !0);
        var t = this.GetArtText(7),
            i = this.GetSprite(9),
            i = (this.Pe.IsHiddenLevel() ? (i.SetUIActive(!0), t.SetUIActive(!1)) : (i.SetUIActive(!1), t
                    .SetUIActive(!0), t.SetText(this.Pe.Index.toString()
                        .padStart(2, "0"))), this.GetSprite(8)
                .SetUIActive(this.Pe.IsCompleted()), this.GetExtendToggle(0)),
            s = this.Pe.IsLocked(),
            i = (this.GetItem(11)
                .SetUIActive(s), t.SetChangeColor(s, t.changeColor), s ? (i.SetToggleStateForce(2, !1), t = this
                    .GetSprite(5), i = this.GetText(6), this.Pe.IsReachUnlockTime() ? (this.SetSpriteByPath(
                        ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconMorale4"), t,
                        !1), i.SetText(this.Pe.GetUnlockLevel()
                        .toString())) : (this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig
                            .GetResourcePath("SP_IconMorale3"), t, !1), t = TimeUtil_1.TimeUtil
                        .GetRemainTimeDataFormat7(this.Pe.GetRemainTime() * MathUtils_1.MathUtils
                            .MillisecondToSecond)
                        .CountDownText, i.SetText(t), this.kot())) : this.SetToggleState(e), this.GetTexture(1)
                ),
            t = (i.SetUIActive(!s), FlagChallengeDefine_1.flagChallengeStyleRes[this.Pe.GetUiStyle()]);
        this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t
            .LevelTabItemNormal), i), this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig
            .GetResourcePath(t.LevelTabItemHover), this.GetTexture(2)), this.SetTextureByPath(
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t.LevelTabItemSelect), this
            .GetTexture(4))
    }
    kot() {
        this.TimerHandle = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.tEC()
        }, TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    xHe() {
        void 0 !== this.TimerHandle && (TimerSystem_1.GameplayTimerSystem.Remove(this.TimerHandle), this
            .TimerHandle = void 0)
    }
    tEC() {
        var e = this.Pe.GetRemainTime();
        e <= 0 ? this.Og(!1) : (e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat7(e * MathUtils_1.MathUtils
                .MillisecondToSecond)
            .CountDownText, this.GetText(6)
            ?.SetText(e))
    }
    SetToggleState(e, t = !1) {
        e && (i = this.Pe.Id, s = FlagChallengeUtils_1.FlagChallengeUtils.GetLevelActivityId(i), (s =
                ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(s))
            .IsLevelNewlyUnlocked(i)) && s.SetLevelNewlyUnlocked(i, !1);
        var i, s = e ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleStateForce(s, t)
    }
    OnSelected(e) {
        this.SetToggleState(!0, e)
    }
    OnDeselected(e) {
        this.SetToggleState(!1, e)
    }
    SetToggleCallback(e) {
        this.WYl = e
    }
    SetCanExecuteCallback(e) {
        this.chC = e
    }
}
exports.FlagChallengeLevelTabItem = FlagChallengeLevelTabItem;
//# sourceMappingURL=FlagChallengeLevelTabItem.js.map
