"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeExpView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    FormationDataController_1 = require("../../../Abilities/FormationDataController"),
    BattleVisibleChildView_1 = require("../../../BattleUi/Views/BattleChildView/BattleVisibleChildView"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    UI_BAR_MIN_PERCENT = 0,
    UI_BAR_MAX_PERCENT = .3,
    PROGRESS_ANIM_DURATION = 1e3,
    EXP_TEXT_STAY_DURATION = 2e3;
class FlagChallengeExpView extends BattleVisibleChildView_1.BattleVisibleChildView {
    constructor() {
        super(...arguments), this.TL1 = void 0, this.XN1 = void 0, this.RL1 = void 0, this.wL1 = void 0, this.AL1 = void 0, this.PL1 = void 0, this.MnC = void 0, this.EnC = void 0, this.InC = void 0, this.RnC = void 0, this.ZgC = void 0, this.LnC = void 0, this.SNC = 0, this.MNC = 0, this.sye = !1, this.Wft = 0, this.xL1 = 0, this.iki = 0, this.DL1 = 0, this.UL1 = 0, this.BL1 = !0, this.WMt = !1, this.UQ = 0, this.h0u = !1, this.bnC = !1, this.SPe = void 0, this.kL1 = void 0, this._cr = t => {
            "Close" !== t || ModelManager_1.ModelManager.FlagChallengeBattleModel?.IsInFlagChallengeDungeon || this.SetVisible(1, !1)
        }, this.wnC = (i, s, h, e) => {
            if (this.GetVisible())
                if (e < h || s < i) this.h0u = !0;
                else {
                    var a = this.sye ? this.MNC : h,
                        l = this.sye ? this.SNC : i;
                    let t = e - a;
                    0 !== t && (e === this.UQ ? --t : a === this.UQ && (t += 1));
                    var r = ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId,
                        _ = ModelManager_1.ModelManager.FlagChallengeModel.GetTargetLevelExpProgress(r, e, s),
                        n = +t + _ - this.xL1,
                        _ = (this.UL1 = n / PROGRESS_ANIM_DURATION, this.iki = e, this.DL1 = _, this.BL1 = 0 <= this.UL1, this.WMt = a < e, this.sye || (this.Wft = h, n = ModelManager_1.ModelManager.FlagChallengeModel.GetTargetLevelUpExp(r, h), this.PL1?.SetText(i + " / " + n), this.MNC = h, this.SNC = i), s - l);
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.AL1, "PrefabTextItem_147616326_Text", Math.abs(_)), this.wL1?.SetUIActive(0 !== this.UL1), this.LnC?.SetUiActive(!1)
                }
        }, this.Zpe = t => {
            this.bnC && (this.MnC?.SetUIActive(!t), this.TL1?.SetChangeColor(t, this.TL1.changeColor), this.RL1?.SetChangeColor(t, this.RL1.changeColor), this.RL1?.SetUIActive(!t), this.EnC?.SetChangeColor(t, this.EnC.changeColor), this.InC?.SetChangeColor(t, this.InC.changeColor), this.RnC?.SetChangeColor(t, this.RnC.changeColor), this.ZgC?.SetUIActive(t))
        }, this.byu = () => {
            this.h0u && (this.PnC(), this.h0u = !1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIArtText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UITexture],
            [10, UE.UITexture],
            [11, UE.UITexture],
            [12, UE.UISprite],
            [13, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = new FlagChallengeAnimItem,
            i = this.GetItem(6);
        i && (await t.CreateByActorAsync(i.GetOwner()), this.LnC = t)
    }
    OnStart() {
        this.TL1 = this.GetSprite(0), this.XN1 = this.GetSprite(1), this.RL1 = this.GetArtText(2), this.wL1 = this.GetItem(3), this.AL1 = this.GetText(4), this.PL1 = this.GetText(5), this.MnC = this.GetTexture(8), this.EnC = this.GetTexture(9), this.InC = this.GetTexture(10), this.RnC = this.GetSprite(12), this.ZgC = this.GetItem(13), this.TL1?.SetFillAmount(0), this.XN1?.SetFillAmount(0), this.RL1?.SetText("1"), this.wL1?.SetUIActive(!1), this.XN1?.SetUIActive(!1), this.LnC?.SetUiActive(!1), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe?.BindSequenceCloseEvent(this._cr)
    }
    OnBeforeDestroy() {
        this.kL1 && (TimerSystem_1.GameplayTimerSystem.Remove(this.kL1), this.kL1 = void 0)
    }
    Initialize(t) {
        super.Initialize(t), this.InitChildType(4), this.SetVisible(1, !1), this.Ore()
    }
    Reset() {
        this.kre(), this.SPe?.Clear(), this.h0u = !1, this.LnC?.Clear(), super.Reset()
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFlagChallengeExpChanged, this.wnC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LoadingViewOnAfterShow, this.byu)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFlagChallengeExpChanged, this.wnC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LoadingViewOnAfterShow, this.byu)
    }
    StartShow() {
        this.bnC = !0, this.PnC(), this.SetVisible(1, !0), this.m0u(), this.Zpe(FormationDataController_1.FormationDataController.GlobalIsInFight)
    }
    EndShow() {
        this.bnC = !1, this.f0u()
    }
    m0u() {
        this.SPe?.StopCurrentSequence(), this.SPe?.PlaySequencePurely("Start"), this.LnC?.PlayStartShowAnim(), this.LnC?.SetUiActive(!0)
    }
    f0u() {
        this.SPe?.StopCurrentSequence(), this.SPe?.PlaySequencePurely("Close"), this.LnC?.PlayEndShowAnim(), this.LnC?.SetUiActive(!0)
    }
    FL1() {
        this.SPe?.IsPlayingSequence("Up") && this.SPe?.StopSequenceByKey("Up", !1, !0), this.SPe?.PlaySequencePurely("Up")
    }
    Tick(i) {
        if (this.GetVisible() && this.UL1) {
            FlagChallengeExpView.Ult.Start(), this.sye = !0;
            var i = i * this.UL1;
            this.xL1 += i;
            let t = 0;
            this.Wft === this.iki ? (t = this.DL1, this.BL1 ? this.xL1 = Math.min(this.DL1, this.xL1) : this.xL1 = Math.max(this.DL1, this.xL1), this.xL1 === this.DL1 && (t = 0, this.UL1 = 0, this.qL1())) : (this.BL1 && (t = 1), this.BL1 && 1 < this.xL1 ? (i = Math.floor(this.xL1), this.Wft = Math.min(this.UQ, Math.min(this.iki, this.Wft + i)), this.RL1?.SetText(this.Wft.toString()), this.FL1(), this.Wft === this.iki ? this.Wft === this.UQ ? (this.xL1 = 1, this.Reu()) : this.xL1 = Math.min(this.DL1, this.xL1 - 1) : this.xL1 -= i) : !this.BL1 && this.xL1 < 0 ? (i = Math.abs(Math.floor(this.xL1)), this.Wft = Math.min(this.UQ, Math.max(this.iki, this.Wft - i)), this.RL1?.SetText(this.Wft.toString()), this.Wft === this.iki ? this.xL1 = Math.max(this.DL1, this.xL1 + 1) : this.xL1 += i) : this.BL1 || this.Wft !== this.UQ || (this.Wft = Math.max(this.iki, this.Wft - 1), this.RL1?.SetText(this.Wft.toString()), this.Reu()));
            i = MathUtils_1.MathUtils.RangeClamp(this.xL1, 0, 1, UI_BAR_MIN_PERCENT, UI_BAR_MAX_PERCENT), i = (this.TL1?.SetFillAmount(i), 0 < t && this.BL1 ? (i = MathUtils_1.MathUtils.RangeClamp(t, 0, 1, UI_BAR_MIN_PERCENT, UI_BAR_MAX_PERCENT), this.XN1?.SetFillAmount(i), this.XN1?.SetUIActive(!0)) : this.XN1?.SetUIActive(!1), this.Wft === this.UQ ? this.Wft - 1 : this.Wft), i = ModelManager_1.ModelManager.FlagChallengeModel.GetTargetLevelUpExp(ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId, i);
            this.PL1?.SetText(Math.floor(i * this.xL1) + " / " + i), FlagChallengeExpView.Ult.Stop()
        } else this.sye = !1
    }
    PnC() {
        var t = ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId,
            i = ModelManager_1.ModelManager.FlagChallengeModel.GetCalculatedLevel(t),
            s = ModelManager_1.ModelManager.FlagChallengeModel.GetCalculatedLevelExp(t),
            s = ModelManager_1.ModelManager.FlagChallengeModel.GetTargetLevelExpProgress(t, i, s),
            i = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "[FlagChallengeExpView] 士气值界面更新", ["level", i], ["expProgress", s]), this.Wft = i, this.iki = i, this.RL1?.SetText(i.toString()), this.xL1 = s, MathUtils_1.MathUtils.RangeClamp(s, 0, 1, UI_BAR_MIN_PERCENT, UI_BAR_MAX_PERCENT));
        this.TL1?.SetFillAmount(i), this.XN1?.SetUIActive(!1), this.UQ = ModelManager_1.ModelManager.FlagChallengeModel.GetMaxLevel(t), this.Reu()
    }
    qL1() {
        this.kL1 && TimerSystem_1.GameplayTimerSystem.Remove(this.kL1), this.kL1 = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.WMt && (this.LnC?.PlayLevelUpAnim(), this.LnC?.SetUiActive(!0)), this.wL1?.SetUIActive(!1), this.kL1 = void 0
        }, EXP_TEXT_STAY_DURATION)
    }
    Reu() {
        this.GetItem(7)?.SetUIActive(this.Wft === this.UQ)
    }
    GetLevelBgTextureItem() {
        return this.GetTexture(11)
    }
}(exports.FlagChallengeExpView = FlagChallengeExpView).Ult = Stats_1.Stat.Create("[BattleView]FlagChallengeExpView");
class FlagChallengeAnimItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this._cr = t => {
            this.SetUiActive(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe?.BindSequenceCloseEvent(this._cr)
    }
    Clear() {
        this.SPe?.Clear()
    }
    PlayStartShowAnim() {
        this.SPe?.StopCurrentSequence(!1, !0), this.SPe?.PlaySequencePurely("Start"), this.SetUiActive(!0), this.qti(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Morale_32_title_41")
    }
    PlayEndShowAnim() {
        this.SPe?.StopCurrentSequence(!1, !0), this.SPe?.PlaySequencePurely("StartR"), this.qti(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Morale_32_title_42")
    }
    PlayLevelUpAnim() {
        this.SPe?.StopCurrentSequence(!1, !0), this.SPe?.PlayLevelSequenceByName("Start"), this.qti(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Morale_32_title_40")
    }
    SetText(t) {
        this.GetText(2)?.SetText(t)
    }
    qti(t) {
        this.GetTexture(0)?.SetUIActive(t)
    }
}
//# sourceMappingURL=FlagChallengeExpView.js.map