"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelGeneralBaseFrameScheduler = void 0;
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    Time_1 = require("../../Core/Common/Time"),
    EntitySystem_1 = require("../../Core/Entity/EntitySystem"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    LevelGeneralContextDefine_1 = require("./LevelGeneralContextDefine"),
    MAX_ACTION_PER_FRAME_LEVEL_1 = 10,
    MAX_ACTION_PER_FRAME_LEVEL_2 = 20,
    MAX_ACTION_PER_FRAME_LEVEL_3 = 40,
    FRAME_LIMIT_LEVEL_1 = 30,
    FRAME_LIMIT_LEVEL_2 = 60,
    MAX_ACTION_QUEUE_LENGTH = 100,
    LOW_PRIORITY_ACTION_ALIVE_FRAME = 30;
class LevelGeneralBaseFrameScheduler {
    static get kbm() {
        return 0 === this.qbm && this.OnSettingFrameRateChanged(UE.GameUserSettings.GetGameUserSettings().GetFrameRateLimit()), this.qbm
    }
    static PushActionToFrameScheduler(e, t, i, _) {
        if (!this.FrameSchedulerEnabled) return !1;
        if (!(i instanceof LevelGeneralContextDefine_1.CombinationContext)) return !1;
        var n = i.GetContextByType(10)?.EventName;
        if (this.FrameSchedulerLogEnabled && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "LevelEvent行为是否分帧", ["EventName", n], ["是否分帧", n && this.Obm.has(n)], ["普通分帧任务队列长度", this.Gbm.length], ["低优先级分帧队列长度", this.Fbm.length]), !n || !this.Obm.has(n)) return !1;
        const r = i.GetContextByType(1);
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79, "CombinationContext不合法, 内部必须包含EntityContext", ["InParams", t], ["Context", i], ["ActionId", _]), !1;
        if (r.EntityId && "MusicListener" === EntitySystem_1.EntitySystem.GetComponent(r.EntityId, 0)?.GetPbModelConfig()?.EntityType) return this.Fbm.length > this.Qwm ? (this.FrameSchedulerLogEnabled && Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 79, "LevelEvent分帧任务超过最大容量, 需要关注", ["EventName", n]), !1) : (this.Fbm.push({
            FrameEnqueued: Time_1.Time.Frame,
            Action: () => {
                e.ExecuteNew(t, r, _)
            }
        }), this.FrameSchedulerLogEnabled && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "LevelEvent行为进入低优先级分帧队列", ["EventName", n], ["低优先级分帧队列长度", this.Fbm.length]), !0);
        return this.Gbm.length > MAX_ACTION_QUEUE_LENGTH ? (this.FrameSchedulerLogEnabled && Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 79, "LevelEvent分帧任务超过最大容量, 需要关注", ["EventName", n]), !1) : (this.Gbm.push(() => {
            e.ExecuteNew(t, r, _)
        }), this.FrameSchedulerLogEnabled && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "LevelEvent行为进入普通分帧队列", ["EventName", n], ["分帧队列长度", this.Gbm.length]), !0)
    }
    static UpdateActionFrameScheduler() {
        for (; 0 < this.Gbm.length && this.Nbm < this.kbm;) this.Gbm.shift()?.(), this.Nbm++, this.FrameSchedulerLogEnabled && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "执行普通分帧队列任务LevelEvent行为", ["当前帧已执行任务数", this.Nbm], ["每帧最大任务数", this.kbm]);
        for (; 0 < this.Fbm.length && this.Nbm < this.kbm;) {
            var e = this.Fbm.shift();
            if (!e) return;
            Time_1.Time.Frame - e.FrameEnqueued > LOW_PRIORITY_ACTION_ALIVE_FRAME ? this.FrameSchedulerLogEnabled && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "低优先级分帧队列任务超出生命周期, 直接丢弃", ["行为入队帧", e.FrameEnqueued], ["当前帧", Time_1.Time.Frame]) : (e.Action?.(), this.Nbm++, this.FrameSchedulerLogEnabled && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "执行低优先级分帧队列任务LevelEvent行为", ["当前帧已执行任务数", this.Nbm], ["每帧最大任务数", this.kbm]))
        }
        this.Nbm = 0
    }
    static ClearActionFrameScheduler() {
        this.FrameSchedulerLogEnabled && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "离开场景前清理积压的LevelEvent分帧任务", ["分帧任务队列长度", this.Gbm.length]), this.Nbm = 0, this.Gbm.length = 0
    }
    static OnSettingFrameRateChanged(e) {
        e <= FRAME_LIMIT_LEVEL_1 ? this.qbm = MAX_ACTION_PER_FRAME_LEVEL_1 : e <= FRAME_LIMIT_LEVEL_2 ? this.qbm = MAX_ACTION_PER_FRAME_LEVEL_2 : this.qbm = MAX_ACTION_PER_FRAME_LEVEL_3
    }
    static UpdateMaxActionPerFrame(e) {
        this.qbm = e
    }
    static UpdateMaxActionQueueLength(e) {
        this.Qwm = e
    }
}(exports.LevelGeneralBaseFrameScheduler = LevelGeneralBaseFrameScheduler).Obm = new Set([EventDefine_1.EEventName.CheckMusicBeatsEvent]), LevelGeneralBaseFrameScheduler.Gbm = [], LevelGeneralBaseFrameScheduler.Fbm = [], LevelGeneralBaseFrameScheduler.qbm = 0, LevelGeneralBaseFrameScheduler.Qwm = MAX_ACTION_QUEUE_LENGTH, LevelGeneralBaseFrameScheduler.Nbm = 0, LevelGeneralBaseFrameScheduler.FrameSchedulerLogEnabled = !1, LevelGeneralBaseFrameScheduler.FrameSchedulerEnabled = !0;
//# sourceMappingURL=LevelGeneralBaseFrameScheduler.js.map