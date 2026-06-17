"use strict";
var __decorate = this && this.__decorate || function (e, t, i, o) {
    var r, s = arguments.length,
        n = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(r = e[h]) && (n = (s < 3 ? r(n) : 3 < s ? r(t, i, n) : r(t, i)) ||
            n);
    return 3 < s && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterShieldComponent = exports.CharacterShield = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ShieldById_1 = require("../../../../../Core/Define/ConfigQuery/ShieldById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    CombatMessage_1 = require("../../../../Module/CombatMessage/CombatMessage"),
    SceneTeamController_1 = require("../../../../Module/SceneTeam/SceneTeamController"),
    AbilityEvent_1 = require("./Abilities/AbilityEvent");
class CharacterShield {
    constructor(e, t, i) {
        this.Id = e, this.TemplateId = t, this.Value = i, this.Priority = 0, this.ShieldValue = 0, this.HandleId =
            0, this.HandleId = e;
        e = ShieldById_1.configShieldById.GetConfig(t);
        e ? (this.Priority = e.Priority, this.ShieldValue = i) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle",
            35, "护盾添加失败，护盾Id不存在", ["Id", t])
    }
}
exports.CharacterShield = CharacterShield;
let CharacterShieldComponent = class CharacterShieldComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.m1t = void 0, this.Xte = void 0, this.Kjr = new Map, this.Qjr = 0
    }
    get ShieldTotal() {
        return this.Qjr
    }
    OnStart() {
        return this.m1t = this.Entity.CheckGetComponent(188), this.Xte = this.Entity.CheckGetComponent(221), !0
    }
    OnActivate() {
        this.Kjr.clear(), this.Qjr = 0;
        var e = this.Entity.GetComponent(0)
            .ComponentDataMap.get("Jys")
            ?.Jys?.LTs;
        if (e)
            for (const t of e) this.Add(t.uVn, t.v9n, t.ETs);
        return !0
    }
    Xjr(e) {
        0 === this.Qjr && 0 < e ? this.Xte.AddTag(1219330576) : 0 < this.Qjr && this.Qjr + e <= 0 && this.Xte
            .RemoveTag(1219330576), this.Qjr += e, EventSystem_1.EventSystem.EmitWithTarget(this.Entity,
                EventDefine_1.EEventName.CharShieldChange, this.Qjr)
    }
    Add(e, t, i, o = 0) {
        var r;
        this.Kjr.get(e) ? this.ChangeValue(e, t, i, o) : (r = new CharacterShield(e, t, i), this.Kjr.set(e, r),
            this.Xjr(r.ShieldValue), this.o8d(0, i, o, t)), this.m1t.TriggerEvents(7, this.m1t, {})
    }
    Remove(e, t, i = 1) {
        var o = this.Kjr.get(e);
        o && (this.Xjr(-o.ShieldValue), this.$jr(), this.Kjr.delete(e), this.o8d(o.ShieldValue, 0, i, t))
    }
    ChangeValue(e, t, i, o = 2) {
        var r, s = this.Kjr.get(e);
        s ? (r = s.ShieldValue, s.ShieldValue = i, this.Xjr(i - r), this.o8d(r, i, o, t)) : this.Add(e, t, i)
    }
    static OnShieldUpdateNotify(e, t) {
        var i = e?.GetComponent(82);
        if (i)
            for (const s of t.kAs) {
                var o = s.OAs,
                    r = Protocol_1.Aki.Protocol.O4s;
                o === r.Proto_EShieldUpdateTypeAdd && 0 < s.ETs ? i.Add(s.uVn, s.v9n, s.ETs) : o === r
                    .Proto_EShieldUpdateTypeDel && 0 === s.ETs ? i.Remove(s.uVn, s.v9n) : o === r
                    .Proto_EShieldUpdateTypeModify && 0 < s.ETs ? i.ChangeValue(s.uVn, s.v9n, s.ETs) : Log_1.Log
                    .CheckWarn() && Log_1.Log.Warn("Battle", 35, "护盾更新错误", ["shield", s])
            }
    }
    GetShieldValue(e) {
        if (0 === e) return this.ShieldTotal;
        let t = 0;
        for (const i of this.Kjr.values()) i.TemplateId === e && (t += i.ShieldValue);
        return t
    }
    $jr() {
        this.m1t.TriggerEvents(8, this.m1t, {})
    }
    o8d(e, t, i, o) {
        SceneTeamController_1.SceneTeamController.EmitAbilityEvent(this.Entity, 5, AbilityEvent_1.DEFAULT_KEY,
            this.Entity, e, t, i, o)
    }
    GetDebugShieldInfo() {
        return this.Kjr.entries()
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("E3n", !1)], CharacterShieldComponent, "OnShieldUpdateNotify", null),
    CharacterShieldComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(82)], CharacterShieldComponent),
    exports.CharacterShieldComponent = CharacterShieldComponent;
//# sourceMappingURL=CharacterShieldComponent.js.map
