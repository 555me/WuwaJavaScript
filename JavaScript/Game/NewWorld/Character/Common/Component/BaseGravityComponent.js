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
        this.jhv = new Map;
        this.$hv = Vector_1.Vector.Create(0, 0, -1);
        this.Whv = void 0;
        this.MoveComp = void 0
    }
    OnStart()
    {
        return this.MoveComp = this.Entity.GetComponent(50);
        this.MoveComp || Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 4, "[BaseGravityComponent] BaseMoveComponent not found");
        this.InitGravityDirect(), !0
    }
    OnEnd()
    {
        return this.jhv.clear(), !(this.Whv = void 0)
    }
    InitGravityDirect()
    {
        var t = this.Entity.GetComponent(0);
        t && (t = t.GetInitGravityDirection()) && this.SetDefaultGravityDirect(Vector_1.Vector.Create(t))
    }
    SetDefaultGravityDirect(t)
    {
        this.$hv.Set(t.X, t.Y, t.Z), void 0 === this.Whv && this.ApplyGravityToMoveComp(this.$hv, !0, -1, !0)
    }
    SetGravityByPriority(t, e; i = !0; r = -1; o = !1)
    {
        let s = this.jhv.get(t);
        s || (s = {
            Active: !1,
            Direction: Vector_1.Vector.Create()
        }; this.jhv.set(t, s)), s.Direction.Set(e.X, e.Y, e.Z);
        s.Active = !0;
        this.Khv(i, r, o)
    }
    StopGravityByPriority(t; e = !0; i = -1; r = !1)
    {
        t = this.jhv.get(t);
        t && t.Active && (t.Active = !1; this.Khv(e, i, r))
    }
    GetDefaultGravityDirect()
    {
        return this.$hv
    }
    GetActiveGravityDirect()
    {
        if (void 0 !== this.Whv)
        {
            var t = this.jhv.get(this.Whv);
            if (t?.Active) return t.Direction
        }
        return this.$hv
    }
    GetActivePriority()
    {
        return this.Whv
    }
    IsPriorityActive(t)
    {
        return this.jhv.get(t)?.Active ?? !1
    }
    Khv(t, e, i)
    {
        let r = void 0;
        for (var [o, s] of this.jhv) s.Active && (void 0 === r || o > r) && (r = o);
        var n;
        void 0 !== (this.Whv = r) ? (n = this.jhv.get(r); this.ApplyGravityToMoveComp(n.Direction, t, e, i)) : this.ApplyGravityToMoveComp(this.$hv, t, e, i)
    }
    ApplyGravityToMoveComp(t; e = !0; i = -1; r = !1)
    {
        this.MoveComp && (r || this.eyv() ? this.MoveComp.SetGravityDirectWithoutRotateByNumber(t.X, t.Y, t.Z) : this.MoveComp.SetGravityDirectByNumber(t.X, t.Y, t.Z, e, i))
    }
    eyv()
    {
        var t = this.Entity.GetComponent(222);
        if (t)
            for (const e of FORBID_ROTATE_TAG_IDS)
                if (t.HasTag(e)) return !0;
        return !1
    }
};
BaseGravityComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(51)], BaseGravityComponent);
exports.BaseGravityComponent = BaseGravityComponent;
//# sourceMappingURL=BaseGravityComponent.js.map
