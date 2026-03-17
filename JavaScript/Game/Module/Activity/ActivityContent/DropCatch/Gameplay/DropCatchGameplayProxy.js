"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayProxy = void 0;
const CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LogReportDefine_1 = require("../../../../LogReport/LogReportDefine"),
    DropCatchGameplayViewModel_1 = require("./DropCatchGameplayViewModel"),
    DropCatchGameplayLogic_1 = require("./Logic/DropCatchGameplayLogic");
class DropCatchGameplayProxy {
    constructor() {
        this.K$g = void 0, this.Q$g = void 0, this.X$g = void 0, this.AIC = 0, this.DIC = void 0, this.IJt = (e, t) => {
            this.PauseGameplay("Guide_" + e)
        }, this.W7f = e => {
            this.ResumeGameplay("Guide_" + e)
        }
    }
    RegisterView(e) {
        this.Q$g = e
    }
    async StartGameplay(e) {
        this.Ore(), this.X$g ? (this.X$g.GetCurGameplayId() === e && this.jEC(2), this.X$g.Reset()) : this.X$g = new DropCatchGameplayViewModel_1.DropCatchGameplayViewModel, this.X$g.SetCurGameplayId(e), this.X$g.SetGameplayTimeStamp(String(TimeUtil_1.TimeUtil.GetServerTimeStamp())), this.K$g || (this.K$g = new DropCatchGameplayLogic_1.DropCatchGameplayLogic), this.K$g.Init(this);
        e = [];
        this.Q$g ? (e.push(this.Q$g?.ResetView(!0)), e.push(this.Q$g?.PlayStartSequence())) : e.push(UiManager_1.UiManager.OpenViewAsync("DropCatchGameplayView", this)), await Promise.all(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "DropCatchGameStart"), await this.UIC(), this.K$g?.Ready(), this.Q$g?.PlayCountDown(() => {
            this.K$g?.Play()
        }), this.$EC()
    }
    PauseGameplay(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "外部调用暂停游戏", ["reason", e]), this.AIC++, 1 === this.AIC && (this.DIC = new CustomPromise_1.CustomPromise, this.K$g?.Pause(), this.Q$g?.Pause(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("DropCatch", 87, "暂停游戏逻辑")
    }
    ResumeGameplay(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "外部调用恢复游戏", ["reason", e]), this.AIC--, 0 === this.AIC && (this.DIC?.SetResult(void 0), this.K$g?.Resume(), this.Q$g?.Resume(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("DropCatch", 87, "恢复游戏逻辑")
    }
    SettleGameplay(e) {
        this.K$g?.End(), UiManager_1.UiManager.OpenView("DropCatchGameplayResultView", this), ControllerHolder_1.ControllerHolder.DropCatchGameplayController.SettleGameplay({
            GameplayId: this.X$g.GetCurGameplayId(),
            Score: this.X$g.GetCurScore()
        }, () => {
            this.jEC(e)
        })
    }
    EndGameplay() {
        this.kre(), this.K$g?.Destroy(), this.K$g = void 0, this.Q$g && (UiManager_1.UiManager.CloseView("DropCatchGameplayView"), this.Q$g = void 0), this.X$g = void 0
    }
    UseRoleSkill() {
        this.K$g?.UseRoleSkill(), this.X$g?.AddSkillTimes()
    }
    AddScore(e) {
        e *= this.K$g.GetAddScoreRate();
        this.X$g?.AddScore(e), this.Q$g?.UpdateScore()
    }
    GetCurScore() {
        return this.X$g?.GetCurScore() ?? 0
    }
    GetCurGameplayId() {
        return this.X$g?.GetCurGameplayId() ?? 0
    }
    GetDropItemRecord() {
        return this.X$g?.GetDropItemRecord()
    }
    AddDropItemRecord(e) {
        this.X$g?.AddDropItemRecord(e)
    }
    GetGameplayConfig() {
        var e = this.X$g?.GetCurGameplayId();
        if (e) return ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(e)
    }
    GetGameplayLogic() {
        return this.K$g
    }
    GetGameplayViewModel() {
        return this.X$g
    }
    GetGameplayView() {
        return this.Q$g
    }
    GetEnableDebug() {
        return ControllerHolder_1.ControllerHolder.DropCatchGameplayController.EnableDebug
    }
    $EC() {
        if (this.X$g) {
            var e = this.X$g.GetCurGameplayId(),
                t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(e)?.ActivityId;
            if (t) {
                var i = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(t);
                if (i) {
                    var r = i.GetLevelData(e);
                    if (r) {
                        var o = new LogReportDefine_1.DropCatchGameplayStartReport,
                            t = (o.i_activity_id = t, o.i_inst_id = e, ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(i.Id, 0, e, 0, 0));
                        if (0 === t) o.i_first_pass = -1;
                        else {
                            var a = r.HighestScore;
                            let e = 0;
                            for (const s of this.X$g.GetScoreLevels()) a >= s && e++;
                            o.i_first_pass = e
                        }
                        o.s_trace_id = this.X$g.GetGameplayTimeStamp(), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o)
                    }
                }
            }
        }
    }
    jEC(i) {
        if (this.X$g && this.K$g) {
            var r = this.X$g.GetCurGameplayId(),
                o = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(r)?.ActivityId;
            if (o) {
                var a = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(o);
                if (a) {
                    var s = a.GetLevelData(r);
                    if (s) {
                        var h = new LogReportDefine_1.DropCatchGameplayEndReport,
                            n = (h.i_activity_id = o, h.i_inst_id = r, s.HighestScore),
                            _ = this.X$g.GetCurScore();
                        let e = 0,
                            t = 0;
                        for (const p of this.X$g.GetScoreLevels()) n >= p && e++, _ >= p && t++;
                        h.i_first_pass = t > e ? 1 : 0, h.s_trace_id = this.X$g.GetGameplayTimeStamp(), h.i_result = t, h.i_reason = i, h.i_get_score = _, h.i_skill_times = this.X$g.GetSkillTimes(), h.i_cost_time = this.K$g.GetGameplayTimeMgr().GetTime() * TimeUtil_1.TimeUtil.Millisecond, h.i_add_time = this.X$g.GetAddTime();
                        var l, m, o = this.X$g.GetDropItemRecord();
                        h.o_item_report = [0, 0, 0, 0];
                        for ([l, m] of o) 1 === l ? h.o_item_report[0] = m : 2 === l ? h.o_item_report[1] = m : 0 === (ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(l))?.EffectType ? h.o_item_report[2] = m : h.o_item_report[3] = m;
                        ControllerHolder_1.ControllerHolder.LogReportController.LogReport(h), ModelManager_1.ModelManager.ActivityModel.SaveActivityData(a.Id, r, 0, 0, 1)
                    }
                }
            }
        }
    }
    async UIC() {
        this.DIC && (Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "等待暂停状态"), await this.DIC.Promise, this.DIC = void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("DropCatch", 87, "暂停状态结束")
    }
    Ore() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupOpening, this.IJt) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuideGroupOpening, this.IJt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupFinished, this.W7f) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuideGroupFinished, this.W7f)
    }
    kre() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupOpening, this.IJt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuideGroupOpening, this.IJt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupFinished, this.W7f) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuideGroupFinished, this.W7f)
    }
}
exports.DropCatchGameplayProxy = DropCatchGameplayProxy;
//# sourceMappingURL=DropCatchGameplayProxy.js.map