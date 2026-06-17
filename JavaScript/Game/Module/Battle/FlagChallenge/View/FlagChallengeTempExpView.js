"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeTempExpView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    BattleVisibleChildView_1 = require("../../../BattleUi/Views/BattleChildView/BattleVisibleChildView"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    FlagChallengeDefine_1 = require("../../../FlagChallenge/FlagChallengeDefine"),
    FlagChallengeTempExpItem_1 = require("./FlagChallengeTempExpItem");
class FlagChallengeTempExpView extends BattleVisibleChildView_1.BattleVisibleChildView {
    constructor() {
        super(...arguments), this.RL1 = void 0, this.ykg = void 0, this.HH1 = void 0, this.Agu = void 0, this
            .JsC = [], this.SPe = void 0, this.Wft = 0, this.iki = 0, this.UQ = 0, this.DL1 = 0, this.BL1 = !1,
            this.zsC = -1, this.QH1 = void 0, this.U0n = 0, this.Pgu = !1, this.ZsC = FlagChallengeDefine_1
            .FLAG_CHALLENGE_EXP_ITEM_TWEEN_INTERVA, this.mRu = FlagChallengeDefine_1
            .FLAG_CHALLENGE_EXP_ITEM_CROSS_LEVEL_DIFF, this.eaC = (i, t, s, h) => {
                if (this.GetVisible() && (i !== t || s !== h)) {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
                        "[FlagChallengeTempExpView] 临时士气值界面更新 - 经验变化", ["oldExp", i], ["newExp", t], [
                            "oldLevel", s
                        ], ["newLevel", h]);
                    var a, l = ModelManager_1.ModelManager.FlagChallengeBattleModel;
                    if (h === s ? this.BL1 = i < t : (this.BL1 = s < h, this.UQ = l
                            .GetTempFlagChallengeMaxLevel()), this.BL1) {
                        let e = !1;
                        2 !== this.U0n && h - s >= this.mRu && (e = !0), 0 !== this.U0n || e ? 2 === this.U0n ||
                            e ? (this.DL1 = l.GetTempExpProgress(), this.Wft = h, this.iki = h, e && this
                        .Ugu()) : 1 === this.U0n ? (this.DL1 = l.GetTempExpProgress(), this.iki = h) : 4 !==
                            this.U0n && 3 !== this.U0n || (this.DL1 = l.GetTempExpProgress(), this.iki = h, this
                                .Pgu = !0) : (t = l.GetTempLevelExpRange(s), a = l.GetTempLevelUpExp(s), i = (
                                    i - t[0]) / a, this.DL1 = l.GetTempExpProgress(), this.Wft = s, this.iki =
                                h, this.HW1(s), this.taC(i), this.iaC(!0))
                    } else this.DL1 = l.GetTempExpProgress(), this.Wft = h, this.iki = h, this.taC(this.DL1, 3),
                        this.HW1(h), s === h ? this.kyu() : this.Dgu()
                }
            }, this.$xt = e => {
                "YJ" === e && 2 === this.U0n ? (this.U0n = 0, this.FL1(), this.taC(this.DL1), this.HW1(this
                        .iki), this.Agu?.SetUIActive(!1), this.iki === this.UQ && this.Bgu()) : ("Decline" ===
                        e && 4 === this.U0n || "Decline01" === e && 3 === this.U0n) && (this.U0n = 0, this
                    .Pgu) && (this.iaC(), this.Pgu = !1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnCreateAsync() {
        var i = [];
        for (let e = 0; e < FlagChallengeDefine_1.FLAG_CHALLENGE_EXP_ITEM_COUNT; e++) i.push(this.raC());
        await Promise.all(i)
    }
    OnStart() {
        this.InitChildType(11), this.Ore(), this.UQ = ModelManager_1.ModelManager.FlagChallengeBattleModel
            .GetTempFlagChallengeMaxLevel(), this.ZsC = Math.max(FlagChallengeDefine_1
                .FLAG_CHALLENGE_EXP_ITEM_TWEEN_INTERVA, ConfigManager_1.ConfigManager.FlagChallengeConfig
                .GetTempExpItemInterval()), this.mRu = ConfigManager_1.ConfigManager.FlagChallengeConfig
            .GetTempExpCrossLevel(), this.RL1 = this.GetArtText(0), this.ykg = this.GetItem(2), this.HH1 = this
            .GetSprite(1), this.HH1?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!1), this.Agu = this.GetItem(4), this.Agu?.SetUIActive(!1);
        var i = new Rotator_1.Rotator(0, 180, 0);
        for (let e = 0; e < this.JsC.length; e++) {
            var t = this.JsC[e];
            t.SetIndex(e), e % 2 == 1 && t.GetRootItem()
                .SetUIRelativeRotation(i.ToUeRotator()), t.GetRootItem()
                .SetUIParent(this.ykg)
        }
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .BindSequenceCloseEvent(this.$xt)
    }
    OnBeforeDestroy() {
        for (const e of this.JsC) e.Clean();
        this.JsC.length = 0, super.OnBeforeDestroy()
    }
    Reset() {
        this.kre(), super.Reset()
    }
    async raC() {
        var e = new FlagChallengeTempExpItem_1.FlagChallengeTempExpItem;
        this.JsC.push(e), await e.CreateByResourceIdAsync("UiItem_FlagChallengeFightBarArrow")
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFlagChallengeTempExpChanged, this.eaC)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFlagChallengeTempExpChanged, this.eaC)
    }
    OnShowBattleChildView() {
        this.FsC()
    }
    OnHideBattleChildView() {
        this.kgu(), this.U0n = 0
    }
    FsC() {
        var e = ModelManager_1.ModelManager.FlagChallengeBattleModel,
            e = (this.Wft = e.GetTempLevel(), this.iki = this.Wft, this.DL1 = e.GetTempExpProgress(), this.UQ =
                e.GetTempFlagChallengeMaxLevel(), this.taC(this.DL1), this.HW1(this.iki), this.iki === this.UQ);
        this.Agu?.SetUIActive(e), this.HH1?.SetUIActive(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "FlagChallenge", 97, "[FlagChallengeTempExpView] 临时士气值界面更新", ["临时等级", this.Wft], ["临时经验进度", this
                .DL1
            ], ["最大等级", this.UQ])
    }
    HW1(e) {
        e = ModelManager_1.ModelManager.FlagChallengeBattleModel.GetCalculatedLevel() + e;
        this.RL1?.SetText(e.toString())
    }
    FL1() {
        this.SPe?.PlaySequencePurely("Up")
    }
    Ugu() {
        this.kgu(), this.SPe?.PlaySequencePurely("YJ"), this.Agu?.SetUIActive(!0), this.U0n = 2
    }
    kyu() {
        this.kgu(), this.SPe?.PlaySequencePurely("Decline01"), this.ykg?.SetUIActive(!0), this.Agu?.SetUIActive(
            !1), this.HH1?.SetUIActive(!1), this.U0n = 3
    }
    Dgu() {
        this.kgu(), this.SPe?.PlaySequencePurely("Decline"), this.ykg?.SetUIActive(!0), this.Agu?.SetUIActive(!
            1), this.HH1?.SetUIActive(!1), this.U0n = 4
    }
    Bgu() {
        this.kgu(), this.SPe?.PlaySequencePurely("MaxStart"), this.Agu?.SetUIActive(!0), this.HH1?.SetUIActive(!
            0), this.U0n = 5
    }
    kgu() {
        switch (this.U0n) {
            case 2:
                this.SPe?.IsPlayingSequence("YJ") && this.SPe?.StopSequenceByKey("YJ", !1, !0);
                break;
            case 3:
                this.SPe?.IsPlayingSequence("Decline01") && this.SPe?.StopSequenceByKey("Decline01", !1, !0);
                break;
            case 4:
                this.SPe?.IsPlayingSequence("Decline") && this.SPe?.StopSequenceByKey("Decline", !1, !0);
                break;
            case 5:
                this.SPe?.IsPlayingSequence("MaxStart") && this.SPe?.StopSequenceByKey("MaxStart", !1, !0), this
                    .RootActor?.StopSequenceByKey("MaxLoop")
        }
    }
    taC(e, i) {
        this.zsC = -1;
        for (const t of this.JsC) t.Reset(), t.IsShowItem(e) ? (this.zsC = t.GetIndex(), t.ShowItem(), i && t
            .PlayTweenAnim(i)) : t.HideItem()
    }
    iaC(i = !1) {
        let t = this.BL1 ? this.zsC + 1 : this.zsC - 1;
        if (i && !this.BL1 && (t += 1), t >= FlagChallengeDefine_1.FLAG_CHALLENGE_EXP_ITEM_COUNT) this.Wft !==
            this.iki ? (this.Wft += 1, this.HW1(this.Wft), this.taC(0), this.FL1(), this.Wft === this.UQ ? this
                .Bgu() : this.iaC()) : this.Wft === this.UQ - 1 && 1 === this.DL1 ? this.Bgu() : (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "[FlagChallengeTempExpView]进度动画播放有问题"),
                this.U0n = 0);
        else if (t < 0) this.Wft !== this.iki ? (--this.Wft, this.HW1(this.Wft), this.taC(1), this.iaC(!0)) : (
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
                "[FlagChallengeTempExpView]进度动画播放有问题"), this.U0n = 0);
        else {
            i = this.JsC[t];
            let e = this.DL1;
            this.Wft < this.iki ? e = 1 : this.Wft > this.iki && (e = 0), this.BL1 ? i.IsShowItem(e) ? (this
                    .zsC = t, i.ShowItem(), i.PlayTweenIn(), this.JH1(), this.U0n = 1) : this.U0n = 0 : i
                .IsHideItem(e) && (this.zsC = t, i.HideItem(), this.JH1())
        }
    }
    JH1() {
        this.Ogu(), this.QH1 = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.QH1 = void 0, this.iaC()
        }, Math.max(TimerSystem_1.MIN_TIME, this.ZsC))
    }
    Ogu() {
        this.QH1 && TimerSystem_1.GameplayTimerSystem.Remove(this.QH1), this.QH1 = void 0
    }
    ShowBattleVisibleChildView() {
        super.ShowBattleVisibleChildView(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnMoraleTempExpViewVisibleChanged, !0)
    }
    HideBattleVisibleChildView() {
        super.HideBattleVisibleChildView(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnMoraleTempExpViewVisibleChanged, !1)
    }
}
exports.FlagChallengeTempExpView = FlagChallengeTempExpView;
//# sourceMappingURL=FlagChallengeTempExpView.js.map
