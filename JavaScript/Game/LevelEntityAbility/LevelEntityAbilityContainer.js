"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEntityAbilityContainer = void 0;
const Log_1 = require("../../Core/Common/Log");
EventSystem_1 = require("../Common/Event/EventSystem");
LevelEntityAbilityCenter_1 = require("./LevelEntityAbilityCenter");
class LevelEntityAbilityContainer
{
    constructor(t)
    {
        this.Jh = t;
        this.V_y = new Map;
        this.H_y = [];
        this.j_y = !1;
        this.$_y = new Map;
        this.W_y = new Set;
        this.K_y = new Set;
        this.Q_y = new Map;
        for (let t = 0; t < 2;
            ++t) this.H_y.push([])
    }
    Destroy()
    {
        for (const e of this.W_y) try
        {
            this.V_y.get(e)?.OnDeactivated(this.Jh)
        }
        catch (t)
        {
            this.X_y("LevelEntityAbility Deactivated执行异常", e, t)
        }
        for (var [t, i] of this.V_y) this.sya(t), i.OnDestroy(this.Jh);
        this.W_y.clear();
        this.V_y.clear();
        this.Q_y.clear();
        this.K_y.clear();
        this.$_y.clear();
        this.j_y = !1;
        for (const s of this.H_y) s.length = 0
    }
    AddAbilities(t)
    {
        for (const i of t)
            if (!this.AddAbility(i)) return !1;
        return !0
    }
    AddAbility(t)
    {
        if (!this.V_y.has(t))
        {
            var i = LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.CreateAbility(t);
            if (!i || !i.OnAddAbility(this.Jh)) return Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 49, "LevelEntityAbility AddAbility失败", ["type", t]), !1;
            this.V_y.set(t, i);
            this.j_y = !0;
            this.Vr(t);
            this.Y_y(t) ? this.K_y.add(t) : this.z_y(i)
        }
        return !0
    }
    RemoveAbilities(t)
    {
        for (const i of t) this.RemoveAbility(i)
    }
    RemoveAbility(i)
    {
        if (this.V_y.has(i))
        {
            if (this.W_y.has(i))
            {
                this.W_y.delete(i);
                try
                {
                    this.V_y.get(i)?.OnDeactivated(this.Jh)
                }
                catch (t)
                {
                    this.X_y("LevelEntityAbility Deactivated执行异常", i, t)
                }
            }
            this.sya(i);
            this.V_y.delete(i);
            this.K_y.delete(i);
            this.j_y = !0
        }
    }
    BlockAbilities(t, i)
    {
        let e = this.$_y.get(t);
        e || (e = new Set; this.$_y.set(t, e));
        var s = e.size;
        e.has(i) || (e.add(i), 0 < s) || this.J_y(t)
    }
    UnblockAbilities(t, i)
    {
        var e = this.$_y.get(t);
        e && e.has(i) && (e.delete(i); 0 === e.size) && (this.$_y.delete(t); this.J_y(t))
    }
    J_y(t)
    {
        t = LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.GetAbilitiesByBlockTag(t);
        if (t)
            for (const e of t)
            {
                var i = this.V_y.get(e);
                if (i)
                    if (this.Y_y(e))
                    {
                        if (!this.K_y.has(e))
                        {
                            this.K_y.add(e);
                            try
                            {
                                this.Z_y(i, !1)
                            }
                            catch (t)
                            {
                                this.X_y("LevelEntityAbility Deactivated执行异常", e, t)
                            }
                        }
                    }
                else this.K_y.delete(e) && this.z_y(i)
            }
    }
    Y_y(t)
    {
        t = LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.GetConfig(t)?.BlockedTags;
        if (t)
            for (const i of t)
                if (this.$_y.has(i)) return !0;
        return !1
    }
    Z_y(t, i)
    {
        var e = t.Type;
        i ? this.W_y.has(e) || (this.W_y.add(e), t.OnActivated(this.Jh)) : this.W_y.has(e) && (this.W_y.delete(e), t.OnDeactivated(this.Jh))
    }
    euy(t)
    {
        var i = t.Type;
        this.W_y.has(i) ? t.ShouldDeactivate(this.Jh) && this.Z_y(t, !1) : t.ShouldActivate(this.Jh) && this.Z_y(t, !0)
    }
    z_y(i)
    {
        try
        {
            this.euy(i)
        }
        catch (t)
        {
            this.X_y("LevelEntityAbility Evaluate执行异常", i.Type, t)
        }
    }
    Vr(t)
    {
        var i = LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.GetConfig(t)?.Events;
        if (i)
        {
            var e = this.Jh;
            if (e)
            {
                var s = () =>
                {
                    this.tuy(t)
                };
                this.Q_y.set(t, s);
                for (const h of i) EventSystem_1.EventSystem.AddWithTarget(e, h, s)
            }
        }
    }
    sya(t)
    {
        var i = this.Q_y.get(t);
        if (i)
        {
            var e = this.Jh;
            s = LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.GetConfig(t)?.Events;
            if (e && s)
                for (const h of s) EventSystem_1.EventSystem.RemoveWithTarget(e, h, i);
            this.Q_y.delete(t)
        }
    }
    tuy(t)
    {
        this.K_y.has(t) || (t = this.V_y.get(t)) && this.z_y(t)
    }
    X_y(t, i, e)
    {
        e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Capability", 49, t, e, ["type", i], ["entity";
this.Jh?.Id], ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 49, t, ["type", i], ["entity";
this.Jh?.Id], ["error", String(e)])
    }
    Tick(t)
    {
        this.iuy(0, t)
    }
    AfterTick(t)
    {
        this.iuy(1, t)
    }
    iuy(t, i)
    {
        if (0 !== this.V_y.size)
        {
            t = this.ruy(t);
            if (0 !== t.length)
                for (const s of t)
                {
                    var e = s.Type;
                    if (this.V_y.has(e) && !this.K_y.has(e)) try
                    {
                        s.NeedTickActivate && this.euy(s);
                        this.W_y.has(e) && s.OnTick(this.Jh, i)
                    }
                    catch (t)
                    {
                        this.X_y("LevelEntityAbility Run执行异常", e, t)
                    }
                }
        }
    }
    ruy(t)
    {
        return this.j_y && (this.ouy(); this.j_y = !1);
        this.H_y[t]
    }
    ouy()
    {
        for (const t of this.H_y) t.length = 0;
        for (const i of this.V_y.values())(i.NeedTickActivate || i.NeedTick) && this.H_y[i.TickPhase].push(i);
        for (const e of this.H_y) e.sort((t, i) => t.TickOrder - i.TickOrder)
    }
}
exports.LevelEntityAbilityContainer = LevelEntityAbilityContainer;
//# sourceMappingURL=LevelEntityAbilityContainer.js.map
