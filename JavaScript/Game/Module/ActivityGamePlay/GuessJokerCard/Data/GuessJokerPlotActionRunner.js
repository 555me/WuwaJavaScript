"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerPlotActionRunner = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
class GuessJokerPlotActionRunner {
    constructor() {
        this.Queue = [], this.CurrentAction = void 0, this.IMg = new Map, this.TMg = new Set, this.bMg = !1, this
            .Qjg = new Map
    }
    PushPlotActions(t) {
        for (const i of t) this.RMg(i)
    }
    RMg(t) {
        var i, s, o, e = t.Timing;
        e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78,
                "猜鬼牌剧情 - PlotActionRunner.PushPlotAction.PushPlotAction：push plot action " + t.PlotId), this
            .CurrentAction && this.CurrentAction.CanHardCut && t.CanHardCut ? (Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("GuessJokerCard", 78,
                    `猜鬼牌剧情 - PlotActionRunner.PushPlotAction.硬切：打断当前plot ${this.CurrentAction.PlotId}，执行新plot ` +
                    t.PlotId), this.Xjg(), this.CurrentAction = t, this.CurrentAction.Start()) : (i = this.LMg(
                    e, t.PlayerType), s = this.wMg(e, t.PlayerType), o = this.PMg(e, t.PlayerType), i || s ||
                o ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78,
                    `猜鬼牌剧情 - PlotActionRunner.PushPlotAction.${e}失败，因为：队列中：${i}，执行中：${s}，CD中：` + o) : (this.Qjg
                    .set(t, Date.now()), this.Queue.push(t))))
    }
    Xjg() {
        var t, i, s;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78,
            "猜鬼牌剧情 - PlotActionRunner.InterruptCurrentAction：interrupt current action"), this.CurrentAction && (
            s = (t = this.CurrentAction)
            .Timing, i = t.PlayerType, s = this.doC(s, i), this.TMg.delete(s), this.bMg = !1, this.Qjg.delete(
            t), this.OnActionDone(t), t.Finish(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard",
                78, "猜鬼牌剧情 - PlotActionRunner.InterruptCurrentAction：finish current action"), this
            .CurrentAction = void 0)
    }
    LMg(t, i) {
        for (const s of this.Queue)
            if (s && !s.IsDone() && void 0 !== s.PlayerType && void 0 !== s.Timing && s.Timing === t && s
                .PlayerType === i) return !0;
        return !1
    }
    doC(t, i) {
        return t + "_" + i
    }
    wMg(t, i) {
        t = this.doC(t, i);
        return this.TMg.has(t)
    }
    PMg(t, i) {
        t = this.doC(t, i), i = this.IMg.get(t);
        return !!i && Date.now() < i
    }
    AMg(t, i) {
        var s = t.Cd;
        0 < s && (i = this.doC(i, t.PlayerType), this.IMg.set(i, Date.now() + s))
    }
    Tick(t) {
        var i, s;
        void 0 === this.CurrentAction && 0 < this.Queue.length && (this.CurrentAction = this.GetNextAction(), this
            .CurrentAction) && this.CurrentAction.Start(), this.CurrentAction && (this.CurrentAction.Tick(t),
            i = (t = this.CurrentAction)
            .Timing, s = t.PlayerType, s = this.doC(i, s), this.TMg.has(s) || this.TMg.add(s), this.bMg || t
            .IsInDelay || (this.AMg(t, i), this.bMg = !0), this.CurrentAction.IsDone()) && (this.OnActionDone(
            this.CurrentAction), this.CurrentAction.Finish(), this.CurrentAction = void 0)
    }
    GetNextAction() {
        let t = void 0;
        for (; 0 < this.Queue.length;) {
            var i = this.Queue.shift();
            if (!i) break;
            var s = this.Qjg.get(i);
            if (!s) {
                t = i;
                break
            }
            this.Qjg.delete(i);
            var o = i.WaitDeleteTime;
            if (o <= 0) {
                t = i;
                break
            }
            s = Date.now() - s;
            if (s < o) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78,
                        `猜鬼牌剧情 - PlotActionRunner.Tick.执行plot ${i.PlotId}，等待时间：${s}ms，配置WaitDeleteTime：${o}ms`), t =
                    i;
                break
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78,
                `猜鬼牌剧情 - PlotActionRunner.Tick.丢弃plot ${i.PlotId}，等待时间：${s}ms，已超过配置WaitDeleteTime：${o}ms`)
        }
        return t
    }
    OnActionDone(t) {
        var i = t.Timing,
            t = t.PlayerType,
            i = this.doC(i, t);
        this.TMg.delete(i), this.bMg = !1
    }
    Destroy() {
        this.CurrentAction && (this.CurrentAction.Finish(), this.CurrentAction = void 0), this.IMg.clear(), this.TMg
            .clear(), this.bMg = !1, this.Queue.length = 0
    }
}
exports.GuessJokerPlotActionRunner = GuessJokerPlotActionRunner;
//# sourceMappingURL=GuessJokerPlotActionRunner.js.map
