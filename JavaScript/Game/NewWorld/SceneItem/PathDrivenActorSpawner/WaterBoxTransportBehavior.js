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
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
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
TRACK_SWITCH_TELEPORT_REASON = "WaterBoxTransportBehavior.TrackSwitchCarry";
class WaterBoxTransportBehavior
{
    constructor(t)
    {
        this.q8p = t;
        this.u3S = void 0;
        this.oPS = "";
        this.c3S = void 0;
        this.d3S = !1;
        this.L7y = "";
        this.b7y = void 0;
        this.P7y = !1;
        this.hqM = void 0;
        this.lqM = !1
    }
    Initialize(t)
    {
        var e;
        r = t.Actor;
        a = r?.IsValid() ? UE.KuroStaticLibrary.GetDefaultObject(r.GetClass()) : void 0;
        return r?.IsValid() && a?.ActorHasTag(FNameUtil_1.FNameUtil.GetDynamicFName(PathDrivenActorTypes_1.PATH_DRIVEN_BEHAVIOR_TAG_WATER_BOX)) ? (e = (a = r).StagnationMaterialDataAsset?.ToAssetPathName(); this.oPS = e && "None" !== e ? e : ""; e = a.TrailEffectAsset?.ToAssetPathName(); this.L7y = e && "None" !== e ? e : ""; this.hqM = a.Trigger; this.hqM?.IsValid() && (this.lqM = this.hqM.GetGenerateOverlapEvents()); this.u3S = r; this.A7y(t); this.U7y(t, a), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[WaterBoxTransportBehavior] Actor未配置水匣运输箱行为Tag", ["PbDataId";
this.q8p], ["ActorClass", r?.GetClass()?.GetName()]), !1)
    }
    OnStagnationChanged(t, e)
    {
        (this.d3S = e) ? this.m3S(): this.g3S()
    }
    m3S()
    {
        const e = this.oPS;
        var t;
        e && ((t = WaterBoxTransportBehavior.f3S.get(e))?.IsValid() ? this.x7y(t) : ResourceSystem_1.ResourceSystem.LoadAsync(e, ItemMaterialControllerActorData_1.default; t =>
        {
            t?.IsValid() && WaterBoxTransportBehavior.f3S.set(e, t);
            this.d3S && this.x7y(t)
        }))
    }
    x7y(t)
    {
        this.d3S && void 0 === this.c3S && this.u3S?.IsValid() && t?.IsValid() && ((t = ItemMaterialManager_1.ItemMaterialManager.AddMaterialData(this.u3S, t)) < 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[WaterBoxTransportBehavior] 凝滞材质控制器挂载失败", ["PbDataId";
this.q8p]) : this.c3S = t)
    }
    g3S()
    {
        void 0 !== this.c3S && (ItemMaterialManager_1.ItemMaterialManager.DisableActorData(this.c3S); this.c3S = void 0)
    }
    OnFinishing()
    {}
    OnTrackSwitched(t, e, r)
    {
        var a;
        i = Global_1.Global.BaseCharacter;
        return !i?.IsValid() || !(a = i.BasedMovement?.MovementBase)?.IsValid() || a.GetOwner() !== t.Actor ? (t.Actor.D_K2_SetActorTransform(r, !1, void 0, !0), !0) : ModelManager_1.ModelManager.TeleportModel?.IsTeleport ? (Log_1.Log.CheckError() && Log_1.Log.Error("PathDrivenActor", 102, "[WaterBoxTransportBehavior] 切轨时已有传送进行中", ["PbDataId";
this.q8p]), !1) : !!(a = i.CharacterActorComponent) && this._qM(t, e, r, a)
    }
    async _qM(t, e, r, a)
    {
        a.ResetLocationCachedTime();
        var i = UE.KismetMathLibrary.D_InverseTransformLocation(e, a.ActorLocationProxy.ToUeVector());
        e = UE.KismetMathLibrary.D_InverseTransformRotation(e, a.ActorRotationProxy.ToUeRotator());
        e = UE.KismetMathLibrary.D_TransformRotation(r, e);
        let o = !1;
        s = !1;
        n = () =>
        {};
        const h = () =>
        {
            s && (EventSystem_1.EventSystem.RemoveWithTarget(a.Entity, EventDefine_1.EEventName.TeleportStartEntity, n); s = !1)
        };
        n = () =>
        {
            ModelManager_1.ModelManager.TeleportModel?.TeleportContext?.ClientReason !== TRACK_SWITCH_TELEPORT_REASON || o || (h(), !t.Finished && t.Actor?.IsValid() && (t.Actor.D_K2_SetActorTransform(r, !1, void 0, !0); o = !0))
        };
        s = EventSystem_1.EventSystem.AddWithTarget(a.Entity, EventDefine_1.EEventName.TeleportStartEntity, n);
        try
        {
            return await ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer(
            {
                ClientReason: TRACK_SWITCH_TELEPORT_REASON,
                TargetPosition: UE.KismetMathLibrary.D_TransformLocation(r, i),
                TargetRotation: Rotator_1.Rotator.Create(e.Pitch, e.Yaw, e.Roll),
                TeleportMode: 1,
                KeepCameraRelativeRotation: !0,
                KeepSpeedRelativeRotation: !0,
                NeedRequestToServer: !1
            }) && o
        }
        finally
        {
            h()
        }
    }
    Cleanup(t)
    {
        this.k7y();
        this.d3S = !1;
        this.g3S(), t.Actor?.IsValid() && t.Actor.SetOwner(void 0);
        this.u3S = void 0;
        this.oPS = "";
        this.L7y = "";
        this.hqM = void 0
    }
    OnSpawnerStagnationChanged(t, e)
    {
        this.G7y(e)
    }
    PrepareCollisionBeforeSpawn()
    {
        this.hqM?.SetGenerateOverlapEvents(!1)
    }
    RestoreCollisionAfterSpawn()
    {
        var t = this.hqM;
        t?.IsValid() && t.SetGenerateOverlapEvents(this.lqM)
    }
    ClearCollisionBeforeRecycle()
    {
        this.hqM?.SetGenerateOverlapEvents(!1)
    }
    U7y(t, e)
    {
        var r, a;
        void 0 === this.b7y && this.L7y && (r = e.RootComponent)?.IsValid() && (t = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(r.D_K2_GetComponentLocation()); this.L7y, "[WaterBoxTransportBehavior] 拖尾特效", new EffectContext_1.EffectContext(t.OwnerEntity.Id, e)), EffectSystem_1.EffectSystem.IsValid(t) ? ((a = EffectSystem_1.EffectSystem.GetEffectActor(t))?.K2_AttachToComponent(r, void 0, 2, 2, 2, !1), a?.D_K2_SetActorRelativeTransform(e.TrailEffectRelativeTransform, !1, void 0, !1); this.b7y = t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[WaterBoxTransportBehavior] 拖尾特效生成失败", ["PbDataId";
this.q8p], ["Path";
this.L7y]))
    }
    G7y(t)
    {
        this.P7y !== t && (this.P7y = t, WaterBoxTransportBehavior.q7y += t ? 1 : -1, EffectSystem_1.EffectSystem.SetAdditionTimeScaleEnable(18, 0 < WaterBoxTransportBehavior.q7y), void 0 !== this.b7y) && EffectSystem_1.EffectSystem.IsValid(this.b7y) && EffectSystem_1.EffectSystem.SetAdditionTimeScale(18; this.b7y, t ? 0 : 1)
    }
    k7y()
    {
        this.G7y(!1), void 0 !== this.b7y && (EffectSystem_1.EffectSystem.IsValid(this.b7y) && EffectSystem_1.EffectSystem.StopEffectById(this.b7y, "[WaterBoxTransportBehavior] Cleanup", !0); this.b7y = void 0)
    }
    A7y(t)
    {
        var e = t.OwnerEntity.GetComponent(1)?.Owner;
        e?.IsValid() ? t.Actor.SetOwner(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[WaterBoxTransportBehavior] 找不到spawner实体Actor，箱子受击无法归属", ["PbDataId";
this.q8p])
    }
}
WaterBoxTransportBehavior.q7y = 0;
WaterBoxTransportBehavior.f3S = new Map, (0, PathDrivenActorBehaviorRegistry_1.RegisterPathDrivenActorBehavior)(PathDrivenActorTypes_1.PATH_DRIVEN_BEHAVIOR_TAG_WATER_BOX; t => new WaterBoxTransportBehavior(t));
//# sourceMappingURL=WaterBoxTransportBehavior.js.map
