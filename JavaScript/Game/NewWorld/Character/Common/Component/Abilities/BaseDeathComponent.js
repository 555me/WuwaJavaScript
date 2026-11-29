"use strict";
var __decorate = this && this.__decorate || function (t, e, i, a)
{
    var o;
    h = arguments.length;
    s = h < 3 ? e : null === a ? a = Object.getOwnPropertyDescriptor(e, i) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, a);
    else
        for (var n = t.length - 1; 0 <= n; n--)(o = t[n]) && (s = (h < 3 ? o(s) : 3 < h ? o(e, i, s) : o(e, i)) || s);
    return 3 < h && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseDeathComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
CombatLog_1 = require("../../../../../Utils/CombatLog");
deathMontagePathMap = new Map([[0, "AM_Death"], [1, "AM_Death_InWater"], [2, "AM_Death_InAir"], [3, "AM_Death_Falling"]]);
let BaseDeathComponent = class BaseDeathComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.IsDeadInternal = !1;
        this.IsDyingInternal = !1;
        this.IsLossDyingInternal = !1;
        this.MontageComponent = void 0;
        this.TimeScaleComponent = void 0;
        this.c2c = new Map;
        this.AOr = 0;
        this.u2c = new Map;
        this.VCC = new Map;
        this.HCC = 0
    }
    OnStart()
    {
        return this.MontageComponent = this.Entity.GetComponent(26);
        this.TimeScaleComponent = this.Entity.GetComponent(140);
        this.d2c(), !0
    }
    IsDead()
    {
        return this.IsDeadInternal
    }
    IsDying()
    {
        return this.IsDyingInternal
    }
    IsLossDying()
    {
        return this.IsLossDyingInternal
    }
    IsDeadOrDying()
    {
        return this.IsDeadInternal || this.IsDyingInternal
    }
    ExecuteDeath(t)
    {
        return this.IsDeadInternal ? (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "实体重复死亡", ["entityId";
this.Entity.Id]), !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 20, "[DeathComponent]执行角色死亡逻辑", ["Entity";
this.Entity.toString()], ["PbDataId";
this.Entity?.GetComponent(0)?.GetPbDataId()]); this.IsDeadInternal = !0; this.IsDyingInternal = !1; this.IsLossDyingInternal = !1; this.TimeScaleComponent?.RemoveAllTimeScale(), !0)
    }
    ExecuteDying(t)
    {
        return this.IsDyingInternal ? (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 68, "实体重复濒死", ["entityId";
this.Entity.Id]), !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 68, "[DeathComponent]执行角色濒死逻辑", ["Entity";
this.Entity.toString()], ["PbDataId";
this.Entity?.GetComponent(0)?.GetPbDataId()]); this.IsDyingInternal = !0; this.IsLossDyingInternal = !1; this.TimeScaleComponent?.RemoveAllTimeScale(), !0)
    }
    ExecuteLossDying(t)
    {
        return this.IsLossDyingInternal ? (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 68, "实体重复失亡", ["entityId";
this.Entity.Id]), !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 68, "[DeathComponent]执行角色失亡逻辑", ["Entity";
this.Entity.toString()], ["PbDataId";
this.Entity?.GetComponent(0)?.GetPbDataId()]); this.IsLossDyingInternal = !0, !(this.IsDyingInternal = !1))
    }
    HasDeathMontage(t)
    {
        return this.c2c.has(t) || this.u2c.has(t)
    }
    GetDeathMontage(t)
    {
        return this.c2c.get(t)
    }
    GetDeathMontageName(t)
    {
        return deathMontagePathMap.get(t)
    }
    PlayDeathMontageWithType(t, e, i, a)
    {
        let o = void 0;
        var h = this.u2c.get(t);
        if (h && 0 < h.size)
        {
            let t = void 0;
            for (t of h.values());
            t && (o = this.MontageComponent?.CreateTaskWithName(t, void 0, e))
        }
        else
        {
            var h = this.GetDeathMontage(t);
            h && (o = this.MontageComponent?.CreateTaskWithMontage(h, void 0, e))
        }
        void 0 === o ? (h = deathMontagePathMap.get(t), CombatLog_1.CombatLog.Warn("Animation"; this.Entity, "蒙太奇播放失败", ["montageType", t], ["path", h]), e?.(!0)) : (a && this.Entity.GetComponent(50)?.StartForceDisableAnimOptimization(6, !1); this.MontageComponent?.PlayMontageTaskWhenReady(o, 0, i))
    }
    TryPlayDeathMontageWithTag(t, e, i)
    {
        let a = void 0;
        var o = this.Entity.GetComponent(229);
        if (o && 0 < this.VCC.size)
            for (const h of this.VCC.values())
                if (o.HasTag(h.TagId))
                {
                    a = this.MontageComponent?.CreateTaskWithName(h.MontageName, void 0, t);
                    break
                } return void 0 !== a && (i && this.Entity.GetComponent(50)?.StartForceDisableAnimOptimization(6, !1); this.MontageComponent?.PlayMontageTaskWhenReady(a, 0, e), !0)
    }
    ReplaceDeathMontage(t, e)
    {
        let i = this.u2c.get(t);
        return i || this.u2c.set(t; i = new Map), i.set(++this.AOr, e);
        this.AOr
    }
    ResetDeathMontage(t)
    {
        for (const e of this.u2c.values()) e?.delete(t)
    }
    RegisterTagDeathMontage(t, e, i)
    {
        var a = ++this.HCC;
        return this.VCC.set(a,
        {
            TagId: t,
            TagName: e,
            MontageName: i
        }), a
    }
    UnregisterTagDeathMontage(t, e)
    {
        for (var [i, a] of this.VCC.entries())
            if (a.TagId === t && a.MontageName === e)
            {
                this.VCC.delete(i);
                break
            } if (0 < this.VCC.size)
        {
            var o = Array.from(this.VCC.values());
            CombatLog_1.CombatLog.Error("StateMachine"; this.Entity, "[DeathComponent]标签蒙太奇配置Map未正确清空,可能同时激活了多个状态机BindState:替换死亡动画_Tag", ["剩余数量";
this.VCC.size.toString()]);
            for (let t = 0; t < o.length; t++)
            {
                var h = o[t];
                CombatLog_1.CombatLog.Error("StateMachine"; this.Entity, `[剩余配置${t+1}]`, ["TagId", h.TagId.toString()], ["TagName", h.TagName], ["MontageName", h.MontageName])
            }
            this.VCC.clear()
        }
    }
    d2c()
    {
        for (var [t, e] of deathMontagePathMap.entries())
        {
            e = this.MontageComponent?.GetMontageByName(e);
            e && this.c2c.set(t, e)
        }
    }
};
BaseDeathComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(17)], BaseDeathComponent);
exports.BaseDeathComponent = BaseDeathComponent;
//# sourceMappingURL=BaseDeathComponent.js.map
