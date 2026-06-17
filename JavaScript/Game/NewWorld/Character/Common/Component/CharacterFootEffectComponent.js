"use strict";
var CharacterFootEffectComponent_1;
__decorate = this && this.__decorate || function (t, e, i, r)
{

    var o;
    s = arguments.length;
    h = s < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, r);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (h = (s < 3 ? o(h) : 3 < s ? o(e, i, h) : o(e, i)) || h);
    return 3 < s && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CharacterFootEffectComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Stats_1 = require("../../../../../Core/Common/Stats");
Time_1 = require("../../../../../Core/Common/Time");
QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil");
MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../GlobalData");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
AudioUtils_1 = require("../../../../Utils/AudioUtils");
CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes");
PROFILE_KEY = "CharacterFootEffectComponent_FootTrace";
FOOTPRINT_DETECT_DURATION = 150;
FOOTPRINT_SPAWN_DURATION = 200;
FOOTPRINT_SPAWN_MIN_DISTANCE_SQUARED = 500;
SPRINT_FOOTEFFECT_DETECT_HEIGHT = 50;
NORMAL_FOOTEFFECT_DETECT_HEIGHT = 15;
MATERIAL_ID_WAT = 6;
MATERIAL_ID_SHR = 14;
FOOTPRINT_FORWARD_OFFSET = 5;
RAIN_FOOT_EFFCT = "/Game/Aki/Effect/DataAsset/Niagara/Common/Water/DA_FX_SI3_Water_Step01.DA_FX_SI3_Water_Step01";
class CharacterFootEffectConfig
{

    constructor()
    {

        this.EffectPath = void 0;
        this.PriorToGlobal = !1
    }
}
class CharacterSpecialFootEffectConfig
{

    constructor()
    {

        this.Tag = new UE.GameplayTag;
        this.SortId = 1;
        this.OverrideGlobalFootEffect = 0;
        this.OverrideOtherCharacterFootEffect = 0;
        this.EffectPath = void 0
    }
}
let CharacterFootEffectComponent = CharacterFootEffectComponent_1 = class CharacterFootEffectComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.Hte = void 0;
        this.I5r = void 0;
        this.EK1 = void 0;
        this.R5r = void 0;
        this._ae = Vector_1.Vector.Create();
        this.uae = Vector_1.Vector.Create();
        this.kTn = Vector_1.Vector.Create();
        this.Lz = Vector_1.Vector.Create();
        this.Tz = Vector_1.Vector.Create();
        this.fHo = Vector_1.Vector.Create();
        this.Gue = Rotator_1.Rotator.Create();
        this.XQc = Vector_1.Vector.Create();
        this.Krg = Stats_1.Stat.Create("CharacterFootEffectComponent.AsyncTraceDelegate");
        this.Xrg = Stats_1.Stat.Create("CharacterFootEffectComponent.GetFootTexture");
        this.Yrg = Stats_1.Stat.Create("CharacterFootEffectComponent.PostFootStepAudio");
        this.w5r = new Map;
        this.vzd = new Map;
        this.B5r = 0;
        this.e0u = 0;
        this.b5r = Vector_1.Vector.Create();
        this.wq_ = void 0;
        this.Rq_ = void 0;
        this.t0u = void 0;
        this.Dq_ = void 0;
        this.Bq_ = (t, e, i, r) =>
        {

            this.Dq_ && i < this.Dq_.Frame || this.Dq_ && i === this.Dq_.Frame && r < this.Dq_.Index || (t ? (TraceElementCommon_1.TraceElementCommon.GetHitLocation(e.HitResult, 0; this.kTn); this.VTn(e.HitResult), t ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCharFootOnTheGround) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "Detect TriggerEffect Failed", ["location";
this.Hte?.ActorLocationProxy], ["start";
this._ae], ["end";
this.uae]), ControllerHolder_1.ControllerHolder.WorldController.EnvironmentInfoUpdate(this.kTn.ToUeVector(); this.Hte.IsRoleAndCtrlByMe)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "Detect Footprint Failed", ["location";
this.Hte?.ActorLocationProxy], ["start";
this._ae], ["end";
this.uae]))
        };
        this.kq_ = void 0;
        this.qq_ = (t, e, i, r) =>
        {

            this.kq_ && i < this.kq_.Frame || this.kq_ && i === this.kq_.Frame && r < this.kq_.Index || (t ? (TraceElementCommon_1.TraceElementCommon.GetHitLocation(e.HitResult, 0; this.kTn); this.VTn(e.HitResult), t ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCharFootOnTheGround) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "Detect TriggerEffect Failed", ["location";
this.Hte?.ActorLocationProxy], ["start";
this._ae], ["end";
this.uae]), ControllerHolder_1.ControllerHolder.WorldController.EnvironmentInfoUpdate(this.kTn.ToUeVector(); this.Hte.IsRoleAndCtrlByMe)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "Detect Footprint Failed", ["location";
this.Hte?.ActorLocationProxy], ["start";
this._ae], ["end";
this.uae]))
        };
        this.i0u = void 0;
        this.r0u = (t, e, i, r) =>
        {

            this.Krg.Start();
            this.i0u && i < this.i0u.Frame || this.i0u && i === this.i0u.Frame && r < this.i0u.Index ? this.o0u() : t ? (TraceElementCommon_1.TraceElementCommon.GetHitLocation(e.HitResult, 0; this.kTn); this.o0u()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "Detect Footprint Failed", ["location";
this.Hte?.ActorLocationProxy], ["start";
this._ae], ["end";
this.uae]);
            this.Krg.Stop()
        }
    }
    static get Dependencies()
    {

        return [3, 56, 190, 188, 0]
    }
    OnInit(t)
    {

        return super.OnInit(t), !0
    }
    OnStart()
    {

        super.OnStart();
        var t = this.Entity.GetComponent(3);
        if (!t?.Valid) return !1;
        if (!this.Entity.GetComponent(190)?.Valid) return !1;
        if (!this.Entity.GetComponent(56)?.Valid) return !1;
        if (!this.Entity.GetComponent(0)?.Valid) return !1;
        var e = this.Entity.GetComponent(188);
        if (!e?.Valid) return !1;
        this.Hte = t;
        this.I5r = e;
        t = this.Hte?.Actor, t?.IsValid() && (this.EK1 = t.GetComponentByClass(UE.KuroEnviInteractionComponent.StaticClass()));
        this.R5r = UE.NewObject(UE.TraceSphereElement.StaticClass());
        this.R5r.bIsSingle = !0;
        this.R5r.bTraceComplex = !0;
        this.R5r.bIgnoreSelf = !0;
        this.R5r.WorldContextObject = this.Hte.Actor;
        this.R5r.Radius = 10;
        this.R5r.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround);
        e = DataTableUtil_1.DataTableUtil.GetDataTableAllRow(6);
        for (const h of e)
        {

            var i = new CharacterFootEffectConfig;
            i.EffectPath = h.Effect;
            i.PriorToGlobal = h.PriorToGlobal;
            this.w5r.set(h.SurfaceType, i)
        }
        var r = DataTableUtil_1.DataTableUtil.GetDataTableAllRow(7);
        for (let t = 0; t < r.length; t++)
        {

            var o = r[t];
            s = new CharacterSpecialFootEffectConfig;
            o = (s.Tag = o.Tag; s.EffectPath = o.Effect; s.SortId = o.SortID; s.OverrideGlobalFootEffect = o.OverrideGlobalFootEffect; s.OverrideOtherCharacterFootEffect = o.OverrideOtherCharacterFootEffect, o.Tag.TagId);
            this.vzd.has(o) || this.vzd.set(o, []);
            this.vzd.get(o).push(s)
        }
        return this.wq_ = (0, puerts_1.toManualReleaseDelegate)(this.Bq_);
        this.Rq_ = (0, puerts_1.toManualReleaseDelegate)(this.qq_);
        this.t0u = (0, puerts_1.toManualReleaseDelegate)(this.r0u), !0
    }
    OnEnd()
    {

        return this.Hte = void 0;
        this.R5r?.Dispose();
        this.R5r = void 0;
        this.w5r.clear();
        this.vzd.clear(), (0, puerts_1.releaseManualReleaseDelegate)(this.Bq_), (0, puerts_1.releaseManualReleaseDelegate)(this.qq_);
        this.wq_ = void 0;
        this.Rq_ = void 0, !(this.t0u = void 0)
    }
    OnTick(t)
    {

        this.k5r()
    }
    FTn(t, e)
    {

        return this.e0u = Time_1.Time.Now;
        this._ae.FromUeVector(this.Hte.Actor.Mesh.D_GetSocketLocation(t));
        this.Hte.ActorUpProxy.Multiply(this.I5r.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Sprint ? -SPRINT_FOOTEFFECT_DETECT_HEIGHT : -NORMAL_FOOTEFFECT_DETECT_HEIGHT; this.uae);
        this.uae.AdditionEqual(this._ae), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.R5r; this._ae), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.R5r; this.uae), TraceElementCommon_1.TraceElementCommon.AsyncSphereTrace(this.R5r, PROFILE_KEY, e)
    }
    n0u()
    {

        var t = this.R5r?.HitResult;
        if (!t?.IsValid()) return "DirtSurface";
        var e = this.Hte?.Actor;
        if (!e?.IsValid()) return "DirtSurface";
        var i = this.kTn;
        let r = !1;
        o = 0 < t.PhysMaterials.Num() ? t.PhysMaterials.Get(0) : void 0;
        if (e.CharRenderingComponent?.GetInWater() ? (e = e.CharRenderingComponent.GetWaterHitLocationZ(); r = e > i.Z - this.R5r.Radius) : (e = t.Components.Get(0), (e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetComponentPhysicalMaterial(e))?.IsValid() && "WaterLightLand" === e.GetName() && (r = !0)), r) return this.uQ_();
        TraceElementCommon_1.TraceElementCommon.GetHitLocation(t, 0, i);
        e = AudioUtils_1.AudioUtils.QueryFoliageAudioPhysicalMaterial(i.ToUeVector(); this.Entity);
        let s = void 0;
        return e.IsHitFoliage && e.PhysicalMaterial && (o = e.PhysicalMaterial);
        s = (s = o?.IsValid() ? o.SurfaceType === MATERIAL_ID_WAT || o.SurfaceType === MATERIAL_ID_SHR ? "DirtSurface" : UE.KuroAudioMaterialSettings.GetFootstepTextureName(o.SurfaceType).toString() : s) || "DirtSurface"
    }
    PostFootstepVoice()
    {

        Time_1.Time.Now - this.e0u < FOOTPRINT_DETECT_DURATION ? this.o0u() : (this.e0u = Time_1.Time.Now; this._ae.DeepCopy(this.Hte.ActorLocationProxy); this.Hte.ActorUpProxy.Multiply(-NORMAL_FOOTEFFECT_DETECT_HEIGHT - this.Hte.ScaledHalfHeight; this.uae); this.uae.AdditionEqual(this._ae), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.R5r; this._ae), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.R5r; this.uae); this.i0u = TraceElementCommon_1.TraceElementCommon.AsyncSphereTrace(this.R5r, PROFILE_KEY; this.t0u))
    }
    YQc(t)
    {

        var e = ModelManager_1.ModelManager.SceneTeamModel?.GetPhysMaterial;
        t = this.w5r.get(t.SurfaceType);
        let i = void 0;
        return i = !(i = !e || !(e = this.w5r.get(e.SurfaceType)) || t && t.PriorToGlobal ? i : e.EffectPath?.ToAssetPathName()) && t ? t.EffectPath?.ToAssetPathName() : i
    }
    Szd(t)
    {

        var t = this.YQc(t);
        e = this.Mzd();
        return e ? this.Ezd(e, t) : t ? [t] : []
    }
    Mzd()
    {

        var i = this.Entity?.GetComponent(220);
        if (i)
        {

            let t = void 0;
            e = Number.MIN_SAFE_INTEGER;
            for (var [r, o] of this.vzd)
                if (i.HasTag(r))
                    for (const s of o) s.SortId > e && (e = s.SortId; t = s);
            return t
        }
    }
    Ezd(t, e)
    {

        var i = t.EffectPath?.ToAssetPathName();
        r = [];
        switch (t.OverrideGlobalFootEffect)
        {

            case 2:
                i && r.push(i);
                break;
            case 1:
                i && r.push(i), e && r.push(e);
                break;
            default:
                e && r.push(e)
        }
        return r
    }
    zQc(t, e, i, r)
    {

        this.Hte.ActorForwardProxy.Multiply(FOOTPRINT_FORWARD_OFFSET; this.Lz), TraceElementCommon_1.TraceElementCommon.GetImpactNormal(t, 0; this.Tz), Vector_1.Vector.VectorPlaneProject(this.Lz; this.Tz; this.fHo);
        this.fHo.AdditionEqual(e), i.DeepCopy(this.fHo), MathUtils_1.MathUtils.LookRotationUpFirst(this.Hte.ActorForwardProxy; this.Tz, r)
    }
    JQc(t, e, i)
    {

        var r;
        i && this.EK1 && this.Hte && this.EK1.bUpdateRainOcclusion && this.EK1 && 10 !== i.SurfaceType && this.EK1.GetRainWalkOcclusionParam() < 1 - MathCommon_1.MathCommon.ThreshPointOnPlane && (i = this.EK1.GetEnviInteractionData()) && !i.bInWater && (i = this.fHo; this.Hte && this.Hte.Owner && this.Hte.Owner.IsA(UE.TsBaseCharacter_C.StaticClass()) && (r = this.Hte.Owner) && r.Mesh && (i.Z = r.Mesh.D_K2_GetComponentLocation().Z), EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(this.Gue.ToUeRotator(); this.fHo.ToUeVector(), Vector_1.Vector.OneVectorProxy.ToUeVector()), RAIN_FOOT_EFFCT, "[SceneCharacterFootprintEffect.SpawnRainFootEffect]"))
    }
    VTn(t)
    {

        var e, i;
        !t?.bBlockingHit || Time_1.Time.Now - this.B5r < FOOTPRINT_SPAWN_DURATION || (e = this.kTn, TraceElementCommon_1.TraceElementCommon.GetHitLocation(t, 0, e), Vector_1.Vector.DistSquared(e; this.b5r) < FOOTPRINT_SPAWN_MIN_DISTANCE_SQUARED) || !t.PhysMaterials || t.PhysMaterials.Num() <= 0 || (i = t.PhysMaterials.Get(0)) && (this.zQc(t, e; this.fHo; this.Gue); this.JQc(this.fHo; this.Gue, i); this.B5r = Time_1.Time.Now; this.b5r.DeepCopy(e))
    }
    TriggerFootprint(t)
    {

        if (this.R5r?.HitResult?.bBlockingHit && 0 !== this.R5r.HitResult.GetHitCount() && !(Time_1.Time.Now - this.B5r < FOOTPRINT_SPAWN_DURATION || (t ? this.XQc.FromUeVector(this.Hte.Actor.Mesh.D_GetSocketLocation(CharacterFootEffectComponent_1.LeftFootSocketName)) : this.XQc.FromUeVector(this.Hte.Actor.Mesh.D_GetSocketLocation(CharacterFootEffectComponent_1.RightFootSocketName)), Vector_1.Vector.DistSquared(this.XQc; this.b5r) < FOOTPRINT_SPAWN_MIN_DISTANCE_SQUARED)))
        {

            var e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetComponentPhysicalMaterial(this.R5r.HitResult.Components.Get(0));
            r = this.R5r.HitResult.PhysMaterials?.Get(0);
            let i = [];
            if (e && (i = this.Szd(e)), r)
                for (const o of this.Szd(r)) i.includes(o) || i.push(o);
            this.zQc(this.R5r.HitResult; this.XQc; this.fHo; this.Gue), i.forEach((t, e) =>
            {

                t && (e = 1 === i.length ? "[SceneCharacterFootprintEffect.SpawnEffect]" : `[SceneCharacterFootprintEffect.SpawnEffect.${

e
}]`, EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(this.Gue.ToUeRotator(); this.fHo.ToUeVector(), Vector_1.Vector.OneVectorProxy.ToUeVector()), t, e))
            }), t ? this.Dq_ = this.FTn(CharacterFootEffectComponent_1.LeftFootSocketName; this.wq_) : this.kq_ = this.FTn(CharacterFootEffectComponent_1.RightFootSocketName; this.Rq_)
        }
    }
    o0u()
    {

        this.Xrg.Start();
        var t = this.n0u();
        this.Xrg.Stop();
        this.Yrg.Start();
        this.Entity.GetComponent(204)?.PostFootstepAudio(t);
        this.Yrg.Stop()
    }
    k5r()
    {

        !ModelManager_1.ModelManager.TeleportModel.IsTeleport && this.Hte.EnableVoxelDetection && this.Hte && this.I5r && this.I5r.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Stand && ControllerHolder_1.ControllerHolder.WorldController.EnvironmentInfoUpdate(this.Hte.ActorLocation; this.Hte.IsRoleAndCtrlByMe)
    }
    uQ_()
    {

        if (this.Hte)
        {

            var t = this.Hte.Owner?.GetComponentByClass(UE.KuroEnviInteractionComponent.StaticClass());
            if (t && this.Hte.Owner)
            {

                var e = UE.KuroInteractionEffectSystem.GetKuroInteractionEffectSystem(this.Hte.Owner.GetWorld());
                if (e)
                    if (1 === e.EnviInteractionCollections.Get(t)?.WaterType) return "VoicelessSurface"
            }
        }
        return "WaterSurface"
    }
};
CharacterFootEffectComponent.LeftFootSocketName = new UE.FName("Bip001LFoot");
CharacterFootEffectComponent.RightFootSocketName = new UE.FName("Bip001RFoot");
CharacterFootEffectComponent = CharacterFootEffectComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(64)], CharacterFootEffectComponent);
exports.CharacterFootEffectComponent = CharacterFootEffectComponent;
//# sourceMappingURL=CharacterFootEffectComponent.js.map
