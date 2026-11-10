"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var o;
    n = arguments.length;
    h = n < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(o = t[r]) && (h = (n < 3 ? o(h) : 3 < n ? o(e, i, h) : o(e, i)) || h);
    return 3 < n && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseFrozenComponent = void 0;
const EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
CombatLog_1 = require("../../../../../Utils/CombatLog");
ETERNAL_DURATION = 1e7;
let BaseFrozenComponent = class BaseFrozenComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComponent = void 0;
        this.$br = void 0;
        this.ybr = void 0;
        this.Ibr = void 0;
        this.Tbr = void 0;
        this.Lbr = (t, e) =>
        {
            e && this.ActorComponent?.Actor.StopAnimMontage()
        };
        this.Dbr = new Map;
        this.mdu = new Map;
        this.DBu = 0;
        this.BBu = 0;
        this.FrozenLockSet = new Set
    }
    OnStart()
    {
        return this.ActorComponent = this.Entity.GetComponent(2);
        this.$br = this.Entity.GetComponent(70);
        this.ybr = this.Entity.CheckGetComponent(140);
        this.Ubr(), !0
    }
    OnEnd()
    {
        return this.Ibr && (this.Ibr.EndTask(); this.Ibr = void 0);
        this.Tbr && (this.Tbr.EndTask(); this.Tbr = void 0), !0
    }
    OnClear()
    {
        return this.FrozenLockSet.clear(), !0
    }
    Ubr()
    {
        var t = this.Entity.CheckGetComponent(227);
        this.Ibr = t.ListenForTagAddOrRemove(2118071836; this.Lbr)
    }
    AddTimeScaleByBuff(t, e, i, s, o)
    {
        this.Dbr.has(t) || this.$br?.IsImmuneTimeScaleEffect() || (e = this.ybr.SetTimeScale(e, i, o, s ?? ETERNAL_DURATION, 6); this.Dbr.set(t, e))
    }
    RemoveTimeScaleByBuff(t)
    {
        var e = this.Dbr.get(t);
        e && this.ybr.RemoveTimeScale(e);
        this.Dbr.delete(t)
    }
    SetForeverTimeScale(t, e, i)
    {
        this.RemoveForeverTimeScale(t);
        let s = i + this.DBu;
        s < 0 && (CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "buff额外效果83设置时间碰撞系数小于0,强制设置为0", ["BuffHandleId", t], ["timeDilation", i], ["BaseBuffForeverTimeScale";
this.DBu]); s = 0);
        i = this.ybr.SetForeverTimeScale(6, s, e);
        this.mdu.set(t, i)
    }
    RemoveForeverTimeScale(t)
    {
        var e = this.mdu.get(t);
        e && (this.ybr.RemoveForeverTimeScale(e); this.mdu.delete(t))
    }
    SetBuffBaseForeverTimeScale(t)
    {
        this.DBu !== t && (this.DBu = t; this.BBu && (this.ybr.RemoveForeverTimeScale(this.BBu); this.BBu = 0), 0 < t) && (this.BBu = this.ybr.SetForeverTimeScale(6, t))
    }
    IsFrozen()
    {
        return !1
    }
    SetFrozen(t)
    {}
    RefreshFrozen()
    {
        var t = 0 < this.FrozenLockSet.size;
        this.SetFrozen(t), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharAfterFrozenChange, t)
    }
    LockFrozen(t)
    {
        this.FrozenLockSet.has(t) || (this.FrozenLockSet.add(t); this.RefreshFrozen())
    }
    UnlockFrozen(t)
    {
        this.FrozenLockSet.delete(t) && this.RefreshFrozen()
    }
};
BaseFrozenComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(18)], BaseFrozenComponent);
exports.BaseFrozenComponent = BaseFrozenComponent;
//# sourceMappingURL=BaseFrozenComponent.js.map
