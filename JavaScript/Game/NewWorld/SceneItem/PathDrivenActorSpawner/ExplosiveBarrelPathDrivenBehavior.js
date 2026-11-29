"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
EffectSystem_1 = require("../../../Effect/EffectSystem");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
PathDrivenActorBehaviorRegistry_1 = require("./PathDrivenActorBehaviorRegistry");
PathDrivenActorTypes_1 = require("./PathDrivenActorTypes");
MIN_BARREL_RADIUS = .01;
explosiveBarrelHitEventTagId = 1101130938;
class ExplosiveBarrelPathDrivenBehavior
{
    constructor(e)
    {
        this.q8p = e;
        this.G8p = 0;
        this.O8p = "";
        this.hKe = "";
        this.EFc = 0;
        this.Rln = void 0;
        this.xqC = 0;
        this.F8p = void 0;
        this.N8p = (e, t) =>
        {
            var i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Owner;
            r = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.GetComponent(255)?.VehicleEntity?.GetComponent(259)?.Actor;
            e?.IsValid() && t?.IsValid() && t !== e && (t === i || t === r) && this.F8p?.RequestFinish(0)
        }
    }
    Initialize(e)
    {
        var t = e.Actor;
        i = t?.IsValid() ? UE.KuroStaticLibrary.GetDefaultObject(t.GetClass()) : void 0;
        if (!t?.IsValid() || !i?.ActorHasTag(FNameUtil_1.FNameUtil.GetDynamicFName(PathDrivenActorTypes_1.PATH_DRIVEN_BEHAVIOR_TAG_EXPLOSIVE_BARREL))) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[ExplosiveBarrelPathDrivenBehavior] Actor未配置爆炸桶行为Tag", ["PbDataId";
this.q8p], ["ActorClass", t?.GetClass()?.GetName()]), !1;
        this.F8p = e;
        var i = t;
        r = i.StaticMesh;
        a = i.BarrelRadius;
        if (!r?.IsValid()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[ExplosiveBarrelPathDrivenBehavior] 爆炸桶缺少ExplosiveBarrel组件", ["PbDataId";
this.q8p], ["ActorClass";
t.GetClass()?.GetName()]), !1;
        if (!(a > MIN_BARREL_RADIUS)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[ExplosiveBarrelPathDrivenBehavior] 爆炸桶BarrelRadius非法", ["PbDataId";
this.q8p], ["ActorClass";
t.GetClass()?.GetName()], ["BarrelRadius", a]), !1;
        this.G8p = a;
        a = i.ExplodeEffectAsset?.ToAssetPathName();
        return this.O8p = a && "None" !== a ? a : "";
        this.hKe = i.AudioEvent ?? "";
        this.Rln = r;
        this.xqC = e.MoveComponent.GetDistanceAlongSpline(), t.OnActorBeginOverlap.Add(this.N8p);
        this.sgy(t), !0
    }
    PrepareCollisionBeforeSpawn(e)
    {
        this.Rln?.SetGenerateOverlapEvents(!1);
        this.Rln?.SetCollisionEnabled(0)
    }
    RestoreCollisionAfterSpawn(e)
    {
        var t = this.Rln;
        t?.IsValid() && (t.SetCollisionEnabled(1); t.SetGenerateOverlapEvents(!0))
    }
    ClearCollisionBeforeRecycle(e)
    {
        this.Rln?.SetGenerateOverlapEvents(!1);
        this.Rln?.SetCollisionEnabled(0)
    }
    Tick(e, t)
    {
        var i, r;
        !e.Finished && e.MoveComponent?.IsValid() && (i = this.Rln)?.IsValid() && (r = (e = e.MoveComponent.GetDistanceAlongSpline()) - this.xqC; this.xqC = e, 0 != r) && (e = r / (2 * Math.PI * this.G8p) * 360, i.K2_AddLocalRotation(new UE.Rotator(0, e, 0), !1, void 0, !1))
    }
    OnFinishing(e, t)
    {
        this.agy();
        var i = e.Actor;
        i = i?.IsValid() ? i.D_GetTransform() : void 0;
        this.V8p(e, i);
        0 === t && this.H8p()
    }
    OnTrackSwitched(e, t, i)
    {
        return e.Actor.D_K2_SetActorTransform(i, !1, void 0, !0), !0
    }
    Cleanup(e)
    {
        this.agy(), e.Actor?.IsValid() && e.Actor.OnActorBeginOverlap.Remove(this.N8p);
        this.O8p = "";
        this.hKe = "";
        this.Rln = void 0;
        this.xqC = 0;
        this.F8p = void 0
    }
    sgy(e)
    {
        this.hKe && !this.EFc && e?.IsValid() && (this.EFc = AudioSystem_1.AudioSystem.PostEvent(this.hKe, e))
    }
    agy()
    {
        this.EFc && (AudioSystem_1.AudioSystem.ExecuteAction(this.EFc, 0,
        {
            TransitionDuration: 700
        }); this.EFc = 0)
    }
    V8p(e, t)
    {
        t && this.O8p && GlobalData_1.GlobalData.World && (t = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t; this.O8p, "[ExplosiveBarrelPathDrivenBehavior] PlayExplodeEffect"), EffectSystem_1.EffectSystem.IsValid(t) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[ExplosiveBarrelPathDrivenBehavior] 爆炸桶爆炸效果播放失败", ["PbDataId";
this.q8p], ["EffectPath";
this.O8p]))
    }
    H8p()
    {
        var e = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(explosiveBarrelHitEventTagId);
        e ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CheckClientEvent, e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[ExplosiveBarrelPathDrivenBehavior] 爆炸桶命中事件Tag无效", ["PbDataId";
this.q8p], ["TagId", explosiveBarrelHitEventTagId])
    }
}(0, PathDrivenActorBehaviorRegistry_1.RegisterPathDrivenActorBehavior)(PathDrivenActorTypes_1.PATH_DRIVEN_BEHAVIOR_TAG_EXPLOSIVE_BARREL; e => new ExplosiveBarrelPathDrivenBehavior(e));
//# sourceMappingURL=ExplosiveBarrelPathDrivenBehavior.js.map
