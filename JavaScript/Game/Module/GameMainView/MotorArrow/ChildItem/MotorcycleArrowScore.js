"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowScore = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    DigitScroll_1 = require("../Utilities/DigitScroll"),
    MotorcycleUtil_1 = require("../Utilities/MotorcycleUtil"),
    CONSECUTIVE_SCORE_DURATION = 5e3,
    SCORE_ANIM_DURATION = 500;
class MotorcycleArrowScore extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SpriteExpress = void 0, this.ArtTextScore = void 0, this.TextTime = void 0,
            this.EffectDouble = void 0, this.$pt = void 0, this.lOg = 10, this._Og = "None", this.uOg = 0, this
            .cOg = "None", this.dOg = !1, this.hOg = new DigitScroll_1.DigitScroll, this
            .OnMotorArrowScoreUpdate = e => {
                e = this.hOg.SetTarget(e);
                e <= 0 || (e > this.lOg ? (this.dOg = !0, this.jpu("Double", !0)) : "Double" !== this._Og && (
                    "Score" === this._Og ? this.jpu("Scoring", !1) : "Loop" === this._Og && this.jpu(
                        "Score", !1)))
            }, this.f0t = e => {
                "Start" !== e && "Double" !== e || this.jpu("Loop", !1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIArtText],
            [2, UE.UIText],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.$pt
            .BindSequenceCloseEvent(this.f0t), this.SpriteExpress = this.GetSprite(0), this.ArtTextScore = this
            .GetArtText(1), this.TextTime = this.GetText(2), this.EffectDouble = this.GetItem(3);
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id,
            e = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetLevelByInstId(e);
        this.lOg = e?.BigScore ?? 10, this.ArtTextScore?.SetText("0"), this.hOg.Init(0, 0, SCORE_ANIM_DURATION),
            this.mOg("SP_ScoreExpress1")
    }
    OnBeforeDestroy() {
        this.$pt.Clear(), this.$pt = void 0
    }
    OnBeforeShow() {
        this.OnAddEventListener();
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel;
        this.OnMotorArrowScoreUpdate(e.Score), this.jpu("Start", !1)
    }
    OnBeforeHide() {
        this.OnRemoveEventListener()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorArrowScoreUpdate, this
            .OnMotorArrowScoreUpdate)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorArrowScoreUpdate, this
            .OnMotorArrowScoreUpdate)
    }
    OnTick(e) {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel;
        t && (this.TextTime.SetText(MotorcycleUtil_1.MotorcycleUtil.TimeFormat(Time_1.Time.WorldTime - t
                .LevelStartTime)), this.hOg.IsFinished() ? this.dOg && (this.fOg(), this.dOg = !1) : (t =
                this.hOg.Tick(e), this.ArtTextScore?.SetText(MotorcycleUtil_1.MotorcycleUtil
                    .CompactNumberFormat(Math.floor(t)))), 0 < this.uOg) && Time_1.Time.WorldTime >= this.uOg &&
            (this.uOg = 0, this.jpu("Loop", !1))
    }
    jpu(e, t) {
        this._Og !== e || t ? (this._Og = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorFightActivity", 85,
                "[摩托战斗]得分Seq", ["state", e]), "Double" === e || "Scoring" === e || "Score" === e ? this.mOg(
                "SP_ScoreExpress2") : "Start" === e || "Close" === e ? this.mOg("SP_ScoreExpress1") : 0 <
            this.hOg.Target && this.mOg("SP_ScoreExpress3"), this.gOg(e), this.$pt.StopPlayingSequence(),
            this.$pt.PlayOrReplaySequenceByName(e)) : this.gOg(e)
    }
    gOg(e) {
        this.uOg = "Scoring" === e || "Score" === e ? Time_1.Time.WorldTime + CONSECUTIVE_SCORE_DURATION : 0
    }
    mOg(e) {
        this.cOg !== e && (this.cOg = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorFightActivity", 85,
            "[摩托战斗]ExpressState", ["state", e]), this.SetSpriteByPath(ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath(e), this.SpriteExpress, !1))
    }
    fOg() {
        this.EffectDouble.SetUIActive(!1), this.EffectDouble.SetUIActive(!0)
    }
}
exports.MotorcycleArrowScore = MotorcycleArrowScore;
//# sourceMappingURL=MotorcycleArrowScore.js.map
