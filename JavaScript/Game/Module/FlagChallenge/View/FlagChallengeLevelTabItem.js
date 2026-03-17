"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeLevelTabItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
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
        super(...arguments), this.Pe = void 0, this.WYl = void 0, this.xsC = void 0, this.CdC = !1, this.TimerHandle = void 0, this.kqe = e => {
            this.WYl?.(this.Pe.Id)
        }, this.gke = () => !this.Pe.IsLocked() && (this.xsC?.(this.Pe.Id) ?? !0), this.yMa = () => {
            var e;
            this.Pe.IsLocked() && (this.Pe.IsReachUnlockTime() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Morale_32_Main_TimeLocked_Tips", this.Pe.GetUnlockLevel()) : (e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat7(this.Pe.GetRemainTime() * MathUtils_1.MathUtils.MillisecondToSecond).CountDownText, ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Morale_32_Main_LvLocked_Tips", e)))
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
        e.CanExecuteChange.Bind(this.gke), e.OnUndeterminedClicked.Add(this.yMa)
    }
    OnBeforeDestroy() {
        this.CdC && this.Pe && (RedDotController_1.RedDotController.UnBindGivenUi("RedDotFlagChallengeActivityLevelNewlyUnlocked", this.GetItem(10), this.Pe.Id), this.CdC = !1), this.xHe()
    }
    Refresh(e, t, i) {
        this.xHe(), this.Pe = e, this.CdC || (RedDotController_1.RedDotController.BindRedDot("RedDotFlagChallengeActivityLevelNewlyUnlocked", this.GetItem(10), void 0, this.Pe.Id), this.CdC = !0);
        var s = this.GetArtText(7),
            r = this.GetSprite(9),
            r = (this.Pe.IsHiddenLevel() ? (r.SetUIActive(!0), s.SetUIActive(!1)) : (r.SetUIActive(!1), s.SetUIActive(!0), s.SetText(e.Index.toString().padStart(2, "0"))), this.GetSprite(8).SetUIActive(e.IsCompleted()), this.GetExtendToggle(0)),
            l = this.Pe.IsLocked(),
            s = (this.GetItem(11).SetUIActive(l), s.SetChangeColor(l, s.changeColor), l ? (r.SetToggleStateForce(2, !1), s = this.GetSprite(5), l = this.GetText(6), this.Pe.IsReachUnlockTime() ? (this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconMorale4"), s, !1), l.SetText(this.Pe.GetUnlockLevel().toString())) : (this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconMorale3"), s, !1), r = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat7(e.GetRemainTime() * MathUtils_1.MathUtils.MillisecondToSecond).CountDownText, l.SetText(r), this.kot())) : this.SetToggleState(t), FlagChallengeDefine_1.flagChallengeStyleRes[e.GetUiStyle()]);
        this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s.LevelTabItemNormal), this.GetTexture(1)), this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s.LevelTabItemHover), this.GetTexture(2)), this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s.LevelTabItemSelect), this.GetTexture(4))
    }
    GetKey(e, t) {
        return e.Id
    }
    kot() {
        this.TimerHandle = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.OfC()
        }, TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    xHe() {
        void 0 !== this.TimerHandle && (TimerSystem_1.GameplayTimerSystem.Remove(this.TimerHandle), this.TimerHandle = void 0)
    }
    OfC() {
        var e = this.Pe.GetRemainTime();
        e > TimeUtil_1.TimeUtil.OneDaySeconds || (e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat7(e * MathUtils_1.MathUtils.MillisecondToSecond).CountDownText, this.GetText(6)?.SetText(e))
    }
    SetToggleState(e, t = !1) {
        e && (i = this.Pe.Id, s = FlagChallengeUtils_1.FlagChallengeUtils.GetLevelActivityId(i), (s = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(s)).IsLevelNewlyUnlocked(i)) && s.SetLevelNewlyUnlocked(i, !1);
        var i, s = e ? 1 : 0;
        this.GetExtendToggle(0).SetToggleStateForce(s, t)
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
        this.xsC = e
    }
}
exports.FlagChallengeLevelTabItem = FlagChallengeLevelTabItem;
//# sourceMappingURL=FlagChallengeLevelTabItem.js.map