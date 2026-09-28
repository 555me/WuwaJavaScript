"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemElementalFieldActorController = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
PriorityQueue_1 = require("../../../../Core/Container/PriorityQueue");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
EffectContext_1 = require("../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../Effect/EffectSystem");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ElementalCasketDefine_1 = require("../ElementalCasketDefine");
class SceneItemElementalFieldActorController
{
    constructor(e, t)
    {
        this.xSy = "";
        this.BSy = [];
        this.kSy = void 0;
        this.rvi = 0;
        this.GSy = new Set;
        this.wky = Number.MAX_VALUE;
        this.UTM = !1;
        this.qSy = e =>
        {
            this.BSy.includes(e) && this.TrySubscribeAll()
        };
        this.OSy = e =>
        {
            this.bl()
        };
        this.Lky = (e, t) =>
        {
            5 !== e ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController.OnEffectSpawned] 生成特效失败", ["actorKey";
this.xSy], ["result", e], ["path", ElementalCasketDefine_1.ELEMENTAL_FIELD_NIAGARA_ASSET_PATH]); this.rvi === t && (this.rvi = 0; this.bky())) : (0 === this.rvi && (this.rvi = t), 0 !== this.rvi && EffectSystem_1.EffectSystem.IsValid(this.rvi) && this.rvi !== t && (EffectSystem_1.EffectSystem.StopEffectById(this.rvi, `[SceneItemElementalFieldActorController.OnEffectSpawned] 特效已不再需要;
ActorKey=${this.xSy},当前Handle=${this.rvi}, 新Handle=` + t, !0); this.rvi = t), (e = EffectSystem_1.EffectSystem.GetSureNiagaraComponent(t))?.IsValid() ? (t = this.Pky(), UE.NiagaraFunctionLibrary.OverrideSystemUserVariableStaticMesh(e, ElementalCasketDefine_1.ELEMENTAL_FIELD_NIAGARA_STATIC_MESH_OVERRIDE_NAME, t); this.bl()) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController.OnEffectSpawned] NiagaraComponent无效", ["actorKey";
this.xSy]))
        };
        this.xSy = e;
        this.BSy = t.slice(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneItemElementalFieldReady; this.qSy)
    }
    static get Dky()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig(ElementalCasketDefine_1.ELEMENTAL_FIELD_EFFECT_MAX_ACTIVATE_COUNT_ID) ?? ElementalCasketDefine_1.ELEMENTAL_FIELD_EFFECT_MAX_ACTIVATE_COUNT_DEFAULT
    }
    static UpdatePlayerFieldSphere(e, t, l, i)
    {
        var r = ModelManager_1.ModelManager.ElementalCasketModel;
        let n = r.PlayerFieldSphere;
        n ? (n.Center.X = e; n.Center.Y = t; n.Center.Z = l; n.SphereRadius = i) : (n = {
            ShapeType: 2,
            Enabled: !0,
            Center: new UE.VectorDouble(e, t, l),
            SphereRadius: i
        }; r.PlayerFieldSphere = n), SceneItemElementalFieldActorController.nJy()
    }
    static ClearPlayerFieldSphere()
    {
        var e = ModelManager_1.ModelManager.ElementalCasketModel;
        e?.PlayerFieldSphere && (e.PlayerFieldSphere = void 0, SceneItemElementalFieldActorController.nJy())
    }
    static nJy()
    {
        for (const e of ModelManager_1.ModelManager.ElementalCasketModel.ElementalFieldAllControllers) e.bl()
    }
    OnActorReady(e)
    {
        e = e.GetComponentByClass(UE.StaticMeshComponent.StaticClass());
        e?.IsValid() ? (this.kSy = e; this.kSy.SetCollisionProfileName(FNameUtil_1.FNameUtil.GetDynamicFName("Custom")); this.BTM(); this.TrySubscribeAll()) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController]Actor缺少StaticMeshComponent", ["actorKey";
this.xSy])
    }
    BTM()
    {
        this.UTM = !1;
        this.xTM(!1), ControllerHolder_1.ControllerHolder.ElementalFieldCameraBlockController.RegisterTarget(this)
    }
    ApplyCameraBlock(e)
    {
        return this.UTM === e ? this.kSy?.IsValid() ?? !1 : !!this.xTM(e) && (this.UTM = e, !0)
    }
    xTM(e)
    {
        return !!this.kSy?.IsValid() && (this.kSy.SetCollisionResponseToChannel(ElementalCasketDefine_1.elementalFieldCameraBlockChannel, e ? 2 : 0), !0)
    }
    TrySubscribeAll()
    {
        ModelManager_1.ModelManager.ElementalCasketModel.ElementalFieldAllControllers.add(this);
        for (const t of this.BSy)
        {
            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t)?.Entity;
            e && ((e = e.CheckGetComponent(382)) ? this.GSy.has(e) || (this.GSy.add(e), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSceneItemElementalFieldSnapshotChange; this.OSy)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController]Entity缺少SceneItemElementalFieldComponent", ["pbDataId", t]))
        }
        this.bl()
    }
    FSy()
    {
        for (const e of this.GSy) EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnSceneItemElementalFieldSnapshotChange; this.OSy);
        this.GSy.clear()
    }
    Destroy()
    {
        ModelManager_1.ModelManager.ElementalCasketModel.ElementalFieldAllControllers.delete(this), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemElementalFieldReady; this.qSy);
        this.FSy();
        this.d8_(), ControllerHolder_1.ControllerHolder.ElementalFieldCameraBlockController.UnregisterTarget(this);
        this.UTM = !1;
        this.kSy = void 0
    }
    Pky()
    {
        if (this.kSy?.IsValid())
        {
            var e = this.kSy.StaticMesh;
            if (e?.IsValid()) return e.bAllowCPUAccess || UE.KismetSystemLibrary.PrintString(this.kSy, UE.KismetSystemLibrary.GetPathName(e) + " 未开启 bAllowCPUAccess", !0, !0), e;
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController]StaticMeshComponent缺少StaticMesh", ["actorKey";
this.xSy])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController]Actor缺少StaticMeshComponent", ["actorKey";
this.xSy])
    }
    Aky()
    {
        SceneItemElementalFieldActorController.Uky.Has(this) && SceneItemElementalFieldActorController.Uky.Remove(this)
    }
    static xky()
    {
        SceneItemElementalFieldActorController.Uky.Empty || (SceneItemElementalFieldActorController.Uky.ForEach(e => (e.Bky(), !0)), SceneItemElementalFieldActorController.Uky.Heapify())
    }
    static kky()
    {
        if (!SceneItemElementalFieldActorController.Gky)
        {
            SceneItemElementalFieldActorController.Gky = !0;
            try
            {
                for (SceneItemElementalFieldActorController.xky(); !SceneItemElementalFieldActorController.Uky.Empty && ModelManager_1.ModelManager.ElementalCasketModel.ElementalFieldActivatedControllers.size < SceneItemElementalFieldActorController.Dky;)
                {
                    var e = SceneItemElementalFieldActorController.Uky.Pop();
                    if (!e) break;
                    e.bl()
                }
            }
            finally
            {
                SceneItemElementalFieldActorController.Gky = !1
            }
        }
    }
    Bky()
    {
        var e, t, l;
        i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.GetComponent(3)?.ActorLocationProxy;
        i && this.kSy?.IsValid() ? (e = (l = this.kSy.D_K2_GetComponentLocation()).X - i.X; t = l.Y - i.Y; l = l.Z - i.Z; this.wky = e * e + t * t + l * l) : this.wky = Number.MAX_VALUE
    }
    Oky()
    {
        if (!ModelManager_1.ModelManager.ElementalCasketModel.ElementalFieldActivatedControllers.has(this))
        {
            if (ModelManager_1.ModelManager.ElementalCasketModel.ElementalFieldActivatedControllers.size >= SceneItemElementalFieldActorController.Dky) return this.Bky(), SceneItemElementalFieldActorController.Uky.Has(this) ? SceneItemElementalFieldActorController.Uky.Update(this) : SceneItemElementalFieldActorController.Uky.Push(this), !1;
            ModelManager_1.ModelManager.ElementalCasketModel.ElementalFieldActivatedControllers.add(this)
        }
        return this.Aky(), !0
    }
    bky()
    {
        ModelManager_1.ModelManager.ElementalCasketModel.ElementalFieldActivatedControllers.delete(this) && SceneItemElementalFieldActorController.kky()
    }
    Fky()
    {
        Info_1.Info.IsMobilePlatform() || 0 !== this.rvi && EffectSystem_1.EffectSystem.IsValid(this.rvi) || (this.rvi = 0; this.Oky() ? this.kSy?.IsValid() ? this.rvi = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.kSy.D_GetSocketTransform(void 0, 0), ElementalCasketDefine_1.ELEMENTAL_FIELD_NIAGARA_ASSET_PATH, "[SceneItemElementalFieldActorController.EnsureEffect] ActorKey=" + this.xSy, new EffectContext_1.EffectContext(void 0; this.kSy.GetOwner()), 3, void 0; this.Lky, void 0, !1, !0) : (this.bky(), Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController.EnsureEffect] 缺少StaticMeshComponent", ["actorKey";
this.xSy])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 73, "[SceneItemElementalFieldActorController.EnsureEffect] 特效Activate数量已达上限，进入等待队列", ["actorKey";
this.xSy], ["maxCount", SceneItemElementalFieldActorController.Dky]))
    }
    d8_()
    {
        0 !== this.rvi && EffectSystem_1.EffectSystem.IsValid(this.rvi) && EffectSystem_1.EffectSystem.StopEffectById(this.rvi, "[SceneItemElementalFieldActorController.DestroyEffect]", !0);
        this.rvi = 0;
        this.Aky();
        this.bky()
    }
    Nky()
    {
        if (0 !== this.rvi && EffectSystem_1.EffectSystem.IsValid(this.rvi)) return EffectSystem_1.EffectSystem.GetNiagaraComponent(this.rvi)
    }
    Vky(e, t)
    {
        return !!this.kSy?.IsValid() || (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController]MeshComponent无效", ["actorKey";
this.xSy], ["paramName", e], ["value", t]), !1)
    }
    Hky(e, t)
    {
        var l;
        this.Vky(e, t) && (l = FNameUtil_1.FNameUtil.GetDynamicFName(e); this.kSy.SetScalarParameterValueOnMaterials(l, t); this.Nky()?.SetNiagaraVariableFloat(e, t))
    }
    jky(e, t)
    {
        var l;
        this.Vky(e, t) && (l = FNameUtil_1.FNameUtil.GetDynamicFName(e); this.kSy.SetVectorParameterValueOnMaterials(l, t); this.Nky()?.SetNiagaraVariableVec3(e, t))
    }
    bl()
    {
        if (this.kSy?.IsValid())
        {
            2 !== this.kSy.GetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.PawnPlayer) && this.kSy.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.PawnPlayer, 2);
            this.kSy.GetCollisionObjectType() !== ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel && this.kSy.SetCollisionObjectType(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel);
            2 === this.kSy.GetCollisionResponseToChannel(ElementalCasketDefine_1.coneTraceCollisionChannel) && this.kSy.SetCollisionResponseToChannel(ElementalCasketDefine_1.coneTraceCollisionChannel, 0), 1 !== this.kSy.GetCollisionEnabled() && this.kSy.SetCollisionEnabled(1);
            this.kSy.GetGenerateOverlapEvents() || this.kSy.SetGenerateOverlapEvents(!0);
            var t = [];
            l = ModelManager_1.ModelManager.ElementalCasketModel?.PlayerFieldSphere;
            l?.Enabled && t.push(l);
            let e = void 0;
            for (const r of this.GSy)
            {
                var i = r.GetSnapshot();
                i?.Enabled && (2 === i.ShapeType ? t.length < ElementalCasketDefine_1.MAX_SPHERE_COUNT && t.push(i) : 1 === i.ShapeType && (e = e || i))
            }
            this.NSy(t, e)
        }
    }
    NSy(t, e)
    {
        0 < t.length || void 0 !== e ? (this.Fky(), 0 !== this.rvi && EffectSystem_1.EffectSystem.IsValid(this.rvi) && EffectSystem_1.EffectSystem.SetEffectHidden(this.rvi, !1, "[SceneItemElementalFieldActorController.ApplyParams]")) : this.d8_();
        for (let e = 0; e < ElementalCasketDefine_1.MAX_SPHERE_COUNT; e++)
        {
            var l = t[e];
            l ? (this.Hky(ElementalCasketDefine_1.PARAM_SPHERE_ENABLE[e], 1); this.Hky(ElementalCasketDefine_1.PARAM_SPHERE_RADIUS[e], l.SphereRadius); this.jky(ElementalCasketDefine_1.PARAM_SPHERE_CENTER[e], l.Center.op_ToVector())) : this.Hky(ElementalCasketDefine_1.PARAM_SPHERE_ENABLE[e], 0)
        }
        e ? (this.Hky(ElementalCasketDefine_1.PARAM_CONE_ENABLE, 1); this.Hky(ElementalCasketDefine_1.PARAM_CONE_HALF_ANGLE, e.ConeHalfAngle); this.Hky(ElementalCasketDefine_1.PARAM_CONE_HEIGHT, e.ConeHeight); this.jky(ElementalCasketDefine_1.PARAM_CONE_APEX, e.Center.op_ToVector()); this.jky(ElementalCasketDefine_1.PARAM_CONE_AXIS, e.ConeAxis)) : this.Hky(ElementalCasketDefine_1.PARAM_CONE_ENABLE, 0)
    }
}(exports.SceneItemElementalFieldActorController = SceneItemElementalFieldActorController).Uky = new PriorityQueue_1.PriorityQueue((e, t) => e.wky - t.wky);
SceneItemElementalFieldActorController.Gky = !1;
//# sourceMappingURL=SceneItemElementalFieldActorController.js.map
