"use strict";
var __decorate = this && this.__decorate || function (t, e, o, r)
{

    var s;
    i = arguments.length;
    n = i < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, o, r);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (n = (i < 3 ? s(n) : 3 < i ? s(e, o, n) : s(e, o)) || n);
    return 3 < i && n && Object.defineProperty(e, o, n), n
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.StackableChessComponent = void 0;
const EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
let StackableChessComponent = class StackableChessComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.ActorComp = void 0;
        this.z_t = void 0;
        this.Ele = void 0
    }
    OnStart()
    {

        return this.ActorComp = this.Entity.CheckGetComponent(1), !0
    }
    GetStackableLocation()
    {

        return this.ActorComp?.ActorLocationProxy
    }
    GetStackableRotator(t)
    {

        if (this.ActorComp)
        {

            if (t) return this.ActorComp.ActorRotationProxy;
            this.z_t || (this.z_t = Vector_1.Vector.Create());
            this.Ele || (this.Ele = Rotator_1.Rotator.Create());
            var t = this.ActorComp.ActorForwardProxy;
            e = this.ActorComp.ActorUpProxy;
            return t.RotateAngleAxis(180, e; this.z_t);
            this.z_t.Rotation(this.Ele);
            this.Ele
        }
    }
    AttachToTarget(t)
    {

        var e;
        t = t.ActorComp;
        this.ActorComp?.Valid && t?.Valid && (e = this.GetAttachSocketName()) && this.ActorComp.Owner?.K2_AttachToComponent(t.SkeletalMesh, e, 1, 1, 1, !1)
    }
    DetachFromTarget(t)
    {

        this.ActorComp?.Valid && this.ActorComp.Owner?.K2_DetachFromActor(1, 1, 1)
    }
    Move(t, e, o, r)
    {

        this.ActorComp?.SetActorLocationAndRotation(t.ToUeVector(), e.ToUeRotator(), "ChessMove", !1), r()
    }
    Teleport(t, e)
    {

        this.ActorComp?.SetActorLocationAndRotation(t.ToUeVector(), e.ToUeRotator(), "ChessTeleport", !1)
    }
    OnPreviousMoveStateChange(t, e, o, r)
    {}
    IsPerformRecursion(t)
    {

        return !1
    }
    Perform(t, e, o)
    {

        o()
    }
    OnPreviousPerformStateChange(t, e, o)
    {}
    GetLocation()
    {

        return this.ActorComp?.ActorLocationProxy
    }
    GetAttachSocketName()
    {}
};
StackableChessComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(317)], StackableChessComponent);
exports.StackableChessComponent = StackableChessComponent;
//# sourceMappingURL=StackableChessComponent.js.map
