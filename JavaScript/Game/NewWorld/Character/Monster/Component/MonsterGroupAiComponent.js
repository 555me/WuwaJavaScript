"use strict";
var __decorate = this && this.__decorate || function (e, o, t, r)
{
    var n;
    s = arguments.length;
    p = s < 3 ? o : null === r ? r = Object.getOwnPropertyDescriptor(o, t) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) p = Reflect.decorate(e, o, t, r);
    else
        for (var i = e.length - 1; 0 <= i; i--)(n = e[i]) && (p = (s < 3 ? n(p) : 3 < s ? n(o, t, p) : n(o, t)) || p);
    return 3 < s && p && Object.defineProperty(o, t, p), p
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MonsterGroupAiComponent = void 0;
const RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
BaseGroupAiComponent_1 = require("../../Common/Component/BaseGroupAiComponent");
let MonsterGroupAiComponent = class MonsterGroupAiComponent extends BaseGroupAiComponent_1.BaseGroupAiComponent
{
    OnGroupPatrolRegistered()
    {
        this.Entity.GetComponent(227)?.AddTag(-1250067672)
    }
    ShouldForceResetPatrolOnLargeDelta()
    {
        return !1
    }
    PushPatrolMoveInfo(e)
    {
        1 !== e && super.PushPatrolMoveInfo(e)
    }
};
MonsterGroupAiComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(352)], MonsterGroupAiComponent);
exports.MonsterGroupAiComponent = MonsterGroupAiComponent;
//# sourceMappingURL=MonsterGroupAiComponent.js.map
