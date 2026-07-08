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
        this.M00 = new Map([[0, []], [1, []], [2, []], [6, []], [3, []], [4, []], [5, []]]);
        this.E00 = !1;
        this.QZe = void 0;
        this.dk0 = void 0;
        this.mk0 = void 0;
        this.I00 = !1;
        this.T00 = 0;
        this.gk0 = new Map;
        this.fk0 = void 0;
        this.tk0 = (t, e) =>
        {
            this.QZe = t;
            this.mk0 = e ?? (t ? t.Type + ":" + t.Id : void 0)
        }
    }
    get CurProcessUnit()
    {
        return this.QZe instanceof WuWaGoRoleController_1.WuWaGoRoleController ? this.QZe : void 0
    }
    get IsBusy()
    {
        return this.E00
    }
    get CurrentStep()
    {
        return this.dk0
    }
    get CurrentProcessDebugName()
    {
        return this.mk0
    }
    Init(t, e, s)
    {
        this.GameData = t;
        this.T00++;
        t = new GearAndBowTrapRoundStepExecutor_1.GearAndBowTrapRoundStepExecutor(t => this.M00.get(t), () => this.T00, (t, e) =>
        {
            this.tk0(t, e)
        });
        this.fk0 = new SequentialRoundStepExecutor_1.SequentialRoundStepExecutor(t => this.M00.get(t), () => this.T00, (t, e) =>
        {
            this.tk0(t, e)
        }; t => this.w00(t));
        this.gk0.clear();
        this.gk0.set(3, new MovableFloorRoundStepExecutor_1.MovableFloorRoundStepExecutor(e, () => this.T00, (t, e) =>
        {
            this.tk0(t, e)
        }, async (t, e) =>
        {
            this.w00(e) || await s?.(t)
        }));
        this.gk0.set(5, t);
        this.gk0.set(6, t)
    }
    RegisterUnit(t, e)
    {
        t = this.M00.get(t);
        t && t.push(e)
    }
    Clear()
    {
        this.T00++;
        for (var [, t] of this.M00) t.length = 0;
        this.E00 = !1;
        this.QZe = void 0;
        this.dk0 = void 0;
        this.mk0 = void 0;
        this.I00 = !1
    }
    ResetForRollback()
    {
        this.T00++;
        this.E00 = !1;
        this.QZe = void 0;
        this.dk0 = void 0;
        this.mk0 = void 0;
        this.I00 = !1
    }
    RemoveController(t)
    {
        var e;
        s = t.Role.IsMonster ? 4 : 0;
        i = this.M00.get(s);
        i ? 0 <= (e = i.indexOf(t)) && i.splice(e, 1) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "尝试移除未注册步骤的 Controller", ["controllerId", t.Id], ["step", s])
    }
    Tick(t)
    {
        this.E00 || this.EnterNextRound()
    }
    EnterNextRound()
    {
        this.GameData.Round++;
        this.E00 = !0;
        this.I00 = !1;
        var t = ++this.T00;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "进入新回合", ["round";
this.GameData.Round]);
        this.R00(t)
    }
    async R00(t)
    {
        try
        {
            await this.L00(t);
            this.w00(t) || await this.b00(t)
        }
        finally
        {
            this.T00 === t && (this.E00 = !1; this.dk0 = void 0; this.QZe = void 0; this.mk0 = void 0)
        }
    }
    async L00(t)
    {
        await this.A00(0, t)
    }
    async b00(t)
    {
        await this.p9_(RoundManager.U00, t)
    }
    async RunResolutionPhaseAsync()
    {
        var t = ++this.T00;
        this.I00 = !1;
        this.E00 = !0;
        this.GameData.Round++;
        try
        {
            await this.b00(t)
        }
        finally
        {
            this.T00 === t && (this.E00 = !1; this.dk0 = void 0; this.QZe = void 0; this.mk0 = void 0)
        }
    }
    async p9_(t, e)
    {
        for (const s of t)
        {
            if (this.w00(e)) return;
            if ((!s.ShouldExecute || s.ShouldExecute(this)) && ("PostMoveMonster" === s.PhaseTag && Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "跟踪怪行动后执行追加机关反应步骤", ["step", s.Step]), await this.A00(s.Step, e); this.w00(e))) return
        }
    }
    async A00(t, e)
    {
        if (this.T00 === e)
        {
            var s = this.M00.get(t);
            if (s && 0 !== s.length)
            {
                this.dk0 = t;
                var i = this.Ck0(t);
                try
                {
                    await i.Execute(t, [...s], e)
                }
                finally
                {
                    this.T00 === e && this.dk0 === t && (this.dk0 = void 0)
                }
            }
        }
    }
    ShouldAbortCurrentRound()
    {
        return this.w00(this.T00)
    }
    w00(t)
    {
        return this.T00 !== t || !!(t = this.GameData.MainControlRole) && (!!t.IsDead || (this.GameData.GetGridById(t.StandGridId)?.IsEndPoint ?? !1))
    }
    NotifyMoveMonsterActed()
    {
        this.I00 = !0
    }
    Ck0(t)
    {
        return this.gk0.get(t) ?? this.fk0
    }
}(exports.RoundManager = RoundManager).U00 = [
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
    ShouldExecute: t => t.I00
},
{
    Step: 2,
    PhaseTag: "PostMoveMonster",
    ShouldExecute: t => t.I00
},
{
    Step: 3,
    PhaseTag: "PostMoveMonster",
    ShouldExecute: t => t.I00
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
