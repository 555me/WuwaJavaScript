"use strict";
var __decorate = this && this.__decorate || function (t, e, o, i) {
    var s, r = arguments.length,
        n = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, o, i);
    else
        for (var f = t.length - 1; 0 <= f; f--)(s = t[f]) && (n = (r < 3 ? s(n) : 3 < r ? s(e, o, n) : s(e, o)) ||
            n);
    return 3 < r && n && Object.defineProperty(e, o, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionBuffComponent = void 0;
const RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    PhantomUtil_1 = require("../../../../../Module/Phantom/PhantomUtil"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    CharacterBuffComponent_1 = require("./CharacterBuffComponent");
let VisionBuffComponent = class VisionBuffComponent extends CharacterBuffComponent_1.CharacterBuffComponent {
    constructor() {
        super(...arguments), this.a2r = void 0
    }
    h2r() {
        var t;
        return void 0 !== this.a2r ? this.a2r : !!(t = this.Entity.GetComponent(63)
            ?.GetAttributeHolder()) && t !== this.Entity && ((t = this.CreatureDataComponent
            .GetVisionComponent()) && (t = t.VisionId, t = PhantomUtil_1.PhantomUtil.GetVisionData(t),
            this.a2r = !0 === t?.buff是否转移), this.a2r ?? !1)
    }
    AddBuff(t, e) {
        var o;
        !(this.CreatureDataId === e.InstigatorId) && this.h2r() ? (o = (this.Entity.GetComponent(63)
                ?.GetAttributeHolder())
            ?.GetComponent(188)) && o !== this ? o.AddBuff(t, e) : CombatLog_1.CombatLog.Error("Buff", this
            .Entity, "添加幻象buff时无法获取到合法的召唤者", ["buffId", t], ["reason", e?.Reason]) : super.AddBuff(t, e)
    }
    RemoveBuff(t, e, o, i, s, r) {
        var n;
        this.h2r() && ((n = (this.Entity.GetComponent(63)
                        ?.GetAttributeHolder())
                    ?.GetComponent(188)) && n !== this ? n.RemoveBuff(t, e, o, i, s, r) : CombatLog_1.CombatLog
                .Error("Buff", this.Entity, "移除幻象buff时无法获取到合法的召唤者", ["buffId", t], ["reason", o])), super
            .RemoveBuff(t, e, o, i, s, r)
    }
    GetBuffApplyTarget(t, e) {
        var o;
        return this.CreatureDataId === e || !this.h2r() ? this : (o = (this.Entity.GetComponent(63)
                ?.GetAttributeHolder())
            ?.GetComponent(188)) && o !== this ? o.GetBuffApplyTarget(t, e) : void 0
    }
};
VisionBuffComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(190)], VisionBuffComponent), exports
    .VisionBuffComponent = VisionBuffComponent;
//# sourceMappingURL=VisionBuffComponent.js.map
