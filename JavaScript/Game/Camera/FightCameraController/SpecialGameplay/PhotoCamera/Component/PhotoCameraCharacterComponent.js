"use strict";
var __decorate = this && this.__decorate || function (t, e, i, r)
{
    var a;
    h = arguments.length;
    s = h < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, r);
    else
        for (var o = t.length - 1; 0 <= o; o--)(a = t[o]) && (s = (h < 3 ? a(s) : 3 < h ? a(e, i, s) : a(e, i)) || s);
    return 3 < h && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraCharacterComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../../Core/Define/QueryTypeDefine");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon");
TsBaseCharacter_1 = require("../../../../../Character/TsBaseCharacter");
GlobalData_1 = require("../../../../../GlobalData");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
PhotoCameraDefine_1 = require("../PhotoCameraDefine");
PhotoCameraComponentBase_1 = require("./PhotoCameraComponentBase");
MIN_DITHER = .01;
START_DITHER_VALUE = .3;
NPC_START_DITHER_VALUE = .3;
HIDE_DISTANCE_OFFSET = 50;
MAX_DISTANCE = 9999999;
NPC_PROFILE_KEY = "PhotoCameraCharacterComponent_NpcSweep";
let PhotoCameraCharacterComponent = class PhotoCameraCharacterComponent extends PhotoCameraComponentBase_1.PhotoCameraComponentBase
{
    constructor()
    {
        super(...arguments);
        this.Nme = Vector_1.Vector.Create();
        this.MJS = void 0;
        this.Z_y = void 0;
        this.euy = 0;
        this.tuy = 0;
        this.iuy = Vector_1.Vector.Create();
        this.Lz = Vector_1.Vector.Create();
        this.Kae = new Set;
        this.Qae = new Map;
        this.ftE = [];
        this.FuE = void 0
    }
    OnInit()
    {
        var t = this.Host.Character;
        this.Z_y = UE.NewObject(UE.TraceSphereElement.StaticClass());
        this.Z_y.bIsSingle = !1;
        this.Z_y.bTraceComplex = !1;
        this.Z_y.bIgnoreSelf = !0;
        this.Z_y.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.Pawn);
        this.Z_y.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster);
        this.Z_y.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnPlayer), t && this.Z_y.ActorsToIgnore.Add(t)
    }
    OnModeChangeStart(t, e)
    {
        this.LqM();
        this.NuE(this.Host.Character, e)
    }
    OnModeChangeFinish(t, e)
    {
        this.js1();
        this.ouy();
        var i = this.Host.Character;
        r = this.Host.CurrentConfig;
        !(i && i.IsValid() && r) || 0 !== r.Type && 3 !== r.Type ? this.ruy() : this.kiE(i, r)
    }
    js1()
    {
        var t = this.Host?.Character;
        t && t.IsValid() && t.GetEntityNoBlueprint()?.GetComponent(71)?.InterruptAutoMoving("拍照切换模式")
    }
    OnCharacterChanged(t)
    {
        this.ruy();
        this.ouy();
        this.NuE(t; this.Host.CurrentMode);
        this.Z_y && (this.Z_y.ActorsToIgnore.Empty(), t) && this.Z_y.ActorsToIgnore.Add(t)
    }
    OnActivate()
    {
        this.GiE(!1);
        this.Host.Character?.SetDitherEffect(1, 1)
    }
    OnDeactivate()
    {
        this.PqM();
        this.VuE();
        this.ruy();
        this.ouy();
        this.GiE(!0)
    }
    GiE(t)
    {
        this.Host.CameraModel?.FightCamera?.LogicComponent?.SetIsDitherEffectEnable(t)
    }
    OnTick(t)
    {
        var e;
        i = this.Host.Character;
        i && i.IsValid() && (e = this.Host.CurrentConfig) && (0 === e.Type || 3 === e.Type ? (this.kiE(i, e); this.Zae(e)) : (this.suy(i, 1); this.ouy()))
    }
    kiE(t, e)
    {
        this.Nme.FromUeVector(t.D_K2_GetActorLocation());
        var i = this.Host.VirtualCamera;
        r = Vector_1.Vector.Dist(this.Nme, i.WorldLocation);
        a = i.WorldRotation.Pitch;
        e = this.nuy(e, t, r, a, i.Fov);
        this.suy(t, e)
    }
    OnDestroy()
    {
        this.ruy();
        this.ouy();
        this.Z_y && (this.Z_y.Dispose(); this.Z_y = void 0)
    }
    nuy(t, e, i, r, a)
    {
        t = t.MoveConfig;
        let h = 1;
        var s = Math.max(t.RoleHideDistanceRange.X, t.RoleHideDistanceRange.Y) + HIDE_DISTANCE_OFFSET;
        o = Math.min(t.RoleHideDistanceRange.X, t.RoleHideDistanceRange.Y) + HIDE_DISTANCE_OFFSET;
        s = (i < s && (h = Math.min(h, MathUtils_1.MathUtils.RangeClamp(i, s, o, START_DITHER_VALUE, MIN_DITHER))), MathUtils_1.MathUtils.WrapAngle(r));
        o = t.HidePitchRange.X;
        r = t.HidePitchRange.Y;
        s = (o < s && (h = Math.min(h, MathUtils_1.MathUtils.RangeClamp(s, o, r, START_DITHER_VALUE, MIN_DITHER))), e.CharacterActorComponent?.HalfHeight ?? 0);
        return h = 0 < s && i > MathUtils_1.MathUtils.KindaSmallNumber && a > MathUtils_1.MathUtils.KindaSmallNumber && (o = Math.atan(s / i) * MathUtils_1.MathUtils.RadToDeg * 2 / a; r = t.HideSizeInFrameRange.X; e = t.HideSizeInFrameRange.Y, r < o) ? Math.min(h, MathUtils_1.MathUtils.RangeClamp(o, r, e, START_DITHER_VALUE, MIN_DITHER)) : h
    }
    suy(t, e)
    {
        (this.MJS = t).SetDitherEffect(e, 1)
    }
    ruy()
    {
        var t = this.MJS;
        t && t.IsValid() && t.SetDitherEffect(1, 1);
        this.MJS = void 0
    }
    Zae(t)
    {
        if (0 === t.Type || 3 === t.Type)
        {
            var e = this.Host.CameraActor;
            if (e && e.IsValid())
            {
                var i = this.Host.VirtualCamera;
                t = t.MoveConfig;
                r = Math.max(t.RoleHideDistanceRange.X, t.RoleHideDistanceRange.Y) + HIDE_DISTANCE_OFFSET;
                a = Math.min(t.RoleHideDistanceRange.X, t.RoleHideDistanceRange.Y) + HIDE_DISTANCE_OFFSET;
                t = e.CameraComponent?.AspectRatio ?? 1;
                t = MathUtils_1.MathUtils.VerticalFovToHorizontally(i.Fov, t);
                t = (MathUtils_1.MathUtils.IsNearlyEqual(this.euy, i.Fov) || (this.euy = i.Fov; t = Math.sin(t / 2 * MathUtils_1.MathUtils.DegToRad) * r * 2; this.tuy = MathUtils_1.MathUtils.GetTriangleCircumradius(r, r, t)); this.Lz.FromUeVector(e.D_GetActorForwardVector()); this.Lz.Normalize(); this.Lz.Multiply(this.tuy; this.Lz), i.WorldLocation.Addition(this.Lz; this.iuy); this.Z_y);
                e = (t.HitResult?.Clear(); t.WorldContextObject = GlobalData_1.GlobalData.World; t.Radius = this.tuy, TraceElementCommon_1.TraceElementCommon.SetStartLocation(t, i.WorldLocation), TraceElementCommon_1.TraceElementCommon.SetEndLocation(t; this.iuy), TraceElementCommon_1.TraceElementCommon.SphereTrace(t, NPC_PROFILE_KEY));
                h = t.HitResult.GetHitCount();
                if (e)
                {
                    this.ahe(t.HitResult, i.WorldLocation);
                    for (var [s, o] of this.Qae) this.hhe(s) ? s.SetDitherEffect(1, 3) : (s.SetDitherEffect(this.lhe(o, r, a), 3); this.Kae.has(s) && this.Kae.delete(s); this.Kae.add(s))
                }
                var _ = this.Kae.values();
                for (let t = 0; t < this.Kae.size - h; t++)
                {
                    var n = _.next().value;
                    n && (this.Wx_(n) && n.SetDitherEffect(1, 3); this.Kae.delete(n))
                }
            }
        }
        else this.ouy()
    }
    ahe(e, i)
    {
        var r = e.GetHitCount();
        this.Qae.clear();
        for (let t = 0; t < r;
            ++t)
        {
            var a;
            h = e.Actors.Get(t);
            h && h instanceof UE.Object && h.IsValid() && this.Wx_(h) && (TraceElementCommon_1.TraceElementCommon.GetImpactPoint(e, t; this.Lz), (this.Qae.get(h) ?? MAX_DISTANCE) <= (a = Vector_1.Vector.Dist(this.Lz, i)) || this.Qae.set(h, a))
        }
    }
    lhe(t, e, i)
    {
        return e <= t ? 1 : MathUtils_1.MathUtils.RangeClamp(t, e, i, NPC_START_DITHER_VALUE, MIN_DITHER)
    }
    hhe(t)
    {
        return !!t.GetEntityNoBlueprint()?.GetComponent(229)?.HasTag(-1151151013)
    }
    Wx_(t)
    {
        return !!t?.IsValid() && t instanceof TsBaseCharacter_1.default && !!ModelManager_1.ModelManager.CharacterModel.GetHandle(t.GetEntityIdNoBlueprint())?.Valid
    }
    ouy()
    {
        for (const t of this.Kae) t?.IsValid() && t.SetDitherEffect(1, 3);
        this.Kae.clear();
        this.Qae.clear()
    }
    LqM()
    {
        this.PqM();
        var e = this.Host.CurrentConfig?.Tags;
        if (e)
        {
            var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
            for (let t = 0; t < e.Num(); t++)
            {
                var r;
                a = e.Get(t);
                a && (r = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(a), GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(r) ? this.ftE.includes(r) || (ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(i, r); this.ftE.push(r)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照相机模式Tag配置不存在", ["tag", a]))
            }
        }
    }
    PqM()
    {
        if (0 !== this.ftE.length)
        {
            var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
            for (const e of this.ftE) ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(t, e);
            this.ftE.length = 0
        }
    }
    NuE(t, e)
    {
        var i, r;
        this.VuE(), t && void 0 !== e && (i = t.CharacterActorComponent) && (r = i.DefaultRadius, (e = ConfigManager_1.ConfigManager.PhotographConfig.GetModeCollisionRadius(e, r)) !== r) && (this.FuE = t; i.SetRadiusAndHalfHeight(e, i.HalfHeight, !1))
    }
    VuE()
    {
        var t;
        this.FuE && (t = this.FuE.IsValid() ? this.FuE.CharacterActorComponent : void 0; this.FuE = void 0, t) && t.SetRadiusAndHalfHeight(t.DefaultRadius, t.HalfHeight, !1)
    }
};
PhotoCameraCharacterComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(3)], PhotoCameraCharacterComponent);
exports.PhotoCameraCharacterComponent = PhotoCameraCharacterComponent;
//# sourceMappingURL=PhotoCameraCharacterComponent.js.map
