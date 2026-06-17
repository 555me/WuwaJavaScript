"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShipTowerScoreItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    Time_1 = require("../../../../../Core/Common/Time"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    BaseScoreItem_1 = require("./BaseScoreItem"),
    MAX_SMOOTH_TIME = 200,
    SHIP_TOWER_SCORE_GROUP_ID = 2304;
class ShipTowerScoreItem extends BaseScoreItem_1.BaseScoreItem {
        constructor() {
            super(...arguments), this.SPe = void 0, this.xvi = void 0, this.yBn = void 0, this.SBn = void 0, this
                .IBn = void 0, this.TBn = void 0, this.nel = !1, this.ael = 0, this.lel = 0, this.hel = 0, this
                .xte = 0, this._el = 0, this.edt = void 0, this.Nll = void 0, this.PQd = 0, this.AQd = void 0, this
                .yct = t => {
                    "Start" === t ? this.lel <= 0 && this.SPe?.PlayLevelSequenceByName("Back", !1, 1e3 / this.PQd) :
                        "Start2" === t && this.jpu("Loop1")
                }, this.Fr = () => {
                    var t = {
                        CurScore: this.hel,
                        MaxScore: this.xte
                    };
                    UiManager_1.UiManager.OpenView("ShipTowerLevelInfoView", t)
                }
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UISprite],
                [1, UE.UITexture],
                [2, UE.UIText],
                [3, UE.UIButtonComponent],
                [4, UE.UIItem]
            ], this.BtnBindInfo = [
                [3, this.Fr]
            ]
        }
        OnStart() {
            if (super.OnStart(), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
                .BindSequenceCloseEvent(this.yct), this.edt = this.GetItem(4), this.Nll = new UE.Rotator(0, 0, 0),
                this.xvi = this.GetText(2), this.xvi.SetText("0%"), this.GetSprite(0)
                ?.SetFillAmount(0), ModelManager_1.ModelManager.ShipTowerModel.CurSeasonCfg) {
                var t, e, i = SHIP_TOWER_SCORE_GROUP_ID;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 78, "ShipTower评分组ID", ["scoreGroupId", i]), this
                    .yBn = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreActionConfigByGroupId(i),
                    this.rTn();
                for ([t, e] of ModelManager_1.ModelManager.BattleScoreModel.GetScoreMap()) 0 < e && this
                    .OnBattleScoreChanged(t, e)
            }
        }
        OnBeforeDestroy() {
            this.SPe?.Clear(), this.SPe = void 0, this.DQd(), super.OnBeforeDestroy()
        }
        OnBattleScoreChanged(t, e) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 78, "---ShipTower评分变化", ["scoreId", t], ["score",
                    e], ["maxScore", this.xte]), this.IsHideOrHiding && this.ShowScore(), e < this.IBn
                .LowerUpperLimits[0] ? this.SBn = void 0 : e >= this.TBn.LowerUpperLimits[1] ? this.SBn = this.TBn :
                this.SBn = this.IBn, this.SIn(e, this.SBn)
        }
        SIn(t, e) {
            this.nel = !!e, this.uel(t), this.IsShowOrShowing || this.ShowScore(), 0 < this.xte && (e = Math.floor(
                t / this.xte * 100), this.xvi.SetText(e + "%"))
        }
        rTn() {
            if (this.IBn = void 0, this.TBn = void 0, this.yBn) {
                let t = MathUtils_1.MathUtils.Int32Max,
                    e = 0;
                for (const s of this.yBn) {
                    var i = s.Level;
                    t > i && (t = i, this.IBn = s), e < i && (e = i, this.TBn = s)
                }
                this.xte = this.TBn.LowerUpperLimits[0], this.xte <= 0 && Log_1.Log.CheckError() && Log_1.Log.Error(
                    "Battle", 78, "ShipTower评分最大值不合法", ["MaxScore", this.xte])
            }
        }
        OnTick(t) {
            ShipTowerScoreItem.Ult.Start(), this.nel && this.hel !== this.lel && this.GetActive() && 0 !== Time_1
                .Time.TimeDilation && (this._el = Math.min(this.PQd, this._el + t), t = this._el / this.PQd, this
                    .hel = this.ael * (1 - t) + this.lel * t, 0 < this.xte) && (t = this.hel / this.xte, this
                    .GetSprite(0)
                    ?.SetFillAmount(t), this.Nll.Yaw = -360 * t, this.edt?.SetUIRelativeRotation(this.Nll)),
                ShipTowerScoreItem.Ult.Stop()
        }
        UQd() {
            var t = ModelManager_1.ModelManager.ShipTowerModel.GetInTheBattleBuffInfo()
                ?.ItemInfo?.ItemConfigId ?? 0;
            if (t) {
                t = ConfigManager_1.ConfigManager.ShipTowerConfig?.GetBuffCfgByItemId(t);
                if (t?.BuffTime && (0 < t.BuffTime || -1 === t.BuffTime)) return t.BuffTime
            }
            return this.SBn?.BuffTime ?? 0
        }
        xQd() {
            this.DQd(), this.AQd = TimerSystem_1.FlowTimeTimerSystem.Forever(() => {
                var t = Math.floor(100 * (1 - this._el / this.PQd));
                this.xvi.SetText(t + "%"), t <= 0 && this.DQd()
            }, MAX_SMOOTH_TIME)
        }
        DQd() {
            void 0 !== this.AQd && (this.SPe?.StopSequenceByKey("Back", !0, !0), TimerSystem_1.FlowTimeTimerSystem
                .Remove(this.AQd), this.AQd = void 0)
        }
        uel(t) {
            var e;
            0 < t ? (this.ael = this.hel, this.lel = t, this._el = 0, t >= this.xte ? (Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("Battle", 78, "焚潮开始", ["score", t]), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.ShipTowerBattleTip, "ShipTower_BurningTide_Start"), 0 < (e =
                    this.UQd()) ? (this.jpu("Start"), this.PQd = e, this.lel = 0, this.xQd()) : (this.jpu(
                    "Immortal"), this.PQd = MAX_SMOOTH_TIME)) : this.PQd = MAX_SMOOTH_TIME) : (this.DQd(), this
                .ael = this.hel, this.lel = 0, this._el = MAX_SMOOTH_TIME, this.PQd = MAX_SMOOTH_TIME, this.jpu(
                    "Start2"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 78, "焚潮结束", ["score", t]),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShipTowerBattleTip,
                    "ShipTower_BurningTide_End"))
        }
        IsValidScore(t) {
            var e = ModelManager_1.ModelManager.BattleScoreModel?.GetScoreConfig(t, !0),
                e = !e || 9 !== e.Type;
            return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 78, "ShipTower评分是否有效", ["scoreId", t], [
                "notValid", e
            ]), !e
        }
        jpu(t) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 78, "播放序列", ["sequenceName", t]), this.SPe
                ?.StopCurrentSequence(), this.SPe?.PlaySequencePurely(t)
        }
        ShowScore() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 78, "ShipTower评分UI显示"), super.ShowScore(), this
                .Show(), this.jpu("Start2")
        }
        HideScore() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 78, "ShipTower评分UI隐藏"), super.HideScore(), this
                .Hide()
        }
    }(exports.ShipTowerScoreItem = ShipTowerScoreItem)
    .Ult = Stats_1.Stat.Create("[BattleView]ShipTowerScoreItemTick");
//# sourceMappingURL=ShipTowerScoreItem.js.map
