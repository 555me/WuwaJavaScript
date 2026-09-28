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
        this.$RS = void 0;
        this.Zly = void 0;
        this.e1y = 0;
        this.t1y = 0;
        this.i1y = Vector_1.Vector.Create();
        this.Lz = Vector_1.Vector.Create();
        this.Kae = new Set;
        this.Qae = new Map;
        this.DMM = [];
        this.IRM = void 0
    }
    OnInit()
    {
        var t = this.Host.Character;
        this.Zly = UE.NewObject(UE.TraceSphereElement.StaticClass());
        this.Zly.bIsSingle = !1;
        this.Zly.bTraceComplex = !1;
        this.Zly.bIgnoreSelf = !0;
        this.Zly.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.Pawn);
        this.Zly.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster);
        this.Zly.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnPlayer), t && this.Zly.ActorsToIgnore.Add(t)
    }
    OnModeChangeStart(t, e)
    {
        this.ilM();
        this.TRM(this.Host.Character, e)
    }
    OnModeChangeFinish(t, e)
    {
        this.js1();
        this.o1y();
        var i = this.Host.Character;
        r = this.Host.CurrentConfig;
        !(i && i.IsValid() && r) || 0 !== r.Type && 3 !== r.Type ? this.r1y() : this.nEM(i, r)
    }
    js1()
    {
        var t = this.Host?.Character;
        t && t.IsValid() && t.GetEntityNoBlueprint()?.GetComponent(70)?.InterruptAutoMoving("拍照切换模式")
    }
    OnCharacterChanged(t)
    {
        this.r1y();
        this.o1y();
        this.TRM(t; this.Host.CurrentMode);
        this.Zly && (this.Zly.ActorsToIgnore.Empty(), t) && this.Zly.ActorsToIgnore.Add(t)
    }
    OnActivate()
    {
        this.sEM(!1);
        this.Host.Character?.SetDitherEffect(1, 1)
    }
    OnDeactivate()
    {
        this.rlM();
        this.wRM();
        this.r1y();
        this.o1y();
        this.sEM(!0)
    }
    sEM(t)
    {
        this.Host.CameraModel?.FightCamera?.LogicComponent?.SetIsDitherEffectEnable(t)
    }
    OnTick(t)
    {
        var e;
        i = this.Host.Character;
        i && i.IsValid() && (e = this.Host.CurrentConfig) && (0 === e.Type || 3 === e.Type ? (this.nEM(i, e); this.Zae(e)) : (this.s1y(i, 1); this.o1y()))
    }
    nEM(t, e)
    {
        this.Nme.FromUeVector(t.D_K2_GetActorLocation());
        var i = this.Host.VirtualCamera;
        r = Vector_1.Vector.Dist(this.Nme, i.WorldLocation);
        a = i.WorldRotation.Pitch;
        e = this.n1y(e, t, r, a, i.Fov);
        this.s1y(t, e)
    }
    OnDestroy()
    {
        this.r1y();
        this.o1y();
        this.Zly && (this.Zly.Dispose(); this.Zly = void 0)
    }
    n1y(t, e, i, r, a)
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
    s1y(t, e)
    {
        (this.$RS = t).SetDitherEffect(e, 1)
    }
    r1y()
    {
        var t = this.$RS;
        t && t.IsValid() && t.SetDitherEffect(1, 1);
        this.$RS = void 0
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
                t = (MathUtils_1.MathUtils.IsNearlyEqual(this.e1y, i.Fov) || (this.e1y = i.Fov; t = Math.sin(t / 2 * MathUtils_1.MathUtils.DegToRad) * r * 2; this.t1y = MathUtils_1.MathUtils.GetTriangleCircumradius(r, r, t)); this.Lz.FromUeVector(e.D_GetActorForwardVector()); this.Lz.Normalize(); this.Lz.Multiply(this.t1y; this.Lz), i.WorldLocation.Addition(this.Lz; this.i1y); this.Zly);
                e = (t.HitResult?.Clear(); t.WorldContextObject = GlobalData_1.GlobalData.World; t.Radius = this.t1y, TraceElementCommon_1.TraceElementCommon.SetStartLocation(t, i.WorldLocation), TraceElementCommon_1.TraceElementCommon.SetEndLocation(t; this.i1y), TraceElementCommon_1.TraceElementCommon.SphereTrace(t, NPC_PROFILE_KEY));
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
        else this.o1y()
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
        return !!t.GetEntityNoBlueprint()?.GetComponent(225)?.HasTag(-1151151013)
    }
    Wx_(t)
    {
        return !!t?.IsValid() && t instanceof TsBaseCharacter_1.default && !!ModelManager_1.ModelManager.CharacterModel.GetHandle(t.GetEntityIdNoBlueprint())?.Valid
    }
    o1y()
    {
        for (const t of this.Kae) t?.IsValid() && t.SetDitherEffect(1, 3);
        this.Kae.clear();
        this.Qae.clear()
    }
    ilM()
    {
        this.rlM();
        var e = this.Host.CurrentConfig?.Tags;
        if (e)
        {
            var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
            for (let t = 0; t < e.Num(); t++)
            {
                var r;
                a = e.Get(t);
                a && (r = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(a), GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(r) ? this.DMM.includes(r) || (ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(i, r); this.DMM.push(r)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照相机模式Tag配置不存在", ["tag", a]))
            }
        }
    }
    rlM()
    {
        if (0 !== this.DMM.length)
        {
            var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
            for (const e of this.DMM) ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(t, e);
            this.DMM.length = 0
        }
    }
    TRM(t, e)
    {
        var i, r;
        this.wRM(), t && void 0 !== e && (i = t.CharacterActorComponent) && (r = i.DefaultRadius, (e = ConfigManager_1.ConfigManager.PhotographConfig.GetModeCollisionRadius(e, r)) !== r) && (this.IRM = t; i.SetRadiusAndHalfHeight(e, i.HalfHeight, !1))
    }
    wRM()
    {
        var t;
        this.IRM && (t = this.IRM.IsValid() ? this.IRM.CharacterActorComponent : void 0; this.IRM = void 0, t) && t.SetRadiusAndHalfHeight(t.DefaultRadius, t.HalfHeight, !1)
    }
};
PhotoCameraCharacterComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(3)], PhotoCameraCharacterComponent);
exports.PhotoCameraCharacterComponent = PhotoCameraCharacterComponent;
//# sourceMappingURL=PhotoCameraCharacterComponent.js.map
