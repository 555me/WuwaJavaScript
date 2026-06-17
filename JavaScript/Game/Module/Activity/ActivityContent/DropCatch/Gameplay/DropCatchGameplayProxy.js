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
        this.xWg = void 0, this.BWg = void 0, this.kWg = void 0, this.xYC = new Set, this.P$C = void 0, this.IJt = (
            e, t) => {
            this.PauseGameplay("Guide_" + e)
        }, this.W7f = e => {
            this.ResumeGameplay("Guide_" + e)
        }, this.BYC = i => {
            UiManager_1.UiManager.IsViewOpen("GuideTutorialView") || UiManager_1.UiManager.IsViewOpen(
                "GuideTutorialPopView") ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87,
                "引导组重置,需要等待引导界面关闭", ["groupId", i]), EventSystem_1.EventSystem.Once(EventDefine_1
                .EEventName.CloseView, (e, t) => {
                    "GuideTutorialView" !== e && "GuideTutorialPopView" !== e || this.ResumeGameplay(
                        "Guide_" + i)
                })) : this.ResumeGameplay("Guide_" + i)
        }
    }
    RegisterView(e) {
        this.BWg = e
    }
    async StartGameplay(e) {
        this.Ore(), this.kWg ? (this.kWg.GetCurGameplayId() === e && 3 !== this.xWg?.GetGameplayState() && this.Y6C(
                2), this.kWg.Reset()) : this.kWg = new DropCatchGameplayViewModel_1.DropCatchGameplayViewModel, this
            .kWg.SetCurGameplayId(e), this.kWg.SetGameplayTimeStamp(String(TimeUtil_1.TimeUtil
            .GetServerTimeStamp())), this.xWg || (this.xWg = new DropCatchGameplayLogic_1.DropCatchGameplayLogic),
            this.xWg.Init(this);
        e = [];
        this.BWg ? (e.push(this.BWg?.ResetView(!0)), e.push(this.BWg?.PlayStartSequence())) : e.push(UiManager_1
                .UiManager.OpenViewAsync("DropCatchGameplayView", this)), await Promise.all(e), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "DropCatchGameStart"), await this.A$C(),
            this.xWg?.Ready(), this.BWg?.PlayCountDown(() => {
                0 === this.xWg?.GetGameplayState() && this.xWg?.Play()
            }), this.z6C()
    }
    PauseGameplay(e) {
        this.xYC.add(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "外部调用暂停游戏", ["reason", e], [
            "PauseCount", this.xYC.size
        ]), 1 === this.xYC.size && (this.P$C = new CustomPromise_1.CustomPromise, this.xWg?.Pause(), this.BWg
            ?.Pause(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("DropCatch", 87, "暂停游戏逻辑")
    }
    ResumeGameplay(e) {
        this.xYC.delete(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "外部调用恢复游戏", ["reason", e], [
            "PauseCount", this.xYC.size
        ]), 0 === this.xYC.size && (this.P$C?.SetResult(void 0), this.xWg?.Resume(), this.BWg?.Resume(), Log_1
            .Log.CheckInfo()) && Log_1.Log.Info("DropCatch", 87, "恢复游戏逻辑")
    }
    SettleGameplay(e) {
        this.xWg?.End(), UiManager_1.UiManager.OpenView("DropCatchGameplayResultView", this), ControllerHolder_1
            .ControllerHolder.DropCatchGameplayController.SettleGameplay({
                GameplayId: this.kWg.GetCurGameplayId(),
                Score: this.kWg.GetCurScore()
            }, () => {
                this.Y6C(e)
            })
    }
    OnGameplayViewDestroyed() {
        this.kre(), this.xWg?.Destroy(), this.xWg = void 0, this.kWg = void 0, this.BWg = void 0
    }
    EndGameplay() {
        this.BWg && (UiManager_1.UiManager.CloseView("DropCatchGameplayView"), this.BWg = void 0)
    }
    UseRoleSkill() {
        this.xWg?.UseRoleSkill(), this.kWg?.AddSkillTimes()
    }
    AddScore(e) {
        e *= this.xWg.GetAddScoreRate();
        this.kWg?.AddScore(e), this.BWg?.UpdateScore()
    }
    GetCurScore() {
        return this.kWg?.GetCurScore() ?? 0
    }
    GetCurGameplayId() {
        return this.kWg?.GetCurGameplayId() ?? 0
    }
    GetDropItemRecord() {
        return this.kWg?.GetDropItemRecord()
    }
    AddDropItemRecord(e) {
        this.kWg?.AddDropItemRecord(e)
    }
    GetGameplayConfig() {
        var e = this.kWg?.GetCurGameplayId();
        if (e) return ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(e)
    }
    GetGameplayLogic() {
        return this.xWg
    }
    GetGameplayViewModel() {
        return this.kWg
    }
    GetGameplayView() {
        return this.BWg
    }
    GetEnableDebug() {
        return ControllerHolder_1.ControllerHolder.DropCatchGameplayController.EnableDebug
    }
    z6C() {
        if (this.kWg) {
            var e = this.kWg.GetCurGameplayId(),
                t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(e)
                ?.ActivityId;
            if (t) {
                var i = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(t);
                if (i) {
                    var r = i.GetLevelData(e);
                    if (r) {
                        var o = new LogReportDefine_1.DropCatchGameplayStartReport,
                            t = (o.i_activity_id = t, o.i_inst_id = e, ModelManager_1.ModelManager.ActivityModel
                                .GetActivityCacheData(i.Id, 0, e, 0, 0));
                        if (0 === t) o.i_first_pass = -1;
                        else {
                            var a = r.HighestScore;
                            let e = 0;
                            for (const s of this.kWg.GetScoreLevels()) a >= s && e++;
                            o.i_first_pass = e
                        }
                        o.s_trace_id = this.kWg.GetGameplayTimeStamp(), ControllerHolder_1.ControllerHolder
                            .LogReportController.LogReport(o)
                    }
                }
            }
        }
    }
    Y6C(i) {
        if (this.kWg && this.xWg) {
            var r = this.kWg.GetCurGameplayId(),
                o = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(r)
                ?.ActivityId;
            if (o) {
                var a = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(o);
                if (a) {
                    var s = a.GetLevelData(r);
                    if (s) {
                        var n = new LogReportDefine_1.DropCatchGameplayEndReport,
                            h = (n.i_activity_id = o, n.i_inst_id = r, s.HighestScore),
                            _ = this.kWg.GetCurScore();
                        let e = 0,
                            t = 0;
                        for (const v of this.kWg.GetScoreLevels()) h >= v && e++, _ >= v && t++;
                        n.i_first_pass = t > e ? 1 : 0, n.s_trace_id = this.kWg.GetGameplayTimeStamp(), n.i_result =
                            t, n.i_reason = i, n.i_get_score = _, n.i_skill_times = this.kWg.GetSkillTimes(), n
                            .i_cost_time = this.xWg.GetGameplayTimeMgr()
                            .GetTime() * TimeUtil_1.TimeUtil.Millisecond, n.i_add_time = this.kWg.GetAddTime();
                        var l, m, o = this.kWg.GetDropItemRecord();
                        n.o_item_report = [0, 0, 0, 0];
                        for ([l, m] of o) 1 === l ? n.o_item_report[0] = m : 2 === l ? n.o_item_report[1] = m :
                            0 === (ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(l))
                            ?.EffectType ? n.o_item_report[2] = m : n.o_item_report[3] = m;
                        ControllerHolder_1.ControllerHolder.LogReportController.LogReport(n), ModelManager_1
                            .ModelManager.ActivityModel.SaveActivityData(a.Id, r, 0, 0, 1)
                    }
                }
            }
        }
    }
    async A$C() {
        this.P$C && (Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "等待暂停状态"), await this.P$C.Promise,
            this.P$C = void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("DropCatch", 87, "暂停状态结束")
    }
    Ore() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupOpening, this.IJt) || EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.GuideGroupOpening, this.IJt), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.GuideGroupFinished, this.W7f) || EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.GuideGroupFinished, this.W7f), EventSystem_1.EventSystem.Has(EventDefine_1
                .EEventName.GuideGroupRest, this.BYC) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .GuideGroupRest, this.BYC)
    }
    kre() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupOpening, this.IJt) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.GuideGroupOpening, this.IJt), EventSystem_1.EventSystem
            .Has(EventDefine_1.EEventName.GuideGroupFinished, this.W7f) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.GuideGroupFinished, this.W7f), EventSystem_1.EventSystem.Has(EventDefine_1
                .EEventName.GuideGroupRest, this.BYC) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .GuideGroupRest, this.BYC)
    }
    PlayFlow(e) {
        e = {
            FlowId: e,
            ParentViewId: this.BWg?.GetViewId()
        };
        UiManager_1.UiManager.OpenView("DropCatchChatPopView", e)
    }
}
exports.DropCatchGameplayProxy = DropCatchGameplayProxy;
//# sourceMappingURL=DropCatchGameplayProxy.js.map
