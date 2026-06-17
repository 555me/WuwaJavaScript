"use strict";
var SceneItemExhibitComponent_1, __decorate = this && this.__decorate || function (e, t, i, o) {
    var s, n = arguments.length,
        r = n < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(s = e[h]) && (r = (n < 3 ? s(r) : 3 < n ? s(t, i, r) : s(t, i)) ||
            r);
    return 3 < n && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemExhibitComponent = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    ExhibitPhantomById_1 = require("../../../Core/Define/ConfigQuery/ExhibitPhantomById"),
    ExhibitWeaponTransformById_1 = require("../../../Core/Define/ConfigQuery/ExhibitWeaponTransformById"),
    WeaponSkinById_1 = require("../../../Core/Define/ConfigQuery/WeaponSkinById"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ModelUtil_1 = require("../../../Core/Utils/ModelUtil"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    MeshStreamDefine_1 = require("../../Module/MeshStream/MeshStreamDefine"),
    MeshStreamTaskContext_1 = require("../../Module/MeshStream/MeshStreamTaskContext"),
    UiModelResourcesManager_1 = require("../../Module/UiComponent/UiModelResourcesManager"),
    EXHIBIT_ACTOR_REFERENCE_KEY = "Model";
let SceneItemExhibitComponent = SceneItemExhibitComponent_1 = class SceneItemExhibitComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.ActorComp = void 0, this.CreatureDataComp = void 0, this.StateComponent =
                void 0, this.ExhibitData = void 0, this.olg = void 0, this.j7l = UiModelResourcesManager_1
                .UiModelResourcesManager.InvalidValue, this.qpd = MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID,
                this.nlg = UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue, this.BDg =
                UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue, this.CharRenderingComponent =
                void 0, this.SkeletonComponentList = [], this.Uwg = !1, this.nBr = 0, this.hwe = Rotator_1.Rotator
                .Create(), this.tat = StringUtils_1.EMPTY_STRING, this.j$o = Transform_1.Transform.Create(), this
                .v2g = 0, this.wAm = () => {
                    this.slg()
                }
        }
        OnInitData(e) {
            e = e.GetParam(SceneItemExhibitComponent_1)[0];
            return this.ExhibitData = e, this.ExhibitData || Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem",
                58, "SceneItemExhibitComponent ExhibitData is undefined"), !0
        }
        OnStart() {
            return this.ActorComp = this.Entity.GetComponent(218), this.CreatureDataComp = this.Entity.GetComponent(
                0), this.StateComponent = this.Entity.GetComponent(147), !0
        }
        OnActivate() {
            EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .OnSceneInteractionShowCompleted, this.wAm)
        }
        slg() {
            var e, t, i = (this.ActorComp?.GetInteractionMainActor())
                .GetActorByKey(EXHIBIT_ACTOR_REFERENCE_KEY);
            i ? (void 0 !== (e = this.ExhibitData.ExhibitConfig.ActiveEffect) && (this.tat = e.Path, t = Vector_1
                        .Vector.Create(e.Offset.X ?? 0, e.Offset.Y ?? 0, e.Offset.Z ?? 0), this.j$o.SetLocation(this
                            .ActorComp.Owner.D_K2_GetActorLocation()), this.j$o.GetLocation()
                        .Addition(t, this.j$o.GetLocation()), this.j$o.SetScale3D(Vector_1.Vector.Create(e.Scale, e
                            .Scale, e.Scale))), i.SetActorTickEnabled(!0), i.PrimaryActorTick.bCanEverTick = !0,
                    this.olg = i, this.CreatureDataComp.ExhibitionItemId <= 0 ? this.HideSkeletalMeshComponent() :
                    this.RefreshSkeletalMeshComponent(this.CreatureDataComp.ExhibitionItemId, !0)) : Log_1.Log
                .CheckError() && Log_1.Log.Error("SceneItem", 58,
                    "SceneItemExhibitComponent exhibitActor is undefined")
        }
        OnTick(e) {
            this.olg && this.Uwg && 0 !== this.nBr && (e = this.nBr * e, this.hwe.Yaw = e, this.olg
                .K2_AddActorLocalRotation(this.hwe.ToUeRotator(), !1, void 0, !1))
        }
        OnDeactivate() {
            EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                .OnSceneInteractionShowCompleted, this.wAm)
        }
        OnEnd() {
            return this.ulg(), this.Bwr(this.SkeletonComponentList, this.olg), this.CharRenderingComponent
                ?.K2_DestroyComponent(this.olg), this.y2g(), !0
        }
        y2g() {
            EffectSystem_1.EffectSystem.IsValid(this.v2g) && (EffectSystem_1.EffectSystem.StopEffectById(this.v2g,
                    "SceneItemExhibitComponent", !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 58,
                    "SceneItemExhibitComponent ReleaseEffect EffectHandleId", ["EffectHandleId", this.v2g]),
                this.v2g = 0)
        }
        RefreshSkeletalMeshComponent(e, t = !1) {
            !this.ExhibitData || this.CreatureDataComp.ExhibitionItemId === e && !t || (this
                .CharRenderingComponent || (this.CharRenderingComponent = this.Rwr()), this.CreatureDataComp
                .ExhibitionItemId = e, this.y2g(), "Weapon" === this.ExhibitData.ExhibitConfig.Type ? this.alg(
                    e) : "Phantom" === this.ExhibitData.ExhibitConfig.Type && (this.hlg(e), this
                    .SetExhibitShowEffect(!0)))
        }
        HideSkeletalMeshComponent() {
            if ("Phantom" === this.ExhibitData.ExhibitConfig.Type && this.SetExhibitShowEffect(!1), this
                .CreatureDataComp.ExhibitionItemId = 0, this.Uwg = !1, this.Zht(), this.ulg(), 0 !== this
                .SkeletonComponentList.length)
                for (const e of this.SkeletonComponentList) e.SetHiddenInGame(!0)
        }
        Rwr() {
            var e = this.olg.AddComponentByClass(UE.CharRenderingComponent_C.StaticClass(), !1, MathUtils_1
                .MathUtils.DefaultTransform, !1);
            return e.Init(3), e.SetComponentTickEnabled(!0), Info_1.Info.IsPlayInEditor && UE.LGUIBPLibrary
                .AddInstanceComponent(this.olg, e), e
        }
        alg(t) {
            this.Uwg = !1;
            var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(t);
            let i = [],
                o = [];
            if (2 === e) {
                var s = ConfigManager_1.ConfigManager.InventoryConfig.GetWeaponItemConfig(t);
                if (!s) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58,
                    "WeaponConfig is undefined", ["id", t]));
                i = s.Models, o = s.StandAnim
            } else {
                if (10 !== e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58,
                    "Invalid ItemType", ["id", t], ["itemType", e]));
                s = WeaponSkinById_1.configWeaponSkinById.GetConfig(t);
                if (!s) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58,
                    "WeaponSkinConfig is undefined", ["id", t]));
                i = s.Models, o = s.StandAnim
            }
            this.olg.SetActorHiddenInGame(!0), this.CharRenderingComponent?.ResetAllRenderingState(), this.Zht(),
                this.ulg(), i.length <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58,
                    "ModelIdList is empty", ["id", t]) : o.length <= 0 ? this.llg(i, () => {
                    this.olg.SetActorHiddenInGame(!1), this.nlg = UiModelResourcesManager_1
                        .UiModelResourcesManager.InvalidValue, this.j7l = UiModelResourcesManager_1
                        .UiModelResourcesManager.InvalidValue, this.qpd = MeshStreamDefine_1
                        .INVALID_MESH_STREAM_TASK_ID, this._lg(t, [])
                }) : this.kDg(o, e => {
                    this.llg(i, () => {
                        this.olg.SetActorHiddenInGame(!1), this.olg.K2_SetActorRotation(Rotator_1
                                .Rotator.ZeroRotator, !1), this.nlg = UiModelResourcesManager_1
                            .UiModelResourcesManager.InvalidValue, this.j7l = UiModelResourcesManager_1
                            .UiModelResourcesManager.InvalidValue, this.qpd = MeshStreamDefine_1
                            .INVALID_MESH_STREAM_TASK_ID, this._lg(t, e)
                    })
                })
        }
        kDg(t, i) {
            const o = [];
            t.length <= 0 && i(o), this.qDg(t[0], e => {
                o[0] = e, t.length === o.length && i(o)
            }), 1 < t.length && this.ODg(t[1], e => {
                o[1] = e, t.length === o.length && i(o)
            })
        }
        _lg(e, t) {
            if (0 !== this.SkeletonComponentList.length) {
                var i = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(e),
                    i = ExhibitWeaponTransformById_1.configExhibitWeaponTransformById.GetConfig(i.TransformId),
                    o = this.xdg(i, 1 < this.SkeletonComponentList.length);
                if (o.length !== this.SkeletonComponentList.length) Log_1.Log.CheckError() && Log_1.Log.Error(
                    "SceneItem", 58,
                    "WeaponLoadComplete transformList length not equal SkeletonComponentList length", ["itemId",
                        e
                    ]);
                else {
                    for (var [s, n] of this.SkeletonComponentList.entries()) n.K2_SetRelativeTransform(o[s]
                            .ToUeTransformOld(), !1, void 0, !1), n.SetAnimationMode(1), t.length > s && n
                        .PlayAnimation(t[s], !0);
                    this.Uwg = !0, this.nBr = i.RotateTime ? MathCommon_1.MathCommon.RoundAngle / i.RotateTime : 0
                }
            }
        }
        hlg(e) {
            if (this.ExhibitData) {
                this.olg.SetActorHiddenInGame(!0);
                const t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(e);
                this.Zht(), this.ulg(), this.qDg(t.StandAnim, e => {
                    this.llg([t.MeshId], () => {
                        this.olg.SetActorHiddenInGame(!1), this.nlg = UiModelResourcesManager_1
                            .UiModelResourcesManager.InvalidValue, this.j7l =
                            UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue, this
                            .qpd = MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID, this.dlg(e)
                    })
                })
            }
        }
        dlg(e) {
            var t, i;
            0 !== this.SkeletonComponentList.length && (t = this.SkeletonComponentList[0], i = this.S2g(this
                .CreatureDataComp.ExhibitionItemId), t.K2_SetRelativeTransform(i.ToUeTransformOld(), !1,
                void 0, !1), t.SetAnimationMode(1), t.PlayAnimation(e, !0))
        }
        llg(e, a) {
            const _ = [];
            for (const i of e) {
                var t = ModelUtil_1.ModelUtil.GetModelConfig(i)
                    .网格体.ToAssetPathName();
                !t || StringUtils_1.StringUtils.IsEmpty(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem",
                    58, "SceneItemExhibitComponent meshPath is empty", ["modelId", i]) : _.push(t)
            }
            this.ulg(), this.j7l = UiModelResourcesManager_1.UiModelResourcesManager.LoadUiModelResources(_, (e,
                t) => {
                    var i = [];
                    for (const r of _) {
                        var o = t?.get(r);
                        o ? i.push(o) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58,
                            "SceneItemExhibitComponent LoadUiModelResources mesh is undefined", ["meshPath",
                                r
                            ])
                    }
                    this.mlg(), this.Bwr(this.SkeletonComponentList, this.olg), this.flg(this.olg, i);
                    var s = new MeshStreamTaskContext_1.MeshStreamTaskContext,
                        n = UE.NewArray(UE.SkeletalMesh);
                    for (const h of i) n.Add(h);
                    s.SkeletalMeshes = n, s.OnTaskFinish = a, this.qpd = ControllerHolder_1.ControllerHolder
                        .MeshStreamController.AddMeshStreamTask(s)
                })
        }
        flg(e, t) {
            for (const o of t) {
                var i = e.AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils
                    .DefaultTransform, !1);
                i.SetSkeletalMesh(o), i.bConsiderAllBodiesForBounds = !0, i.KuroMaterialControllerUpdateGroupMode =
                    1, i.SetHiddenInGame(!1), i.SetComponentTickEnabled(!0), this.Bdg(i), Info_1.Info
                    .IsPlayInEditor && UE.LGUIBPLibrary.AddInstanceComponent(e, i), this.SkeletonComponentList.push(
                        i)
            }
        }
        Bdg(e) {
            "Weapon" === this.ExhibitData.ExhibitConfig.Type ? this.CharRenderingComponent.AddComponent(
                    "WeaponCase0", e) : "Phantom" === this.ExhibitData.ExhibitConfig.Type && this
                .CharRenderingComponent.AddComponent("CharacterMesh0", e)
        }
        Bwr(e, t) {
            e.forEach(e => {
                e.K2_DestroyComponent(t), Info_1.Info.IsPlayInEditor && UE.LGUIBPLibrary
                    .RemoveInstanceComponent(t, e)
            }), e.length = 0
        }
        ulg() {
            this.nlg !== UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue && (ResourceSystem_1
                    .ResourceSystem.CancelAsyncLoad(this.nlg), this.nlg = UiModelResourcesManager_1
                    .UiModelResourcesManager.InvalidValue), this.BDg !== UiModelResourcesManager_1
                .UiModelResourcesManager.InvalidValue && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.BDg),
                    this.BDg = UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue), this.j7l !==
                UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue && (UiModelResourcesManager_1
                    .UiModelResourcesManager.CancelUiModelResourceLoad(this.j7l), this.j7l =
                    UiModelResourcesManager_1.UiModelResourcesManager.InvalidValue), this.mlg()
        }
        Zht() {
            for (const e of this.SkeletonComponentList) e.Stop()
        }
        mlg() {
            this.qpd !== MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID && (ControllerHolder_1.ControllerHolder
                .MeshStreamController.RemoveMeshStreamTask(this.qpd), this.qpd = MeshStreamDefine_1
                .INVALID_MESH_STREAM_TASK_ID)
        }
        qDg(t, i) {
            this.nlg = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.AnimationAsset, e => {
                e ? i(e) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58,
                    "SceneItemExhibitComponent LoadAnimByModelId animAsset is undefined", ["standAnim",
                        t
                    ])
            }, 100, "Ui.PhantomUi")
        }
        ODg(t, i) {
            this.BDg = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.AnimationAsset, e => {
                e ? i(e) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58,
                    "SceneItemExhibitComponent LoadSecondAnimByModelId animAsset is undefined", [
                        "secondAnim", t
                    ])
            }, 100, "Ui.PhantomUi")
        }
        xdg(e, t) {
            var i = [],
                o = Vector_1.Vector.Create(e.Location.X, e.Location.Y, e.Location.Z),
                s = Rotator_1.Rotator.Create(e.Rotation.Y, e.Rotation.Z, e.Rotation.X),
                n = Vector_1.Vector.Create(e.Size, e.Size, e.Size),
                s = Transform_1.Transform.Create(s.Quaternion(), o, n);
            return i.push(s), t && (o = Vector_1.Vector.Create(e.ScabbardOffset.X, e.ScabbardOffset.Y, e
                .ScabbardOffset.Z), s = Rotator_1.Rotator.Create(e.ScabbardRotationOffset.Y, e
                .ScabbardRotationOffset.Z, e.ScabbardRotationOffset.X), t = Transform_1.Transform.Create(s
                .Quaternion(), o, n), i.push(t)), i
        }
        S2g(e) {
            var e = ConfigManager_1.ConfigManager.InventoryConfig.GetPhantomItemConfig(e),
                e = ExhibitPhantomById_1.configExhibitPhantomById.GetConfig(e.MonsterId),
                t = Vector_1.Vector.Create(e.Location[0], e.Location[1], e.Location[2]),
                i = Rotator_1.Rotator.Create(e.Rotator[0], e.Rotator[1], e.Rotator[2]),
                e = Vector_1.Vector.Create(e.Zoom[0], e.Zoom[1], e.Zoom[2]);
            return Transform_1.Transform.Create(i.Quaternion(), t, e)
        }
        SetExhibitShowEffect(e) {
            e ? EffectSystem_1.EffectSystem.IsValid(this.v2g) || this.tat && (this.v2g = EffectSystem_1.EffectSystem
                    .SpawnEffect(this.ActorComp.Owner, this.j$o.ToUeTransform(), this.tat,
                        "SceneItemExhibitComponent"), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 58,
                    "SceneItemExhibitComponent SetExhibitShowEffect EffectHandleId", ["EffectHandleId", this.v2g]) :
                this.y2g()
        }
        GetExhibitConfig() {
            if (this.ExhibitData) return this.ExhibitData.ExhibitConfig
        }
        GetItemId() {
            return this.CreatureDataComp.ExhibitionItemId
        }
    };
SceneItemExhibitComponent = SceneItemExhibitComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(357)],
    SceneItemExhibitComponent), exports.SceneItemExhibitComponent = SceneItemExhibitComponent;
//# sourceMappingURL=SceneItemExhibitComponent.js.map
