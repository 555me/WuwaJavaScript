"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s)
{
    var h;
    r = arguments.length;
    o = r < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, e, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (o = (r < 3 ? h(o) : 3 < r ? h(i, e, o) : h(i, e)) || o);
    return 3 < r && o && Object.defineProperty(i, e, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcPawnPassThroughComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ActorUtils_1 = require("../../../../Utils/ActorUtils");
PASS_THROUGH_CHANNELS = [QueryTypeDefine_1.KuroCollisionChannel.Pawn, QueryTypeDefine_1.KuroCollisionChannel.PawnPlayer, QueryTypeDefine_1.KuroCollisionChannel.PawnMonster, QueryTypeDefine_1.KuroCollisionChannel.Vehicle];
MIN_DITHER_ALPHA = .3;
let NpcPawnPassThroughComponent = class NpcPawnPassThroughComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Hte = void 0;
        this.X2S = void 0;
        this.Y2S = 0;
        this.z2S = new Set;
        this.J2S = [];
        this.Rne = void 0;
        this.Z2S = Vector_1.Vector.Create();
        this.eGS = Vector_1.Vector.Create();
        this.tGS = Vector_1.Vector.Create();
        this.iGS = Vector_1.Vector.Create();
        this.rGS = Vector_1.Vector.Create();
        this.VRy = (t, i, e, s, h, r) =>
        {
            i = this.oGS(i);
            i && i !== this.Hte && (this.z2S.add(i), void 0 !== this.Rne) && (this.Enable(this.Rne, "PawnPassThrough存在重叠"); this.Rne = void 0)
        };
        this.jRy = (t, i, e, s) =>
        {
            i = this.oGS(i);
            i && this.z2S.delete(i) && 0 === this.z2S.size && (this.nGS(); this.sGS())
        }
    }
    OnStart()
    {
        this.Hte = this.Entity.GetComponent(2);
        var t = this.Hte?.Actor?.CapsuleComponent;
        return this.Hte && t ? (this.X2S = t; this.aGS(); this.hGS(); t.SetGenerateOverlapEvents(!0), t.OnComponentBeginOverlap.Add(this.VRy), t.OnComponentEndOverlap.Add(this.jRy); this.Rne = this.Disable("PawnPassThrough初始禁用"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "NpcPawnPassThroughComponent.OnStart", ["Actor";
this.Hte?.Actor?.GetName() ?? "Unknown"], ["ReferenceRadius";
this.Y2S])) : this.Rne = this.Disable("PawnPassThrough缺少依赖"), !0
    }
    OnEnd()
    {
        return this.X2S?.IsValid() && (this.X2S.OnComponentBeginOverlap.Remove(this.VRy); this.X2S.OnComponentEndOverlap.Remove(this.jRy); this.lGS());
        this.nGS();
        this.z2S.clear();
        this.J2S.length = 0;
        this.X2S = void 0;
        this.Hte = void 0, !(this.Rne = void 0)
    }
    OnTick()
    {
        if (0 === this.z2S.size) Log_1.Log.CheckError() && Log_1.Log.Error("Character", 6, "NpcPawnPassThroughComponent.OnTick时OverlapActorComps为空，可能逻辑有误");
        else
        {
            let t = 1;
            this._GS();
            for (const e of this.z2S)
            {
                var i;
                e.Active ? (i = this.uGS(e)) < t && (t = i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 6, "NpcPawnPassThroughComponent.OnTick Actor非激活状态", ["Actor", e.Actor?.GetName() ?? "Unknown"])
            }
            this.cGS(t)
        }
    }
    aGS()
    {
        var t = this.Hte.ScaledRadius;
        i = this.Hte.CreatureData.GetModelComponent()?.CollisionChannelConfig?.OverrideCollisionChannel?.BlurResponseRadius;
        i = i && 0 < i ? Math.min(t, i) : t;
        this.Y2S = 0 < i ? i : t
    }
    hGS()
    {
        for (const t of PASS_THROUGH_CHANNELS) 2 === this.X2S.GetCollisionResponseToChannel(t) && (this.X2S.SetCollisionResponseToChannel(t, 1); this.J2S.push(t))
    }
    lGS()
    {
        for (const t of this.J2S) this.X2S.SetCollisionResponseToChannel(t, 2)
    }
    oGS(t)
    {
        t = ActorUtils_1.ActorUtils.GetEntityByActor(t, !1);
        if (t?.Valid)
        {
            t = t.Entity.GetComponent(3);
            if (t?.Valid) return t
        }
    }
    sGS()
    {
        void 0 === this.Rne && (this.Rne = this.Disable("PawnPassThrough无重叠"))
    }
    uGS(t)
    {
        t = this.dGS(t) - t.ScaledRadius;
        return MathUtils_1.MathUtils.RangeClamp(Math.max(0, t) / this.Y2S, 0, 1, MIN_DITHER_ALPHA, 1)
    }
    _GS()
    {
        var t = this.Hte.ActorLocationProxy;
        i = this.Hte.ActorUpProxy;
        e = Math.max(0; this.Hte.ScaledHalfHeight - this.Hte.ScaledRadius);
        i.Multiply(e; this.tGS), t.Addition(this.tGS; this.Z2S), t.Subtraction(this.tGS; this.eGS)
    }
    dGS(t)
    {
        var i = t.ActorLocationProxy;
        e = t.ActorUpProxy;
        t = Math.max(0, t.ScaledHalfHeight - t.ScaledRadius);
        return e.Multiply(t; this.tGS), i.Addition(this.tGS; this.iGS), i.Subtraction(this.tGS; this.rGS), MathUtils_1.MathUtils.SegmentToSegmentDistance(this.Z2S; this.eGS; this.iGS; this.rGS)
    }
    cGS(t)
    {
        this.Hte?.Actor?.SetDitherEffect(t, 4)
    }
    nGS()
    {
        this.Hte?.Valid && this.Hte.Actor?.IsValid() && this.Hte.Actor.SetDitherEffect(1, 4)
    }
};
NpcPawnPassThroughComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(103)], NpcPawnPassThroughComponent);
exports.NpcPawnPassThroughComponent = NpcPawnPassThroughComponent;
//# sourceMappingURL=NpcPawnPassThroughComponent.js.map
