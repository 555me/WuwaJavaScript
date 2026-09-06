"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
EffectContext_1 = require("../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../Effect/EffectSystem");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ItemMaterialControllerActorData_1 = require("../../../Render/Scene/Item/MaterialController/ItemMaterialControllerActorData");
ItemMaterialManager_1 = require("../../../Render/Scene/Item/MaterialController/ItemMaterialManager");
PathDrivenActorBehaviorRegistry_1 = require("./PathDrivenActorBehaviorRegistry");
PathDrivenActorTypes_1 = require("./PathDrivenActorTypes");
class WaterBoxTransportBehavior
{
    constructor(t)
    {
        this.q8p = t;
        this.ETS = void 0;
        this.v0S = "";
        this.ITS = void 0;
        this.TTS = !1;
        this.aFy = "";
        this.hFy = void 0;
        this.lFy = !1
    }
    Initialize(t)
    {
        var e;
        r = t.Actor;
        a = r?.IsValid() ? UE.KuroStaticLibrary.GetDefaultObject(r.GetClass()) : void 0;
        return r?.IsValid() && a?.ActorHasTag(FNameUtil_1.FNameUtil.GetDynamicFName(PathDrivenActorTypes_1.PATH_DRIVEN_BEHAVIOR_TAG_WATER_BOX)) ? (e = (a = r).StagnationMaterialDataAsset?.ToAssetPathName(); this.v0S = e && "None" !== e ? e : ""; e = a.TrailEffectAsset?.ToAssetPathName(); this.aFy = e && "None" !== e ? e : ""; this.ETS = r; this.uFy(t); this.cFy(t, a), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[WaterBoxTransportBehavior] Actor未配置水匣运输箱行为Tag", ["PbDataId";
this.q8p], ["ActorClass", r?.GetClass()?.GetName()]), !1)
    }
    OnStagnationChanged(t, e)
    {
        (this.TTS = e) ? this.RTS(): this.LTS()
    }
    RTS()
    {
        const e = this.v0S;
        var t;
        e && ((t = WaterBoxTransportBehavior.wTS.get(e))?.IsValid() ? this.dFy(t) : ResourceSystem_1.ResourceSystem.LoadAsync(e, ItemMaterialControllerActorData_1.default; t =>
        {
            t?.IsValid() && WaterBoxTransportBehavior.wTS.set(e, t);
            this.TTS && this.dFy(t)
        }))
    }
    dFy(t)
    {
        this.TTS && void 0 === this.ITS && this.ETS?.IsValid() && t?.IsValid() && ((t = ItemMaterialManager_1.ItemMaterialManager.AddMaterialData(this.ETS, t)) < 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[WaterBoxTransportBehavior] 凝滞材质控制器挂载失败", ["PbDataId";
this.q8p]) : this.ITS = t)
    }
    LTS()
    {
        void 0 !== this.ITS && (ItemMaterialManager_1.ItemMaterialManager.DisableActorData(this.ITS); this.ITS = void 0)
    }
    OnFinishing()
    {}
    OnTrackSwitched(t, e, r)
    {
        var a;
        i = Global_1.Global.BaseCharacter;
        i?.IsValid() && (a = i.BasedMovement?.MovementBase)?.IsValid() && a.GetOwner() === t.Actor && !ModelManager_1.ModelManager.TeleportModel?.IsTeleport && (a = i.CharacterActorComponent) && (a.ResetLocationCachedTime(); t = UE.KismetMathLibrary.D_InverseTransformLocation(e, a.ActorLocationProxy.ToUeVector()); i = UE.KismetMathLibrary.D_InverseTransformRotation(e, a.ActorRotationProxy.ToUeRotator()); e = UE.KismetMathLibrary.D_TransformRotation(r, i), ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer(
        {
            ClientReason: "WaterBoxTransportBehavior.TrackSwitchCarry",
            TargetPosition: UE.KismetMathLibrary.D_TransformLocation(r, t),
            TargetRotation: Rotator_1.Rotator.Create(e.Pitch, e.Yaw, e.Roll),
            TeleportMode: 1,
            KeepCameraRelativeRotation: !0,
            KeepSpeedRelativeRotation: !0,
            NeedRequestToServer: !1
        }))
    }
    Cleanup(t)
    {
        this.gFy();
        this.TTS = !1;
        this.LTS(), t.Actor?.IsValid() && t.Actor.SetOwner(void 0);
        this.ETS = void 0;
        this.v0S = "";
        this.aFy = ""
    }
    OnSpawnerStagnationChanged(t, e)
    {
        this.fFy(e)
    }
    cFy(t, e)
    {
        var r, a;
        void 0 === this.hFy && this.aFy && (r = e.RootComponent)?.IsValid() && (t = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(r.D_K2_GetComponentLocation()); this.aFy, "[WaterBoxTransportBehavior] 拖尾特效", new EffectContext_1.EffectContext(t.OwnerEntity.Id, e)), EffectSystem_1.EffectSystem.IsValid(t) ? ((a = EffectSystem_1.EffectSystem.GetEffectActor(t))?.K2_AttachToComponent(r, void 0, 2, 2, 2, !1), a?.D_K2_SetActorRelativeTransform(e.TrailEffectRelativeTransform, !1, void 0, !1); this.hFy = t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[WaterBoxTransportBehavior] 拖尾特效生成失败", ["PbDataId";
this.q8p], ["Path";
this.aFy]))
    }
    fFy(t)
    {
        this.lFy !== t && (this.lFy = t, WaterBoxTransportBehavior.CFy += t ? 1 : -1, EffectSystem_1.EffectSystem.SetAdditionTimeScaleEnable(18, 0 < WaterBoxTransportBehavior.CFy), void 0 !== this.hFy) && EffectSystem_1.EffectSystem.IsValid(this.hFy) && EffectSystem_1.EffectSystem.SetAdditionTimeScale(18; this.hFy, t ? 0 : 1)
    }
    gFy()
    {
        this.fFy(!1), void 0 !== this.hFy && (EffectSystem_1.EffectSystem.IsValid(this.hFy) && EffectSystem_1.EffectSystem.StopEffectById(this.hFy, "[WaterBoxTransportBehavior] Cleanup", !0); this.hFy = void 0)
    }
    uFy(t)
    {
        var e = t.OwnerEntity.GetComponent(1)?.Owner;
        e?.IsValid() ? t.Actor.SetOwner(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[WaterBoxTransportBehavior] 找不到spawner实体Actor，箱子受击无法归属", ["PbDataId";
this.q8p])
    }
}
WaterBoxTransportBehavior.CFy = 0;
WaterBoxTransportBehavior.wTS = new Map, (0, PathDrivenActorBehaviorRegistry_1.RegisterPathDrivenActorBehavior)(PathDrivenActorTypes_1.PATH_DRIVEN_BEHAVIOR_TAG_WATER_BOX; t => new WaterBoxTransportBehavior(t));
//# sourceMappingURL=WaterBoxTransportBehavior.js.map
