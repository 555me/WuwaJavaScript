"use strict";
var __decorate = this && this.__decorate || function (t, e, i, r)
{
    var o;
    s = arguments.length;
    n = s < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, r);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (n = (s < 3 ? o(n) : 3 < s ? o(e, i, n) : o(e, i)) || n);
    return 3 < s && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseGravityComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
FORBID_ROTATE_TAG_IDS = [865073480];
let BaseGravityComponent = class BaseGravityComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ocv = new Map;
        this.ncv = Vector_1.Vector.Create(0, 0, -1);
        this.scv = void 0;
        this.MoveComp = void 0
    }
    OnStart()
    {
        return this.MoveComp = this.Entity.GetComponent(51);
        this.MoveComp || Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 4, "[BaseGravityComponent] BaseMoveComponent not found");
        this.InitGravityDirect(), !0
    }
    OnEnd()
    {
        return this.ocv.clear(), !(this.scv = void 0)
    }
    InitGravityDirect()
    {
        var t = this.Entity.GetComponent(0);
        t && (t = t.GetInitGravityDirection()) && this.SetDefaultGravityDirect(Vector_1.Vector.Create(t))
    }
    SetDefaultGravityDirect(t)
    {
        this.ncv.Set(t.X, t.Y, t.Z), void 0 === this.scv && this.ApplyGravityToMoveComp(this.ncv, !0, -1, !0)
    }
    SetGravityByPriority(t, e; i = !0; r = -1; o = !1)
    {
        let s = this.ocv.get(t);
        s || (s = {
            Active: !1,
            Direction: Vector_1.Vector.Create()
        }; this.ocv.set(t, s)), s.Direction.Set(e.X, e.Y, e.Z);
        s.Active = !0;
        this.acv(i, r, o)
    }
    StopGravityByPriority(t; e = !0; i = -1; r = !1)
    {
        t = this.ocv.get(t);
        t && t.Active && (t.Active = !1; this.acv(e, i, r))
    }
    GetDefaultGravityDirect()
    {
        return this.ncv
    }
    GetActiveGravityDirect()
    {
        if (void 0 !== this.scv)
        {
            var t = this.ocv.get(this.scv);
            if (t?.Active) return t.Direction
        }
        return this.ncv
    }
    GetActivePriority()
    {
        return this.scv
    }
    IsPriorityActive(t)
    {
        return this.ocv.get(t)?.Active ?? !1
    }
    acv(t, e, i)
    {
        let r = void 0;
        for (var [o, s] of this.ocv) s.Active && (void 0 === r || o > r) && (r = o);
        var n;
        void 0 !== (this.scv = r) ? (n = this.ocv.get(r); this.ApplyGravityToMoveComp(n.Direction, t, e, i)) : this.ApplyGravityToMoveComp(this.ncv, t, e, i)
    }
    ApplyGravityToMoveComp(t; e = !0; i = -1; r = !1)
    {
        this.MoveComp && (r || this.WTv() ? this.MoveComp.SetGravityDirectWithoutRotateByNumber(t.X, t.Y, t.Z) : this.MoveComp.SetGravityDirectByNumber(t.X, t.Y, t.Z, e, i))
    }
    WTv()
    {
        var t = this.Entity.GetComponent(229);
        if (t)
            for (const e of FORBID_ROTATE_TAG_IDS)
                if (t.HasTag(e)) return !0;
        return !1
    }
};
BaseGravityComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(52)], BaseGravityComponent);
exports.BaseGravityComponent = BaseGravityComponent;
//# sourceMappingURL=BaseGravityComponent.js.map
