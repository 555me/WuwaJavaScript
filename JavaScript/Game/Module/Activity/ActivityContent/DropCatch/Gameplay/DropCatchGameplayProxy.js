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
        this.DWg = void 0, this.UWg = void 0, this.xWg = void 0, this.e$C = new Set, this.G6C = void 0, this.IJt = (e, t) => {
            this.PauseGameplay("Guide_" + e)
        }, this.W7f = e => {
            this.ResumeGameplay("Guide_" + e)
        }, this.t$C = i => {
            UiManager_1.UiManager.IsViewOpen("GuideTutorialView") || UiManager_1.UiManager.IsViewOpen("GuideTutorialPopView") ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "引导组重置,需要等待引导界面关闭", ["groupId", i]), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.CloseView, (e, t) => {
                "GuideTutorialView" !== e && "GuideTutorialPopView" !== e || this.ResumeGameplay("Guide_" + i)
            })) : this.ResumeGameplay("Guide_" + i)
        }
    }
    RegisterView(e) {
        this.UWg = e
    }
    async StartGameplay(e) {
        this.Ore(), this.xWg ? (this.xWg.GetCurGameplayId() === e && 3 !== this.DWg?.GetGameplayState() && this.C3C(2), this.xWg.Reset()) : this.xWg = new DropCatchGameplayViewModel_1.DropCatchGameplayViewModel, this.xWg.SetCurGameplayId(e), this.xWg.SetGameplayTimeStamp(String(TimeUtil_1.TimeUtil.GetServerTimeStamp())), this.DWg || (this.DWg = new DropCatchGameplayLogic_1.DropCatchGameplayLogic), this.DWg.Init(this);
        e = [];
        this.UWg ? (e.push(this.UWg?.ResetView(!0)), e.push(this.UWg?.PlayStartSequence())) : e.push(UiManager_1.UiManager.OpenViewAsync("DropCatchGameplayView", this)), await Promise.all(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "DropCatchGameStart"), await this.O6C(), this.DWg?.Ready(), this.UWg?.PlayCountDown(() => {
            0 === this.DWg?.GetGameplayState() && this.DWg?.Play()
        }), this.p3C()
    }
    PauseGameplay(e) {
        this.e$C.add(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "外部调用暂停游戏", ["reason", e], ["PauseCount", this.e$C.size]), 1 === this.e$C.size && (this.G6C = new CustomPromise_1.CustomPromise, this.DWg?.Pause(), this.UWg?.Pause(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("DropCatch", 87, "暂停游戏逻辑")
    }
    ResumeGameplay(e) {
        this.e$C.delete(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "外部调用恢复游戏", ["reason", e], ["PauseCount", this.e$C.size]), 0 === this.e$C.size && (this.G6C?.SetResult(void 0), this.DWg?.Resume(), this.UWg?.Resume(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("DropCatch", 87, "恢复游戏逻辑")
    }
    SettleGameplay(e) {
        this.DWg?.End(), UiManager_1.UiManager.OpenView("DropCatchGameplayResultView", this), ControllerHolder_1.ControllerHolder.DropCatchGameplayController.SettleGameplay({
            GameplayId: this.xWg.GetCurGameplayId(),
            Score: this.xWg.GetCurScore()
        }, () => {
            this.C3C(e)
        })
    }
    OnGameplayViewDestroyed() {
        this.kre(), this.DWg?.Destroy(), this.DWg = void 0, this.xWg = void 0, this.UWg = void 0
    }
    EndGameplay() {
        this.UWg && (UiManager_1.UiManager.CloseView("DropCatchGameplayView"), this.UWg = void 0)
    }
    UseRoleSkill() {
        this.DWg?.UseRoleSkill(), this.xWg?.AddSkillTimes()
    }
    AddScore(e) {
        e *= this.DWg.GetAddScoreRate();
        this.xWg?.AddScore(e), this.UWg?.UpdateScore()
    }
    GetCurScore() {
        return this.xWg?.GetCurScore() ?? 0
    }
    GetCurGameplayId() {
        return this.xWg?.GetCurGameplayId() ?? 0
    }
    GetDropItemRecord() {
        return this.xWg?.GetDropItemRecord()
    }
    AddDropItemRecord(e) {
        this.xWg?.AddDropItemRecord(e)
    }
    GetGameplayConfig() {
        var e = this.xWg?.GetCurGameplayId();
        if (e) return ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(e)
    }
    GetGameplayLogic() {
        return this.DWg
    }
    GetGameplayViewModel() {
        return this.xWg
    }
    GetGameplayView() {
        return this.UWg
    }
    GetEnableDebug() {
        return ControllerHolder_1.ControllerHolder.DropCatchGameplayController.EnableDebug
    }
    p3C() {
        if (this.xWg) {
            var e = this.xWg.GetCurGameplayId(),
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
                            for (const s of this.xWg.GetScoreLevels()) a >= s && e++;
                            o.i_first_pass = e
                        }
                        o.s_trace_id = this.xWg.GetGameplayTimeStamp(), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o)
                    }
                }
            }
        }
    }
    C3C(i) {
        if (this.xWg && this.DWg) {
            var r = this.xWg.GetCurGameplayId(),
                o = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(r)?.ActivityId;
            if (o) {
                var a = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(o);
                if (a) {
                    var s = a.GetLevelData(r);
                    if (s) {
                        var n = new LogReportDefine_1.DropCatchGameplayEndReport,
                            h = (n.i_activity_id = o, n.i_inst_id = r, s.HighestScore),
                            _ = this.xWg.GetCurScore();
                        let e = 0,
                            t = 0;
                        for (const v of this.xWg.GetScoreLevels()) h >= v && e++, _ >= v && t++;
                        n.i_first_pass = t > e ? 1 : 0, n.s_trace_id = this.xWg.GetGameplayTimeStamp(), n.i_result = t, n.i_reason = i, n.i_get_score = _, n.i_skill_times = this.xWg.GetSkillTimes(), n.i_cost_time = this.DWg.GetGameplayTimeMgr().GetTime() * TimeUtil_1.TimeUtil.Millisecond, n.i_add_time = this.xWg.GetAddTime();
                        var l, m, o = this.xWg.GetDropItemRecord();
                        n.o_item_report = [0, 0, 0, 0];
                        for ([l, m] of o) 1 === l ? n.o_item_report[0] = m : 2 === l ? n.o_item_report[1] = m : 0 === (ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(l))?.EffectType ? n.o_item_report[2] = m : n.o_item_report[3] = m;
                        ControllerHolder_1.ControllerHolder.LogReportController.LogReport(n), ModelManager_1.ModelManager.ActivityModel.SaveActivityData(a.Id, r, 0, 0, 1)
                    }
                }
            }
        }
    }
    async O6C() {
        this.G6C && (Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "等待暂停状态"), await this.G6C.Promise, this.G6C = void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("DropCatch", 87, "暂停状态结束")
    }
    Ore() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupOpening, this.IJt) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuideGroupOpening, this.IJt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupFinished, this.W7f) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuideGroupFinished, this.W7f), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupRest, this.t$C) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuideGroupRest, this.t$C)
    }
    kre() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupOpening, this.IJt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuideGroupOpening, this.IJt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupFinished, this.W7f) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuideGroupFinished, this.W7f), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupRest, this.t$C) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuideGroupRest, this.t$C)
    }
    PlayFlow(e) {
        e = {
            FlowId: e,
            ParentViewId: this.UWg?.GetViewId()
        };
        UiManager_1.UiManager.OpenView("DropCatchChatPopView", e)
    }
}
exports.DropCatchGameplayProxy = DropCatchGameplayProxy;
//# sourceMappingURL=DropCatchGameplayProxy.js.map