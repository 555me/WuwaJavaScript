"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoraleExpView = void 0;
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
class MoraleExpView extends BattleVisibleChildView_1.BattleVisibleChildView {
        constructor() {
            super(...arguments), this.TL1 = void 0, this.XN1 = void 0, this.RL1 = void 0, this.wL1 = void 0, this
                .AL1 = void 0, this.PL1 = void 0, this.s0u = void 0, this.Wft = 0, this.xL1 = 0, this.iki = 0, this
                .DL1 = 0, this.UL1 = 0, this.BL1 = !0, this.WMt = !1, this.UQ = 0, this.h0u = !1, this.Tyu = !0,
                this._2u = !1, this.SPe = void 0, this.kL1 = void 0, this._cr = t => {
                    "Close" !== t || ModelManager_1.ModelManager.MoraleBattleModel?.IsMoraleActive() || this
                        .SetVisible(1, !1)
                }, this.OL1 = (i, s, e, h) => {
                    if (this.GetVisible())
                        if (h < e || s < i) this.h0u = !0;
                        else {
                            let t = h - e;
                            0 !== t && (h === this.UQ ? --t : e === this.UQ && (t += 1));
                            var a = ModelManager_1.ModelManager.MoraleBattleModel.GetMoraleCurrentExpProgress(),
                                _ = +t + a - this.xL1,
                                _ = (this.UL1 = _ / PROGRESS_ANIM_DURATION, this.Wft = e, this.iki = h, this.DL1 =
                                    a, this.BL1 = 0 <= this.UL1, this.WMt = e < h && this.Tyu, ModelManager_1
                                    .ModelManager.MoraleBattleModel.GetMoraleLevelUpExp(e)),
                                a = (this.PL1?.SetText(i + " / " + _), s - i);
                            LguiUtil_1.LguiUtil.SetLocalTextNew(this.AL1, "PrefabTextItem_147616326_Text", Math.abs(
                                a)), this.wL1?.SetUIActive(this.Tyu && 0 !== this.UL1), this.s0u?.SetUiActive(!
                                1)
                        }
                }, this.Zpe = t => {
                    this._2u && (this.GetTexture(8)
                        ?.SetUIActive(!t), this.TL1?.SetChangeColor(t, this.TL1.changeColor), this.RL1
                        ?.SetChangeColor(t, this.RL1.changeColor), this.GetTexture(9)
                        ?.SetChangeColor(t, this.GetTexture(9)
                            .changeColor), this.GetTexture(10)
                        ?.SetChangeColor(t, this.GetTexture(10)
                            .changeColor), this.GetTexture(11)
                        ?.SetChangeColor(t, this.GetTexture(11)
                            .changeColor), this.GetSprite(12)
                        ?.SetChangeColor(t, this.GetSprite(12)
                            .changeColor))
                }, this.d0u = () => {
                    this.m0u()
                }, this.byu = () => {
                    this.h0u && (this.GL1(), this.h0u = !1)
                }, this.A5u = () => {
                    this.h0u = !0
                }, this.Ryu = () => {
                    var t = ModelManager_1.ModelManager.MoraleBattleModel.GetMoraleIndomitableLevel();
                    1 < t && this.iki < t && (this.Tyu = !1, this.OL1(0, 0, 1, t), this.Tyu = !0)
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
                [12, UE.UISprite]
            ]
        }
        async OnBeforeStartAsync() {
            var t = new MoraleAnimItem,
                i = this.GetItem(6);
            i && (await t.CreateByActorAsync(i.GetOwner()), this.s0u = t)
        }
        OnStart() {
            this.TL1 = this.GetSprite(0), this.XN1 = this.GetSprite(1), this.RL1 = this.GetArtText(2), this.wL1 =
                this.GetItem(3), this.AL1 = this.GetText(4), this.PL1 = this.GetText(5), this.TL1?.SetFillAmount(0),
                this.XN1?.SetFillAmount(0), this.RL1?.SetText("1"), this.wL1?.SetUIActive(!1), this.XN1
                ?.SetUIActive(!1), this.s0u?.SetUiActive(!1), this.SPe = new LevelSequencePlayer_1
                .LevelSequencePlayer(this.RootItem), this.SPe?.BindSequenceCloseEvent(this._cr)
        }
        Initialize(t) {
            super.Initialize(t), this.InitChildType(4), this.SetVisible(1, !1), this.Ore()
        }
        Reset() {
            this.kre(), this.SPe?.Clear(), this.h0u = !1, this.s0u?.Clear(), super.Reset()
        }
        Ore() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMoraleExpChanged, this.OL1), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.OnMoralePromptShow, this.d0u), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnMoralePlayIndomitableLevelAnim, this.Ryu), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.LoadingViewOnAfterShow, this.byu), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnMoraleBattleFail, this.A5u)
        }
        kre() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMoraleExpChanged, this.OL1), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnMoralePromptShow, this.d0u), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnMoralePlayIndomitableLevelAnim, this.Ryu),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LoadingViewOnAfterShow, this.byu),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMoraleBattleFail, this.A5u)
        }
        StartShow() {
            this._2u = !0, this.GL1(), this.SetVisible(1, !0), this.m0u(), this.Zpe(FormationDataController_1
                .FormationDataController.GlobalIsInFight)
        }
        EndShow() {
            this._2u = !1, this.f0u()
        }
        m0u() {
            this.SPe?.StopCurrentSequence(), this.SPe?.PlaySequencePurely("Start"), this.s0u?.PlayStartShowAnim(),
                this.s0u?.SetUiActive(!0)
        }
        f0u() {
            this.SPe?.StopCurrentSequence(), this.SPe?.PlaySequencePurely("Close"), this.s0u?.PlayEndShowAnim(),
                this.s0u?.SetUiActive(!0)
        }
        FL1() {
            this.SPe?.IsPlayingSequence("Up") && this.SPe?.StopSequenceByKey("Up", !1, !0), this.SPe
                ?.PlaySequencePurely("Up")
        }
        Tick(i) {
            if (this.GetVisible() && this.UL1) {
                MoraleExpView.Ult.Start();
                var i = i * this.UL1;
                this.xL1 += i;
                let t = 0;
                this.Wft === this.iki ? (t = this.DL1, this.BL1 ? this.xL1 = Math.min(this.DL1, this.xL1) : this
                    .xL1 = Math.max(this.DL1, this.xL1), this.xL1 === this.DL1 && (t = 0, this.UL1 = 0, this
                        .qL1())) : (this.BL1 && (t = 1), this.BL1 && 1 < this.xL1 ? (i = Math.floor(this.xL1),
                        this.Wft = Math.min(this.UQ, Math.min(this.iki, this.Wft + i)), this.RL1?.SetText(this
                            .Wft.toString()), this.FL1(), this.Wft === this.iki ? this.Wft === this.UQ ? (this
                            .xL1 = 1, this.Reu()) : this.xL1 = Math.min(this.DL1, this.xL1 - 1) : this.xL1 -= i
                        ) : !this.BL1 && this.xL1 < 0 ? (i = Math.abs(Math.floor(this.xL1)), this.Wft = Math
                        .min(this.UQ, Math.max(this.iki, this.Wft - i)), this.RL1?.SetText(this.Wft.toString()),
                        this.Wft === this.iki ? this.xL1 = Math.max(this.DL1, this.xL1 + 1) : this.xL1 += i) :
                    this.BL1 || this.Wft !== this.UQ || (this.Wft = Math.max(this.iki, this.Wft - 1), this.RL1
                        ?.SetText(this.Wft.toString()), this.Reu()));
                i = MathUtils_1.MathUtils.RangeClamp(this.xL1, 0, 1, UI_BAR_MIN_PERCENT, UI_BAR_MAX_PERCENT), i = (
                    this.TL1?.SetFillAmount(i), 0 < t && this.BL1 ? (i = MathUtils_1.MathUtils.RangeClamp(t, 0,
                            1, UI_BAR_MIN_PERCENT, UI_BAR_MAX_PERCENT), this.XN1?.SetFillAmount(i), this.XN1
                        ?.SetUIActive(!0)) : this.XN1?.SetUIActive(!1), this.Wft === this.UQ ? this.Wft - 1 :
                    this.Wft), i = ModelManager_1.ModelManager.MoraleBattleModel.GetMoraleLevelUpExp(i);
                this.PL1?.SetText(Math.floor(i * this.xL1) + " / " + i), MoraleExpView.Ult.Stop()
            }
        }
        GL1() {
            let t = ModelManager_1.ModelManager.MoraleBattleModel.GetMoraleLevel(),
                i = ModelManager_1.ModelManager.MoraleBattleModel.GetMoraleCurrentExpProgress();
            var s = this.h0u && 1 < ModelManager_1.ModelManager.MoraleBattleModel.GetMoraleIndomitableLevel(),
                s = (s && (t = 1, i = 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                        "[MoraleExpView]士气值界面更新", ["level", t], ["expProgress", i], ["needPlayIndomitableLevelAnim",
                            s
                        ]), this.Wft = t, this.iki = t, this.RL1?.SetText(t.toString()), this.xL1 = i, MathUtils_1
                    .MathUtils.RangeClamp(i, 0, 1, UI_BAR_MIN_PERCENT, UI_BAR_MAX_PERCENT));
            this.TL1?.SetFillAmount(s), this.XN1?.SetUIActive(!1), this.UQ = ModelManager_1.ModelManager
                .MoraleBattleModel.GetMoraleMaxLevel(), this.Reu()
        }
        qL1() {
            this.kL1 && TimerSystem_1.GameplayTimerSystem.Remove(this.kL1), this.kL1 = TimerSystem_1
                .GameplayTimerSystem.Delay(() => {
                    this.WMt && (this.s0u?.PlayLevelUpAnim(), this.s0u?.SetUiActive(!0)), this.wL1?.SetUIActive(
                        !1), this.kL1 = void 0
                }, EXP_TEXT_STAY_DURATION)
        }
        Reu() {
            this.Wft === this.UQ ? this.GetItem(7)
                ?.SetUIActive(!0) : this.GetItem(7)
                ?.SetUIActive(!1)
        }
    }(exports.MoraleExpView = MoraleExpView)
    .Ult = Stats_1.Stat.Create("[BattleView]MoraleExpView");
class MoraleAnimItem extends UiPanelBase_1.UiPanelBase {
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
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            ?.BindSequenceCloseEvent(this._cr)
    }
    Clear() {
        this.SPe?.Clear()
    }
    PlayStartShowAnim() {
        this.SPe?.StopCurrentSequence(!1, !0), this.SPe?.PlaySequencePurely("Start"), this.SetUiActive(!0), this
            .qti(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Morale_title_41")
    }
    PlayEndShowAnim() {
        this.SPe?.StopCurrentSequence(!1, !0), this.SPe?.PlaySequencePurely("StartR"), this.qti(!1), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(2), "Morale_title_42")
    }
    PlayLevelUpAnim() {
        this.SPe?.StopCurrentSequence(!1, !0), this.SPe?.PlayLevelSequenceByName("Start"), this.qti(!0),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Morale_title_40")
    }
    SetText(t) {
        this.GetText(2)
            ?.SetText(t)
    }
    qti(t) {
        this.GetTexture(0)
            ?.SetUIActive(t)
    }
}
//# sourceMappingURL=MoraleExpView.js.map
