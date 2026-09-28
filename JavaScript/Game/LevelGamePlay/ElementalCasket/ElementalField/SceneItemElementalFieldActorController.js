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
        this.xSy = "";
        this.BSy = [];
        this.kSy = void 0;
        this.GSy = new Set;
        this.UTM = !1;
        this.qSy = e =>
        {
            this.BSy.includes(e) && this.TrySubscribeAll()
        };
        this.OSy = e =>
        {
            this.bl()
        };
        this.xSy = e;
        this.BSy = t.slice(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneItemElementalFieldReady; this.qSy)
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
        this.FSy(), ControllerHolder_1.ControllerHolder.ElementalFieldCameraBlockController.UnregisterTarget(this);
        this.UTM = !1;
        this.kSy = void 0
    }
    Vky(e, t)
    {
        return !!this.kSy?.IsValid() || (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldActorController]MeshComponent无效", ["actorKey";
this.xSy], ["paramName", e], ["value", t]), !1)
    }
    Hky(e, t)
    {
        this.Vky(e, t) && (e = FNameUtil_1.FNameUtil.GetDynamicFName(e); this.kSy.SetScalarParameterValueOnMaterials(e, t))
    }
    jky(e, t)
    {
        this.Vky(e, t) && (e = FNameUtil_1.FNameUtil.GetDynamicFName(e); this.kSy.SetVectorParameterValueOnMaterials(e, t))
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
            let e = void 0;
            for (const s of this.GSy)
            {
                var i = s.GetSnapshot();
                i?.Enabled && (2 === i.ShapeType ? t.length < ElementalCasketDefine_1.MAX_SPHERE_COUNT && t.push(i) : 1 === i.ShapeType && (e = e || i))
            }
            this.NSy(t, e)
        }
    }
    NSy(t, e)
    {
        for (let e = 0; e < ElementalCasketDefine_1.MAX_SPHERE_COUNT; e++)
        {
            var i = t[e];
            i ? (this.Hky(ElementalCasketDefine_1.PARAM_SPHERE_ENABLE[e], 1); this.Hky(ElementalCasketDefine_1.PARAM_SPHERE_RADIUS[e], i.SphereRadius); this.jky(ElementalCasketDefine_1.PARAM_SPHERE_CENTER[e], i.Center.op_ToVector())) : this.Hky(ElementalCasketDefine_1.PARAM_SPHERE_ENABLE[e], 0)
        }
        e ? (this.Hky(ElementalCasketDefine_1.PARAM_CONE_ENABLE, 1); this.Hky(ElementalCasketDefine_1.PARAM_CONE_HALF_ANGLE, e.ConeHalfAngle); this.Hky(ElementalCasketDefine_1.PARAM_CONE_HEIGHT, e.ConeHeight); this.jky(ElementalCasketDefine_1.PARAM_CONE_APEX, e.Center.op_ToVector()); this.jky(ElementalCasketDefine_1.PARAM_CONE_AXIS, e.ConeAxis)) : this.Hky(ElementalCasketDefine_1.PARAM_CONE_ENABLE, 0)
    }
}
exports.SceneItemElementalFieldActorController = SceneItemElementalFieldActorController;
//# sourceMappingURL=SceneItemElementalFieldActorController.js.map
