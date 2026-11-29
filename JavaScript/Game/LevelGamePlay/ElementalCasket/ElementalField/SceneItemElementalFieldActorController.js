"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemElementalFieldActorController = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ElementalCasketDefine_1 = require("../ElementalCasketDefine");
class SceneItemElementalFieldActorController
{
    constructor(e, t)
    {
        this.rwy = "";
        this.owy = [];
        this.nwy = void 0;
        this.swy = new Set;
        this.phE = !1;
        this.awy = e =>
        {
            this.owy.includes(e) && this.TrySubscribeAll()
        };
        this.hwy = e =>
        {
            this.bl()
        };
        this.rwy = e;
        this.owy = t.slice(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneItemElementalFieldReady; this.awy)
    }
    OnActorReady(e)
    {
        e = e.GetComponentByClass(UE.StaticMeshComponent.StaticClass());
        e?.IsValid() ? (this.nwy = e; this.nwy.SetCollisionProfileName(FNameUtil_1.FNameUtil.GetDynamicFName("Custom")); this.vhE(); this.TrySubscribeAll()) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController]Actor缺少StaticMeshComponent", ["actorKey";
this.rwy])
    }
    vhE()
    {
        this.phE = !1;
        this.yhE(!1), ControllerHolder_1.ControllerHolder.ElementalFieldCameraBlockController.RegisterTarget(this)
    }
    ApplyCameraBlock(e)
    {
        return this.phE === e ? this.nwy?.IsValid() ?? !1 : !!this.yhE(e) && (this.phE = e, !0)
    }
    yhE(e)
    {
        return !!this.nwy?.IsValid() && (this.nwy.SetCollisionResponseToChannel(ElementalCasketDefine_1.elementalFieldCameraBlockChannel, e ? 2 : 0), !0)
    }
    TrySubscribeAll()
    {
        ModelManager_1.ModelManager.ElementalCasketModel.ElementalFieldAllControllers.add(this);
        for (const t of this.owy)
        {
            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t)?.Entity;
            e && ((e = e.CheckGetComponent(386)) ? this.swy.has(e) || (this.swy.add(e), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSceneItemElementalFieldSnapshotChange; this.hwy)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController]Entity缺少SceneItemElementalFieldComponent", ["pbDataId", t]))
        }
        this.bl()
    }
    lwy()
    {
        for (const e of this.swy) EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnSceneItemElementalFieldSnapshotChange; this.hwy);
        this.swy.clear()
    }
    Destroy()
    {
        ModelManager_1.ModelManager.ElementalCasketModel.ElementalFieldAllControllers.delete(this), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemElementalFieldReady; this.awy);
        this.lwy(), ControllerHolder_1.ControllerHolder.ElementalFieldCameraBlockController.UnregisterTarget(this);
        this.phE = !1;
        this.nwy = void 0
    }
    H4y(e, t)
    {
        return !!this.nwy?.IsValid() || (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController]MeshComponent无效", ["actorKey";
this.rwy], ["paramName", e], ["value", t]), !1)
    }
    j4y(e, t)
    {
        this.H4y(e, t) && (e = FNameUtil_1.FNameUtil.GetDynamicFName(e); this.nwy.SetScalarParameterValueOnMaterials(e, t))
    }
    $4y(e, t)
    {
        this.H4y(e, t) && (e = FNameUtil_1.FNameUtil.GetDynamicFName(e); this.nwy.SetVectorParameterValueOnMaterials(e, t))
    }
    bl()
    {
        if (this.nwy?.IsValid())
        {
            2 !== this.nwy.GetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.PawnPlayer) && this.nwy.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.PawnPlayer, 2);
            this.nwy.GetCollisionObjectType() !== ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel && this.nwy.SetCollisionObjectType(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel);
            2 === this.nwy.GetCollisionResponseToChannel(ElementalCasketDefine_1.coneTraceCollisionChannel) && this.nwy.SetCollisionResponseToChannel(ElementalCasketDefine_1.coneTraceCollisionChannel, 0), 1 !== this.nwy.GetCollisionEnabled() && this.nwy.SetCollisionEnabled(1);
            this.nwy.GetGenerateOverlapEvents() || this.nwy.SetGenerateOverlapEvents(!0);
            var t = [];
            let e = void 0;
            for (const s of this.swy)
            {
                var i = s.GetSnapshot();
                i?.Enabled && (2 === i.ShapeType ? t.length < ElementalCasketDefine_1.MAX_SPHERE_COUNT && t.push(i) : 1 === i.ShapeType && (e = e || i))
            }
            this._wy(t, e)
        }
    }
    _wy(t, e)
    {
        for (let e = 0; e < ElementalCasketDefine_1.MAX_SPHERE_COUNT; e++)
        {
            var i = t[e];
            i ? (this.j4y(ElementalCasketDefine_1.PARAM_SPHERE_ENABLE[e], 1); this.j4y(ElementalCasketDefine_1.PARAM_SPHERE_RADIUS[e], i.SphereRadius); this.$4y(ElementalCasketDefine_1.PARAM_SPHERE_CENTER[e], i.Center.op_ToVector())) : this.j4y(ElementalCasketDefine_1.PARAM_SPHERE_ENABLE[e], 0)
        }
        e ? (this.j4y(ElementalCasketDefine_1.PARAM_CONE_ENABLE, 1); this.j4y(ElementalCasketDefine_1.PARAM_CONE_HALF_ANGLE, e.ConeHalfAngle); this.j4y(ElementalCasketDefine_1.PARAM_CONE_HEIGHT, e.ConeHeight); this.$4y(ElementalCasketDefine_1.PARAM_CONE_APEX, e.Center.op_ToVector()); this.$4y(ElementalCasketDefine_1.PARAM_CONE_AXIS, e.ConeAxis)) : this.j4y(ElementalCasketDefine_1.PARAM_CONE_ENABLE, 0)
    }
}
exports.SceneItemElementalFieldActorController = SceneItemElementalFieldActorController;
//# sourceMappingURL=SceneItemElementalFieldActorController.js.map
