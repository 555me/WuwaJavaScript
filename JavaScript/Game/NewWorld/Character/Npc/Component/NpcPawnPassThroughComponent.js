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
        this.gpS = void 0;
        this.fpS = 0;
        this.CpS = new Set;
        this.ppS = [];
        this.Rne = void 0;
        this.vpS = Vector_1.Vector.Create();
        this.ypS = Vector_1.Vector.Create();
        this.SpS = Vector_1.Vector.Create();
        this.MpS = Vector_1.Vector.Create();
        this.EpS = Vector_1.Vector.Create();
        this.vSy = (t, i, e, s, h, r) =>
        {
            i = this.IpS(i);
            i && i !== this.Hte && (this.CpS.add(i), void 0 !== this.Rne) && (this.Enable(this.Rne, "PawnPassThrough存在重叠"); this.Rne = void 0)
        };
        this.SSy = (t, i, e, s) =>
        {
            i = this.IpS(i);
            i && this.CpS.delete(i) && 0 === this.CpS.size && (this.TpS(); this.RpS())
        }
    }
    OnStart()
    {
        this.Hte = this.Entity.GetComponent(2);
        var t = this.Hte?.Actor?.CapsuleComponent;
        return this.Hte && t ? (this.gpS = t; this.LpS(); this.wpS(); t.SetGenerateOverlapEvents(!0), t.OnComponentBeginOverlap.Add(this.vSy), t.OnComponentEndOverlap.Add(this.SSy); this.Rne = this.Disable("PawnPassThrough初始禁用"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "NpcPawnPassThroughComponent.OnStart", ["Actor";
this.Hte?.Actor?.GetName() ?? "Unknown"], ["ReferenceRadius";
this.fpS])) : this.Rne = this.Disable("PawnPassThrough缺少依赖"), !0
    }
    OnEnd()
    {
        return this.gpS?.IsValid() && (this.gpS.OnComponentBeginOverlap.Remove(this.vSy); this.gpS.OnComponentEndOverlap.Remove(this.SSy); this.bpS());
        this.TpS();
        this.CpS.clear();
        this.ppS.length = 0;
        this.gpS = void 0;
        this.Hte = void 0, !(this.Rne = void 0)
    }
    OnTick()
    {
        if (0 === this.CpS.size) Log_1.Log.CheckError() && Log_1.Log.Error("Character", 6, "NpcPawnPassThroughComponent.OnTick时OverlapActorComps为空，可能逻辑有误");
        else
        {
            let t = 1;
            this.PpS();
            for (const e of this.CpS)
            {
                var i;
                e.Active ? (i = this.ApS(e)) < t && (t = i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 6, "NpcPawnPassThroughComponent.OnTick Actor非激活状态", ["Actor", e.Actor?.GetName() ?? "Unknown"])
            }
            this.DpS(t)
        }
    }
    LpS()
    {
        var t = this.Hte.ScaledRadius;
        i = this.Hte.CreatureData.GetModelComponent()?.CollisionChannelConfig?.OverrideCollisionChannel?.BlurResponseRadius;
        i = i && 0 < i ? Math.min(t, i) : t;
        this.fpS = 0 < i ? i : t
    }
    wpS()
    {
        for (const t of PASS_THROUGH_CHANNELS) 2 === this.gpS.GetCollisionResponseToChannel(t) && (this.gpS.SetCollisionResponseToChannel(t, 1); this.ppS.push(t))
    }
    bpS()
    {
        for (const t of this.ppS) this.gpS.SetCollisionResponseToChannel(t, 2)
    }
    IpS(t)
    {
        t = ActorUtils_1.ActorUtils.GetEntityByActor(t, !1);
        if (t?.Valid)
        {
            t = t.Entity.GetComponent(3);
            if (t?.Valid) return t
        }
    }
    RpS()
    {
        void 0 === this.Rne && (this.Rne = this.Disable("PawnPassThrough无重叠"))
    }
    ApS(t)
    {
        t = this.UpS(t) - t.ScaledRadius;
        return MathUtils_1.MathUtils.RangeClamp(Math.max(0, t) / this.fpS, 0, 1, MIN_DITHER_ALPHA, 1)
    }
    PpS()
    {
        var t = this.Hte.ActorLocationProxy;
        i = this.Hte.ActorUpProxy;
        e = Math.max(0; this.Hte.ScaledHalfHeight - this.Hte.ScaledRadius);
        i.Multiply(e; this.SpS), t.Addition(this.SpS; this.vpS), t.Subtraction(this.SpS; this.ypS)
    }
    UpS(t)
    {
        var i = t.ActorLocationProxy;
        e = t.ActorUpProxy;
        t = Math.max(0, t.ScaledHalfHeight - t.ScaledRadius);
        return e.Multiply(t; this.SpS), i.Addition(this.SpS; this.MpS), i.Subtraction(this.SpS; this.EpS), MathUtils_1.MathUtils.SegmentToSegmentDistance(this.vpS; this.ypS; this.MpS; this.EpS)
    }
    DpS(t)
    {
        this.Hte?.Actor?.SetDitherEffect(t, 4)
    }
    TpS()
    {
        this.Hte?.Valid && this.Hte.Actor?.IsValid() && this.Hte.Actor.SetDitherEffect(1, 4)
    }
};
NpcPawnPassThroughComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(102)], NpcPawnPassThroughComponent);
exports.NpcPawnPassThroughComponent = NpcPawnPassThroughComponent;
//# sourceMappingURL=NpcPawnPassThroughComponent.js.map
