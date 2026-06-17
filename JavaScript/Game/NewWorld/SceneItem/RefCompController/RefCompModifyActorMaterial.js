"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RefCompModifyActorMaterial = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    RefCompControllerBase_1 = require("./RefCompControllerBase");
class RefCompModifyActorMaterial extends RefCompControllerBase_1.RefCompControllerBase {
    constructor() {
        super(...arguments), this.Type = 2, this.oMn = void 0, this.iMn = void 0, this.i3g = void 0, this.r3g =
            void 0, this.o3g = e => {
                if (this.i3g && 0 < this.i3g.size)
                    for (const t of this.i3g.values())
                        for (const a of t) {
                            var r;
                            a.TargetMaterialInstanceDynamic?.IsValid() && a.SplineComp?.IsValid() && (r =
                                RefCompModifyActorMaterial.GetSplineProgressValue(a.SplineComp, a
                                    .SplineProgressType), 0 < ModelManager_1.ModelManager.SundryModel
                                .GetModuleDebugLevel("RefCompModifyActorMaterial") && Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("SceneItem", 72,
                                    "[RefCompModifyActorMaterial:OnTick] 设置材质参数", [
                                        "TargetMaterialInstanceDynamic", a.TargetMaterialInstanceDynamic
                                        .GetName()
                                    ], ["SplineComponent", a.SplineComp.GetName()], ["MaterialParamName", a
                                        .MaterialParamName
                                    ], ["CustomTime", r], ["Delta", e]), a.TargetMaterialInstanceDynamic
                                .SetScalarParameterValue(a.MaterialParamName, r))
                        }
            }
    }
    get n3g() {
        return this.i3g || (this.i3g = new Map), this.i3g
    }
    OnEnd() {
        super.OnEnd(), this.i3g?.clear(), this.r3g && (TimerSystem_1.TimerSystem.Remove(this.r3g), this.r3g =
            void 0)
    }
    OnTick(e) {
        super.OnTick(e)
    }
    HandleActorMaterial(e) {
        switch (e.Config.Type) {
            case "ChangeMaterialData":
                this.mMn(e.Config.MaterialData, e.Config.ActorRefs);
                break;
            case "ChangeMPC":
                this.dMn(e.Config.MpcData)
        }
    }
    HandleModifyActorMaterialParamBySplineProgress(e) {
        switch (e.Config.Type) {
            case 0:
                return this.s3g(e.Config);
            case 1:
                return this.a3g(e.Config)
        }
        return !1
    }
    s3g(t, a = 0) {
        let e = void 0;
        switch (a) {
            case 0:
                e = Global_1.Global.BaseCharacter?.EntityId;
                break;
            case 1:
                var r = Global_1.Global.BaseCharacter?.CharacterActorComponent;
                r?.Valid && (e = r.Entity.CheckGetComponent(246)
                    ?.VehicleEntity?.Id)
        }
        if (!e) return !1;
        var o = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t.SplineEntityId, e, 1);
        for (const c of t.ActorRefs)
            if (StringUtils_1.StringUtils.IsBlank(c.MaterialParam)) Log_1.Log.CheckError() && Log_1.Log.Error(
                "SceneItem", 72, "[EnterModifyActorMaterialParamBySplineProgress] 材质参数为空", ["ActorRef", c
                    .ActorRef
                ], ["MaterialParam", c.MaterialParam]);
            else {
                var i = this.GetActorByActorRef(c.ActorRef, "[EnterModifyActorMaterialParamBySplineProgress]");
                if (i?.IsValid()) {
                    var s = i.GetComponentByClass(UE.MeshComponent.StaticClass());
                    if (s?.IsValid()) {
                        var n = s.GetMaterials();
                        for (let e = 0, r = n.Num(); e < r; e++) {
                            var l = n.Get(e);
                            l?.IsValid() ? (l = s.CreateDynamicMaterialInstance(e, l))
                                ?.IsValid() ? (s.SetMaterial(e, l), this.n3g.has(t.SplineEntityId) || this.n3g
                                    .set(t.SplineEntityId, []), this.n3g.get(t.SplineEntityId)
                                    .push({
                                        SplineProgressType: a,
                                        SplineComp: o,
                                        TargetMaterialInstanceDynamic: l,
                                        MaterialParamName: FNameUtil_1.FNameUtil.GetDynamicFName(c
                                            .MaterialParam)
                                    }), this.r3g || (this.r3g = TimerSystem_1.TimerSystem.Forever(this.o3g,
                                        TimerSystem_1.MIN_TIME))) : Log_1.Log.CheckError() && Log_1.Log.Error(
                                    "SceneItem", 72,
                                    "[EnterModifyActorMaterialParamBySplineProgress]创建DynamicMaterialInstance失败",
                                    ["ActorRef", c.ActorRef], ["MaterialIndex", e]) : Log_1.Log.CheckError() &&
                                Log_1.Log.Error("SceneItem", 72,
                                    "[EnterModifyActorMaterialParamBySplineProgress]无效Material", ["ActorRef", c
                                        .ActorRef
                                    ], ["MaterialIndex", e])
                        }
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 72,
                        "[EnterModifyActorMaterialParamBySplineProgress]无效MeshComponent", ["ActorRef", c
                            .ActorRef
                        ])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 72,
                    "[EnterModifyActorMaterialParamBySplineProgress]无效Actor", ["ActorRef", c.ActorRef])
            } return !0
    }
    a3g(e) {
        return this.i3g && this.i3g.delete(e.SplineEntityId) && this.r3g && 0 === this.i3g.size && (
            TimerSystem_1.TimerSystem.Remove(this.r3g), this.r3g = void 0), !1
    }
    static GetSplineProgressValue(e, r) {
        if (!e?.IsValid()) return 0;
        let t = void 0;
        switch (r) {
            case 0:
                t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
                break;
            case 1:
                var a = Global_1.Global.BaseCharacter?.CharacterActorComponent;
                a?.Valid && (a = a.Entity.CheckGetComponent(246)
                        ?.VehicleEntity)
                    ?.Valid && (t = a.CheckGetComponent(251)
                        ?.ActorLocationProxy)
        }
        var o, i;
        return t && (r = t.ToUeVector(), o = e.D_FindInputKeyClosestToWorldLocation(r), 0 < (i = ModelManager_1
                .ModelManager.SundryModel.GetModuleDebugLevel("RefCompModifyActorMaterial")) && (UE
                .KismetSystemLibrary.D_DrawDebugSphere(e, r, 50 * i, 16, ColorUtils_1.ColorUtils
                    .LinearGreen), r = e.D_GetLocationAtSplineInputKey(o, 1), UE.KismetSystemLibrary
                .D_DrawDebugSphere(e, r, 50 * i, 16, ColorUtils_1.ColorUtils.LinearRed)), r = e
            .GetDistanceAlongSplineAtSplineInputKey(o), 0 < (i = e.GetSplineLength())) ? r / i : 0
    }
    mMn(e, s) {
        e && "None" !== e ? s.length ? (this.iMn || (this.iMn = new Map), this.oMn || (this.oMn = new Map),
            ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.ItemMaterialControllerActorData_C, r => {
                if (r?.IsValid())
                    for (const o of s) {
                        var t = this.GetActorByActorRef(o, "[ReferenceComponent:ChangeMaterial]");
                        if (t?.IsValid()) {
                            if (!this.iMn.get(o.PathName)) {
                                this.iMn.set(o.PathName, !0);
                                var a = this.oMn.get(o.PathName);
                                if (a && a.length) {
                                    for (const i of a) ModelManager_1.ModelManager.RenderModuleModel
                                        .DisableActorData(i);
                                    a.length = 0, this.oMn.set(o.PathName, a)
                                }
                            }
                            a = ModelManager_1.ModelManager.RenderModuleModel.EnableActorData(r, t);
                            let e = this.oMn.get(o.PathName);
                            (e = e || new Array)
                            .push(a), this.oMn.set(o.PathName, e)
                        }
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7,
                        "此LevelEvent只能配置在SceneActorRefComponent中")
            })) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7,
            "[ReferenceComponent]目标actor未配置") : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7,
            "[ReferenceComponent]未配置对应MaterialData")
    }
    dMn(e) {
        e && "None" !== e ? ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.ItemMaterialControllerMPCData_C,
            e => {
                e?.IsValid() || Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7,
                        "此LevelEvent只能配置在SceneActorRefComponent中"), ModelManager_1.ModelManager
                    .RenderModuleModel.UpdateItemMaterialParameterCollection(e)
            }) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7,
            "[ReferenceComponent]未配置对应MPCData")
    }
    ResetActorMaterialClearMap() {
        this.iMn?.clear()
    }
}
exports.RefCompModifyActorMaterial = RefCompModifyActorMaterial;
//# sourceMappingURL=RefCompModifyActorMaterial.js.map
