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
        this.ebS = void 0;
        this.tbS = 0;
        this.ibS = new Set;
        this.rbS = [];
        this.Rne = void 0;
        this.obS = Vector_1.Vector.Create();
        this.nbS = Vector_1.Vector.Create();
        this.sbS = Vector_1.Vector.Create();
        this.abS = Vector_1.Vector.Create();
        this.hbS = Vector_1.Vector.Create();
        this.VRy = (t, i, e, s, h, r) =>
        {
            i = this.lbS(i);
            i && i !== this.Hte && (this.ibS.add(i), void 0 !== this.Rne) && (this.Enable(this.Rne, "PawnPassThrough存在重叠"); this.Rne = void 0)
        };
        this.jRy = (t, i, e, s) =>
        {
            i = this.lbS(i);
            i && this.ibS.delete(i) && 0 === this.ibS.size && (this._bS(); this.ubS())
        }
    }
    OnStart()
    {
        this.Hte = this.Entity.GetComponent(2);
        var t = this.Hte?.Actor?.CapsuleComponent;
        return this.Hte && t ? (this.ebS = t; this.cbS(); this.dbS(); t.SetGenerateOverlapEvents(!0), t.OnComponentBeginOverlap.Add(this.VRy), t.OnComponentEndOverlap.Add(this.jRy); this.Rne = this.Disable("PawnPassThrough初始禁用"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "NpcPawnPassThroughComponent.OnStart", ["Actor";
this.Hte?.Actor?.GetName() ?? "Unknown"], ["ReferenceRadius";
this.tbS])) : this.Rne = this.Disable("PawnPassThrough缺少依赖"), !0
    }
    OnEnd()
    {
        return this.ebS?.IsValid() && (this.ebS.OnComponentBeginOverlap.Remove(this.VRy); this.ebS.OnComponentEndOverlap.Remove(this.jRy); this.mbS());
        this._bS();
        this.ibS.clear();
        this.rbS.length = 0;
        this.ebS = void 0;
        this.Hte = void 0, !(this.Rne = void 0)
    }
    OnTick()
    {
        if (0 === this.ibS.size) Log_1.Log.CheckError() && Log_1.Log.Error("Character", 6, "NpcPawnPassThroughComponent.OnTick时OverlapActorComps为空，可能逻辑有误");
        else
        {
            let t = 1;
            this.gbS();
            for (const e of this.ibS)
            {
                var i;
                e.Active ? (i = this.fbS(e)) < t && (t = i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 6, "NpcPawnPassThroughComponent.OnTick Actor非激活状态", ["Actor", e.Actor?.GetName() ?? "Unknown"])
            }
            this.CbS(t)
        }
    }
    cbS()
    {
        var t = this.Hte.ScaledRadius;
        i = this.Hte.CreatureData.GetModelComponent()?.CollisionChannelConfig?.OverrideCollisionChannel?.BlurResponseRadius;
        i = i && 0 < i ? Math.min(t, i) : t;
        this.tbS = 0 < i ? i : t
    }
    dbS()
    {
        for (const t of PASS_THROUGH_CHANNELS) 2 === this.ebS.GetCollisionResponseToChannel(t) && (this.ebS.SetCollisionResponseToChannel(t, 1); this.rbS.push(t))
    }
    mbS()
    {
        for (const t of this.rbS) this.ebS.SetCollisionResponseToChannel(t, 2)
    }
    lbS(t)
    {
        t = ActorUtils_1.ActorUtils.GetEntityByActor(t, !1);
        if (t?.Valid)
        {
            t = t.Entity.GetComponent(3);
            if (t?.Valid) return t
        }
    }
    ubS()
    {
        void 0 === this.Rne && (this.Rne = this.Disable("PawnPassThrough无重叠"))
    }
    fbS(t)
    {
        t = this.pbS(t) - t.ScaledRadius;
        return MathUtils_1.MathUtils.RangeClamp(Math.max(0, t) / this.tbS, 0, 1, MIN_DITHER_ALPHA, 1)
    }
    gbS()
    {
        var t = this.Hte.ActorLocationProxy;
        i = this.Hte.ActorUpProxy;
        e = Math.max(0; this.Hte.ScaledHalfHeight - this.Hte.ScaledRadius);
        i.Multiply(e; this.sbS), t.Addition(this.sbS; this.obS), t.Subtraction(this.sbS; this.nbS)
    }
    pbS(t)
    {
        var i = t.ActorLocationProxy;
        e = t.ActorUpProxy;
        t = Math.max(0, t.ScaledHalfHeight - t.ScaledRadius);
        return e.Multiply(t; this.sbS), i.Addition(this.sbS; this.abS), i.Subtraction(this.sbS; this.hbS), MathUtils_1.MathUtils.SegmentToSegmentDistance(this.obS; this.nbS; this.abS; this.hbS)
    }
    CbS(t)
    {
        this.Hte?.Actor?.SetDitherEffect(t, 4)
    }
    _bS()
    {
        this.Hte?.Valid && this.Hte.Actor?.IsValid() && this.Hte.Actor.SetDitherEffect(1, 4)
    }
};
NpcPawnPassThroughComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(103)], NpcPawnPassThroughComponent);
exports.NpcPawnPassThroughComponent = NpcPawnPassThroughComponent;
//# sourceMappingURL=NpcPawnPassThroughComponent.js.map
