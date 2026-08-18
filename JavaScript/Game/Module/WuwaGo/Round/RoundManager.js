"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoundManager = void 0;
const Log_1 = require("../../../../Core/Common/Log");
WuWaGoRoleController_1 = require("../Controller/Role/WuWaGoRoleController");
GearAndBowTrapRoundStepExecutor_1 = require("./GearAndBowTrapRoundStepExecutor");
MovableFloorRoundStepExecutor_1 = require("./MovableFloorRoundStepExecutor");
SequentialRoundStepExecutor_1 = require("./SequentialRoundStepExecutor");
class RoundManager
{
    constructor()
    {
        this.GameData = void 0;
        this.b00 = new Map([[0, []], [1, []], [2, []], [6, []], [3, []], [4, []], [5, []]]);
        this.P00 = !1;
        this.QZe = void 0;
        this.Qk0 = void 0;
        this.Xk0 = void 0;
        this.A00 = !1;
        this.U00 = 0;
        this.Yk0 = new Map;
        this.zk0 = void 0;
        this.kk0 = (t, e) =>
        {
            this.QZe = t;
            this.Xk0 = e ?? (t ? t.Type + ":" + t.Id : void 0)
        }
    }
    get CurProcessUnit()
    {
        return this.QZe instanceof WuWaGoRoleController_1.WuWaGoRoleController ? this.QZe : void 0
    }
    get IsBusy()
    {
        return this.P00
    }
    get CurrentStep()
    {
        return this.Qk0
    }
    get CurrentProcessDebugName()
    {
        return this.Xk0
    }
    Init(t, e, s)
    {
        this.GameData = t;
        this.U00++;
        t = new GearAndBowTrapRoundStepExecutor_1.GearAndBowTrapRoundStepExecutor(t => this.b00.get(t), () => this.U00, (t, e) =>
        {
            this.kk0(t, e)
        });
        this.zk0 = new SequentialRoundStepExecutor_1.SequentialRoundStepExecutor(t => this.b00.get(t), () => this.U00, (t, e) =>
        {
            this.kk0(t, e)
        }; t => this.B00(t));
        this.Yk0.clear();
        this.Yk0.set(3, new MovableFloorRoundStepExecutor_1.MovableFloorRoundStepExecutor(e, () => this.U00, (t, e) =>
        {
            this.kk0(t, e)
        }, async (t, e) =>
        {
            this.B00(e) || await s?.(t)
        }));
        this.Yk0.set(5, t);
        this.Yk0.set(6, t)
    }
    RegisterUnit(t, e)
    {
        t = this.b00.get(t);
        t && t.push(e)
    }
    Clear()
    {
        this.U00++;
        for (var [, t] of this.b00) t.length = 0;
        this.P00 = !1;
        this.QZe = void 0;
        this.Qk0 = void 0;
        this.Xk0 = void 0;
        this.A00 = !1
    }
    ResetForRollback()
    {
        this.U00++;
        this.P00 = !1;
        this.QZe = void 0;
        this.Qk0 = void 0;
        this.Xk0 = void 0;
        this.A00 = !1
    }
    RemoveController(t)
    {
        var e;
        s = t.Role.IsMonster ? 4 : 0;
        i = this.b00.get(s);
        i ? 0 <= (e = i.indexOf(t)) && i.splice(e, 1) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "尝试移除未注册步骤的 Controller", ["controllerId", t.Id], ["step", s])
    }
    Tick(t)
    {
        this.P00 || this.EnterNextRound()
    }
    EnterNextRound()
    {
        this.GameData.Round++;
        this.P00 = !0;
        this.A00 = !1;
        var t = ++this.U00;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "进入新回合", ["round";
this.GameData.Round]);
        this.D00(t)
    }
    async D00(t)
    {
        try
        {
            await this.x00(t);
            this.B00(t) || await this.k00(t)
        }
        finally
        {
            this.U00 === t && (this.P00 = !1; this.Qk0 = void 0; this.QZe = void 0; this.Xk0 = void 0)
        }
    }
    async x00(t)
    {
        await this.G00(0, t)
    }
    async k00(t)
    {
        await this.p9_(RoundManager.O00, t)
    }
    async RunResolutionPhaseAsync()
    {
        var t = ++this.U00;
        this.A00 = !1;
        this.P00 = !0;
        this.GameData.Round++;
        try
        {
            await this.k00(t)
        }
        finally
        {
            this.U00 === t && (this.P00 = !1; this.Qk0 = void 0; this.QZe = void 0; this.Xk0 = void 0)
        }
    }
    async p9_(t, e)
    {
        for (const s of t)
        {
            if (this.B00(e)) return;
            if ((!s.ShouldExecute || s.ShouldExecute(this)) && ("PostMoveMonster" === s.PhaseTag && Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "跟踪怪行动后执行追加机关反应步骤", ["step", s.Step]), await this.G00(s.Step, e); this.B00(e))) return
        }
    }
    async G00(t, e)
    {
        if (this.U00 === e)
        {
            var s = this.b00.get(t);
            if (s && 0 !== s.length)
            {
                this.Qk0 = t;
                var i = this.Jk0(t);
                try
                {
                    await i.Execute(t, [...s], e)
                }
                finally
                {
                    this.U00 === e && this.Qk0 === t && (this.Qk0 = void 0)
                }
            }
        }
    }
    ShouldAbortCurrentRound()
    {
        return this.B00(this.U00)
    }
    B00(t)
    {
        return this.U00 !== t || !!(t = this.GameData.MainControlRole) && (!!t.IsDead || (this.GameData.GetGridById(t.StandGridId)?.IsEndPoint ?? !1))
    }
    NotifyMoveMonsterActed()
    {
        this.A00 = !0
    }
    Jk0(t)
    {
        return this.Yk0.get(t) ?? this.zk0
    }
}(exports.RoundManager = RoundManager).O00 = [
{
    Step: 1,
    PhaseTag: "Normal"
},
{
    Step: 2,
    PhaseTag: "Normal"
},
{
    Step: 3,
    PhaseTag: "Normal"
},
{
    Step: 4,
    PhaseTag: "Normal"
},
{
    Step: 1,
    PhaseTag: "PostMoveMonster",
    ShouldExecute: t => t.A00
},
{
    Step: 2,
    PhaseTag: "PostMoveMonster",
    ShouldExecute: t => t.A00
},
{
    Step: 3,
    PhaseTag: "PostMoveMonster",
    ShouldExecute: t => t.A00
},
{
    Step: 5,
    PhaseTag: "Normal"
},
{
    Step: 6,
    PhaseTag: "Normal"
}];
//# sourceMappingURL=RoundManager.js.map
