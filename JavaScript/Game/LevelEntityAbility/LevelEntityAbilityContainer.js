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
        this.Gdy = new Map;
        this.qdy = [];
        this.Ody = !1;
        this.Fdy = new Map;
        this.Ndy = new Set;
        this.Vdy = new Set;
        this.Hdy = new Map;
        for (let t = 0; t < 2;
            ++t) this.qdy.push([])
    }
    Destroy()
    {
        for (const e of this.Ndy) try
        {
            this.Gdy.get(e)?.OnDeactivated(this.Jh)
        }
        catch (t)
        {
            this.jdy("LevelEntityAbility Deactivated执行异常", e, t)
        }
        for (var [t, i] of this.Gdy) this.sya(t), i.OnDestroy(this.Jh);
        this.Ndy.clear();
        this.Gdy.clear();
        this.Hdy.clear();
        this.Vdy.clear();
        this.Fdy.clear();
        this.Ody = !1;
        for (const s of this.qdy) s.length = 0
    }
    AddAbilities(t)
    {
        for (const i of t)
            if (!this.AddAbility(i)) return !1;
        return !0
    }
    AddAbility(t)
    {
        if (!this.Gdy.has(t))
        {
            var i = LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.CreateAbility(t);
            if (!i || !i.OnAddAbility(this.Jh)) return Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 49, "LevelEntityAbility AddAbility失败", ["type", t]), !1;
            this.Gdy.set(t, i);
            this.Ody = !0;
            this.Vr(t);
            this.$dy(t) ? this.Vdy.add(t) : this.Wdy(i)
        }
        return !0
    }
    RemoveAbilities(t)
    {
        for (const i of t) this.RemoveAbility(i)
    }
    RemoveAbility(i)
    {
        if (this.Gdy.has(i))
        {
            if (this.Ndy.has(i))
            {
                this.Ndy.delete(i);
                try
                {
                    this.Gdy.get(i)?.OnDeactivated(this.Jh)
                }
                catch (t)
                {
                    this.jdy("LevelEntityAbility Deactivated执行异常", i, t)
                }
            }
            this.sya(i);
            this.Gdy.delete(i);
            this.Vdy.delete(i);
            this.Ody = !0
        }
    }
    BlockAbilities(t, i)
    {
        let e = this.Fdy.get(t);
        e || (e = new Set; this.Fdy.set(t, e));
        var s = e.size;
        e.has(i) || (e.add(i), 0 < s) || this.Kdy(t)
    }
    UnblockAbilities(t, i)
    {
        var e = this.Fdy.get(t);
        e && e.has(i) && (e.delete(i); 0 === e.size) && (this.Fdy.delete(t); this.Kdy(t))
    }
    Kdy(t)
    {
        t = LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.GetAbilitiesByBlockTag(t);
        if (t)
            for (const e of t)
            {
                var i = this.Gdy.get(e);
                if (i)
                    if (this.$dy(e))
                    {
                        if (!this.Vdy.has(e))
                        {
                            this.Vdy.add(e);
                            try
                            {
                                this.Qdy(i, !1)
                            }
                            catch (t)
                            {
                                this.jdy("LevelEntityAbility Deactivated执行异常", e, t)
                            }
                        }
                    }
                else this.Vdy.delete(e) && this.Wdy(i)
            }
    }
    $dy(t)
    {
        t = LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.GetConfig(t)?.BlockedTags;
        if (t)
            for (const i of t)
                if (this.Fdy.has(i)) return !0;
        return !1
    }
    Qdy(t, i)
    {
        var e = t.Type;
        i ? this.Ndy.has(e) || (this.Ndy.add(e), t.OnActivated(this.Jh)) : this.Ndy.has(e) && (this.Ndy.delete(e), t.OnDeactivated(this.Jh))
    }
    Xdy(t)
    {
        var i = t.Type;
        this.Ndy.has(i) ? t.ShouldDeactivate(this.Jh) && this.Qdy(t, !1) : t.ShouldActivate(this.Jh) && this.Qdy(t, !0)
    }
    Wdy(i)
    {
        try
        {
            this.Xdy(i)
        }
        catch (t)
        {
            this.jdy("LevelEntityAbility Evaluate执行异常", i.Type, t)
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
                    this.Ydy(t)
                };
                this.Hdy.set(t, s);
                for (const h of i) EventSystem_1.EventSystem.AddWithTarget(e, h, s)
            }
        }
    }
    sya(t)
    {
        var i = this.Hdy.get(t);
        if (i)
        {
            var e = this.Jh;
            s = LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.GetConfig(t)?.Events;
            if (e && s)
                for (const h of s) EventSystem_1.EventSystem.RemoveWithTarget(e, h, i);
            this.Hdy.delete(t)
        }
    }
    Ydy(t)
    {
        this.Vdy.has(t) || (t = this.Gdy.get(t)) && this.Wdy(t)
    }
    jdy(t, i, e)
    {
        e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Capability", 49, t, e, ["type", i], ["entity";
this.Jh?.Id], ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 49, t, ["type", i], ["entity";
this.Jh?.Id], ["error", String(e)])
    }
    Tick(t)
    {
        this.zdy(0, t)
    }
    AfterTick(t)
    {
        this.zdy(1, t)
    }
    zdy(t, i)
    {
        if (0 !== this.Gdy.size)
        {
            t = this.Jdy(t);
            if (0 !== t.length)
                for (const s of t)
                {
                    var e = s.Type;
                    if (this.Gdy.has(e) && !this.Vdy.has(e)) try
                    {
                        s.NeedTickActivate && this.Xdy(s);
                        this.Ndy.has(e) && s.OnTick(this.Jh, i)
                    }
                    catch (t)
                    {
                        this.jdy("LevelEntityAbility Run执行异常", e, t)
                    }
                }
        }
    }
    Jdy(t)
    {
        return this.Ody && (this.Zdy(); this.Ody = !1);
        this.qdy[t]
    }
    Zdy()
    {
        for (const t of this.qdy) t.length = 0;
        for (const i of this.Gdy.values())(i.NeedTickActivate || i.NeedTick) && this.qdy[i.TickPhase].push(i);
        for (const e of this.qdy) e.sort((t, i) => t.TickOrder - i.TickOrder)
    }
}
exports.LevelEntityAbilityContainer = LevelEntityAbilityContainer;
//# sourceMappingURL=LevelEntityAbilityContainer.js.map
