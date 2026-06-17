"use strict";
var __decorate = this && this.__decorate || function (t, e, a, o) {
    var i, h = arguments.length,
        n = h < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, a) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, a, o);
    else
        for (var s = t.length - 1; 0 <= s; s--)(i = t[s]) && (n = (h < 3 ? i(n) : 3 < h ? i(e, a, n) : i(e, a)) ||
            n);
    return 3 < h && n && Object.defineProperty(e, a, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseDeathComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    deathMontagePathMap = new Map([
        [0, "AM_Death"],
        [1, "AM_Death_InWater"],
        [2, "AM_Death_InAir"],
        [3, "AM_Death_Falling"]
    ]);
let BaseDeathComponent = class BaseDeathComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.IsDeadInternal = !1, this.MontageComponent = void 0, this.TimeScaleComponent =
            void 0, this.c2c = new Map, this.AOr = 0, this.u2c = new Map, this.VCC = new Map, this.HCC = 0
    }
    OnStart() {
        return this.MontageComponent = this.Entity.GetComponent(26), this.TimeScaleComponent = this.Entity
            .GetComponent(136), this.d2c(), !0
    }
    IsDead() {
        return this.IsDeadInternal
    }
    ExecuteDeath(t) {
        return this.IsDeadInternal ? (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 19, "实体重复死亡", [
            "entityId", this.Entity.Id
        ]), !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 19, "[DeathComponent]执行角色死亡逻辑", [
            "Entity", this.Entity.toString()
        ], ["PbDataId", this.Entity?.GetComponent(0)
            ?.GetPbDataId()
        ]), this.IsDeadInternal = !0, this.TimeScaleComponent?.RemoveAllTimeScale(), !0)
    }
    HasDeathMontage(t) {
        return this.c2c.has(t) || this.u2c.has(t)
    }
    GetDeathMontage(t) {
        return this.c2c.get(t)
    }
    GetDeathMontageName(t) {
        return deathMontagePathMap.get(t)
    }
    PlayDeathMontageWithType(t, e, a, o) {
        let i = void 0;
        var h = this.u2c.get(t);
        if (h && 0 < h.size) {
            let t = void 0;
            for (t of h.values());
            t && (i = this.MontageComponent?.CreateTaskWithName(t, void 0, e))
        } else {
            var h = this.GetDeathMontage(t);
            h && (i = this.MontageComponent?.CreateTaskWithMontage(h, void 0, e))
        }
        void 0 === i ? (h = deathMontagePathMap.get(t), CombatLog_1.CombatLog.Warn("Animation", this.Entity,
            "蒙太奇播放失败", ["montageType", t], ["path", h]), e?.(!0)) : (o && this.Entity.GetComponent(49)
            ?.StartForceDisableAnimOptimization(6, !1), this.MontageComponent?.PlayMontageTaskWhenReady(i,
                0, a))
    }
    TryPlayDeathMontageWithTag(t, e, a) {
        let o = void 0;
        var i = this.Entity.GetComponent(221);
        if (i && 0 < this.VCC.size)
            for (const h of this.VCC.values())
                if (i.HasTag(h.TagId)) {
                    o = this.MontageComponent?.CreateTaskWithName(h.MontageName, void 0, t);
                    break
                } return void 0 !== o && (a && this.Entity.GetComponent(49)
            ?.StartForceDisableAnimOptimization(6, !1), this.MontageComponent?.PlayMontageTaskWhenReady(o,
                0, e), !0)
    }
    ReplaceDeathMontage(t, e) {
        let a = this.u2c.get(t);
        return a || this.u2c.set(t, a = new Map), a.set(++this.AOr, e), this.AOr
    }
    ResetDeathMontage(t) {
        for (const e of this.u2c.values()) e?.delete(t)
    }
    RegisterTagDeathMontage(t, e, a) {
        var o = ++this.HCC;
        return this.VCC.set(o, {
            TagId: t,
            TagName: e,
            MontageName: a
        }), o
    }
    UnregisterTagDeathMontage(t, e) {
        for (var [a, o] of this.VCC.entries())
            if (o.TagId === t && o.MontageName === e) {
                this.VCC.delete(a);
                break
            } if (0 < this.VCC.size) {
            var i = Array.from(this.VCC.values());
            CombatLog_1.CombatLog.Error("StateMachine", this.Entity,
                "[DeathComponent]标签蒙太奇配置Map未正确清空,可能同时激活了多个状态机BindState:替换死亡动画_Tag", ["剩余数量", this.VCC.size
                    .toString()
                ]);
            for (let t = 0; t < i.length; t++) {
                var h = i[t];
                CombatLog_1.CombatLog.Error("StateMachine", this.Entity, `[剩余配置${t+1}]`, ["TagId", h.TagId
                    .toString()
                ], ["TagName", h.TagName], ["MontageName", h.MontageName])
            }
            this.VCC.clear()
        }
    }
    d2c() {
        for (var [t, e] of deathMontagePathMap.entries()) {
            e = this.MontageComponent?.GetMontageByName(e);
            e && this.c2c.set(t, e)
        }
    }
};
BaseDeathComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(17)], BaseDeathComponent), exports
    .BaseDeathComponent = BaseDeathComponent;
//# sourceMappingURL=BaseDeathComponent.js.map
