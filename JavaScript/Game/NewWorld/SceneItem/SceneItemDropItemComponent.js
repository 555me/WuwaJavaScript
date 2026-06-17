"use strict";
var SceneItemDropItemComponent_1, __decorate = this && this.__decorate || function (t, e, i, o) {
    var a, r = arguments.length,
        n = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, o);
    else
        for (var s = t.length - 1; 0 <= s; s--)(a = t[s]) && (n = (r < 3 ? a(n) : 3 < r ? a(e, i, n) : a(e, i)) ||
            n);
    return 3 < r && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemDropItemComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    LevelGameplayActionsDefine_1 = require("../../LevelGamePlay/LevelGameplayActionsDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RewardController_1 = require("../../Module/Reward/RewardController"),
    ComponentForceTickController_1 = require("../../World/Controller/ComponentForceTickController"),
    FIX_SPAWN_TRACE_HEIGHT = -60,
    PROFILE_KEY = "SceneItemDropItemComponent_FixBornLocation",
    LINEARDAMPING = 0,
    ANGULARDAMPING = 0,
    CHECK_WATER_OFFSET_Z = 10,
    COLLISION_PROFILE_NAME = new UE.FName("DropItem"),
    PICKUP_AUDIO_EVENT_NAME = "play_ui_fb_pickup",
    PHYSICAL_MATERIAL_PATH = "/Game/Aki/Scene/PhysMaterial/PM_DropItem.PM_DropItem",
    PARABOLIC_EFFECT = "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_Xingxing_001.DA_Fx_Xingxing_001",
    BORN_EFFECTS = ["/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Diaoluo_001.DA_Fx_UI_Sence_Diaoluo_001",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Diaoluo_002.DA_Fx_UI_Sence_Diaoluo_002",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Diaoluo_003.DA_Fx_UI_Sence_Diaoluo_003",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Diaoluo_004.DA_Fx_UI_Sence_Diaoluo_004",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Diaoluo_005.DA_Fx_UI_Sence_Diaoluo_005"
    ],
    TRAIL_EFFECTS = ["/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Trail_001.DA_Fx_UI_Sence_Trail_001",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Trail_002.DA_Fx_UI_Sence_Trail_002",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Trail_003.DA_Fx_UI_Sence_Trail_003",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Trail_004.DA_Fx_UI_Sence_Trail_004",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Trail_005.DA_Fx_UI_Sence_Trail_005"
    ],
    DESTROY_EFFECTS = [
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Xiaosan_001.DA_Fx_UI_Sence_Xiaosan_001",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Xiaosan_002.DA_Fx_UI_Sence_Xiaosan_002",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Xiaosan_003.DA_Fx_UI_Sence_Xiaosan_003",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Xiaosan_004.DA_Fx_UI_Sence_Xiaosan_004",
        "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_UI_Sence_Xiaosan_005.DA_Fx_UI_Sence_Xiaosan_005"
    ];
class DropItemData {
    constructor() {
        this.ItemType = 0, this.ConfigId = 0, this.Config = void 0, this.ItemCount = 0, this.ShowPlanId = 0, this
            .AdsorptionType = void 0, this.StartSpeed = -0, this.RotationProtectTime = -0, this.AdsorptionTime = 0,
            this.AdsorptionProtectTime = .2, this.DropState = 0, this.MeshIsInited = !1, this.DropFinished = !1,
            this.BornEffectPath = "", this.TailEffectPath = "", this.DestroyEffectPath = ""
    }
}
let SceneItemDropItemComponent = SceneItemDropItemComponent_1 =
    class SceneItemDropItemComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.Ovr = void 0, this.Hte = void 0, this.Jdn = !1, this.zdn = !1, this.Zdn = 0,
                this.fGt = void 0, this.eCn = void 0, this.tCn = void 0, this.iCn = void 0, this.oCn = Vector_1
                .Vector.Create(), this.KHr = t => {
                    this.fGt && !this.fGt.DropFinished && this.fGt.MeshIsInited && (t = t / CommonDefine_1
                        .MILLIONSECOND_PER_SECOND, this.CheckDropRotation(t), this.rCn(t))
                }, this.nCn = () => {
                    0 <= this.Hte.StaticMesh.GetComponentVelocity()
                        .Z || (this.fGt.DropState = 1, this.oCn.DeepCopy(this.Hte.ActorLocationProxy), this.Hte
                            .StaticMesh.SetNotifyRigidBodyCollision(!1))
                }, this.sCn = () => {
                    var t = this.Hte.StaticMesh.GetComponentVelocity(),
                        e = ConfigManager_1.ConfigManager.RewardConfig.GetFallToGroundSpeed();
                    !this.aCn() && (this.oCn.DeepCopy(this.Hte.ActorLocationProxy), t.Size() >= Math.pow(e, 2)) || (
                        this.Hte.StaticMesh.SetSimulatePhysics(!1), this.Hte.StaticMesh.SetUseCCD(!1),
                        EffectSystem_1.EffectSystem.IsValid(this.Zdn) && EffectSystem_1.EffectSystem
                        .StopEffectById(this.Zdn, "[SceneItemDropItemComponent.DownProcess]", !0), this.Zdn =
                        EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, this.Hte
                            .ActorTransform, this.fGt.BornEffectPath,
                            "[SceneItemDropItemComponent.DownProcess]", new EffectContext_1.EffectContext(this
                                .Entity.Id)), EffectSystem_1.EffectSystem.IsValid(this.Zdn) && EffectSystem_1
                        .EffectSystem.GetEffectActor(this.Zdn)
                        ?.K2_AttachToComponent(this.Hte.StaticMesh, FNameUtil_1.FNameUtil.EMPTY, 2, 1, 0, !0),
                        this.fGt.DropState = 2)
                }, this.hCn = t => {
                    0 === this.fGt.AdsorptionType ? this.fGt.DropState = 4 : (this.fGt.AdsorptionProtectTime -= t,
                        0 < this.fGt.AdsorptionProtectTime || (this.lCn(), this.fGt.DropState = 3))
                }, this._Cn = t => {
                    this.fGt.AdsorptionTime += t;
                    var e, i, o = ConfigManager_1.ConfigManager.RewardConfig.GetMaxAdsorption();
                    this.fGt.AdsorptionTime > o ? this.uCn() : (o = Global_1.Global.BaseCharacter) && (e =
                        SceneItemDropItemComponent_1.cz, (i = MathUtils_1.MathUtils.CommonTempVector)
                        .FromUeVector(o.CharacterActorComponent.ActorLocationProxy), i.Subtraction(this.Hte
                            .ActorLocationProxy, e), o = e.SizeSquared(), i = ConfigManager_1.ConfigManager
                        .RewardConfig.GetPickUpInBagRange(), o < Math.pow(i, 2) ? this.uCn() : o > Math.pow(this
                            .fGt.StartSpeed * t, 2) && (e.Normalize(), e.MultiplyEqual(this.fGt.StartSpeed * t),
                            e.AdditionEqual(this.Hte.ActorLocationProxy), this.Hte.StaticMesh
                            .D_K2_SetWorldLocation(e.ToUeVector(), !1, void 0, !1), i = ConfigManager_1
                            .ConfigManager.RewardConfig.GetDropItemAcceleration(), this.fGt.StartSpeed = this
                            .fGt.StartSpeed + i))
                }, this.cCn = () => {
                    var t, e, i = Global_1.Global.BaseCharacter;
                    i && (t = SceneItemDropItemComponent_1.cz, (e = MathUtils_1.MathUtils.CommonTempVector)
                        .FromUeVector(i.CharacterActorComponent.ActorLocationProxy), e.Subtraction(this.Hte
                            .ActorLocationProxy, t), i = ConfigManager_1.ConfigManager.RewardConfig
                        .GetDropItemPickUpRange(), t.SizeSquared() > Math.pow(i, 2)) && this.uCn()
                }, this.iXm = () => {
                    this.FixBornLocation()
                }
        }
        get DropItemConfig() {
            return this.fGt
        }
        OnClear() {
            return EffectSystem_1.EffectSystem.IsValid(this.Zdn) && (EffectSystem_1.EffectSystem.StopEffectById(this
                .Zdn, "[SceneItemDropItemComponent.OnClear]", !0), this.Zdn = 0), this.iCn && (TimerSystem_1
                .TimerSystem.Remove(this.iCn), this.iCn = void 0), this.tCn && (EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.DropItemStarted, this.tCn) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.DropItemStarted, this.tCn), this.tCn = void 0), !0
        }
        OnInitData() {
            this.Ovr = this.Entity.GetComponent(0);
            var t = this.Ovr.ComponentDataMap.get("Mys");
            return !!t && (this.pie(t.Mys), !!this.fGt) && (this.mCn(t.Mys) && (this.Jdn = !0), !0)
        }
        OnStart() {
            return this.Hte = this.Entity.GetComponent(218), this.InitDropStateFunction(), !0
        }
        OnActivate() {
            this.zdn = 17 !== this.fGt?.ItemType, this.Jdn && (this.dCn(), this.Hte?.Owner?.SetActorHiddenInGame(!
                    1)), this.zdn && !Info_1.Info.EnableForceTick && this.Active && ComponentForceTickController_1
                .ComponentForceTickController.RegisterTick(this, this.KHr), EventSystem_1.EventSystem
                .OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.iXm)
        }
        OnEnable() {
            this.zdn && !Info_1.Info.EnableForceTick && this.Entity?.IsInit && ComponentForceTickController_1
                .ComponentForceTickController.RegisterTick(this, this.KHr)
        }
        OnDisable(t) {
            this.zdn && !Info_1.Info.EnableForceTick && ComponentForceTickController_1.ComponentForceTickController
                .UnregisterTick(this)
        }
        OnEnd() {
            return this.zdn && !Info_1.Info.EnableForceTick && ComponentForceTickController_1
                .ComponentForceTickController.UnregisterTick(this), !0
        }
        pie(t) {
            var e = t.L8n,
                i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
            if (i) {
                var o = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e);
                if (17 === o || i.Mesh) {
                    this.fGt = new DropItemData, this.fGt.ItemType = o, this.fGt.ConfigId = e, this.fGt.Config = i,
                        this.fGt.ItemCount = t.n9n, this.fGt.ShowPlanId = t.W9n;
                    var a = ConfigManager_1.ConfigManager.RewardConfig,
                        t = a.GetDropShowPlan(t.W9n);
                    switch (this.fGt.AdsorptionType = t?.Adsorption, this.fGt.StartSpeed = a.GetSpeed(), this.fGt
                        .RotationProtectTime = a.GetDropRotationProtectTime(), o) {
                        case 13:
                            var r = ConfigManager_1.ConfigManager.DangoAbyssConfig.GetAbyssQualityById(i.QualityId);
                            this.fGt.BornEffectPath = r.AbyssSpecialEffects, this.fGt.TailEffectPath = r
                                .AbyssTailEffects, this.fGt.DestroyEffectPath = r.AbyssDissipateEffects;
                            break;
                        case 17:
                            r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryQuality(i.QualityId);
                            this.fGt.BornEffectPath = r.SpecialEffects;
                            break;
                        default:
                            r = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(i.QualityId)
                                .Id - 1;
                            this.fGt.BornEffectPath = BORN_EFFECTS[r], this.fGt.TailEffectPath = TRAIL_EFFECTS[r],
                                this.fGt.DestroyEffectPath = DESTROY_EFFECTS[r]
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 10, "掉落配置查询Mesh字段配置为空", ["道具id", e])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 10, "掉落配置查询数据为空", ["道具id", e])
        }
        mCn(t) {
            if (17 !== this.fGt?.ItemType) {
                if (!t.A5n) return !0;
                t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.A5n);
                if (!t) return !0;
                if (t.Entity.GetComponent(0)
                    .GetEntityType() !== Protocol_1.Aki.Protocol.kks.Proto_Monster) return !0;
                var e = CommonParamById_1.configCommonParamById.GetFloatConfig("drop_item_show_time");
                e && (this.iCn = TimerSystem_1.TimerSystem.Delay(() => {
                    this.iCn = void 0, this.CCn()
                }, e * CommonDefine_1.MILLIONSECOND_PER_SECOND));
                const i = t.Id;
                this.tCn = t => {
                    i === t && this.CCn()
                }, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DropItemStarted, this.tCn)
            }
            return !1
        }
        CCn() {
            this.iCn && (TimerSystem_1.TimerSystem.Remove(this.iCn), this.iCn = void 0), EventSystem_1.EventSystem
                .Has(EventDefine_1.EEventName.DropItemStarted, this.tCn) && (EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.DropItemStarted, this.tCn), this.tCn = void 0), this.Jdn || (this
                    .Jdn = !0, this.zdn && (this.dCn(), this.Entity?.IsInit) && this.Hte?.Owner && this.Hte.Owner
                    .SetActorHiddenInGame(!1))
        }
        dCn() {
            this.Khn(), this.gCn(), this.fCn()
        }
        pCn() {
            var t = (0, puerts_1.$ref)(void 0),
                t = (this.Hte.Owner.GetActorBounds(!1, void 0, t), (0, puerts_1.$unref)(t)),
                e = this.Hte.ActorLocationProxy,
                i = ConfigManager_1.ConfigManager.RewardConfig.GetDropChestOffsetZ(),
                t = t.Size(),
                o = ModelManager_1.ModelManager.RewardModel.CheckGroundHit(e, t, i),
                a = MathUtils_1.MathUtils.CommonTempVector;
            a.FromUeVector(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 7, "掉落初始位置修正前", ["CreatureDataId",
                    this.Ovr.GetCreatureDataId()
                ], ["EntityId", this.Entity.Id], ["Location", a], ["Radius", t]), o && (a.Z += i, this.Hte
                    .SetActorLocation(a.ToUeVector(), this.constructor.name, !1), Log_1.Log.CheckInfo()) && Log_1
                .Log.Info("World", 7, "掉落初始位置修正后", ["CreatureDataId", this.Ovr.GetCreatureDataId()], ["EntityId",
                    this.Entity.Id
                ], ["Location", a], ["zOffset", i])
        }
        Khn() {
            this.fGt?.Config?.Mesh && (ResourceSystem_1.ResourceSystem.LoadAsync(this.fGt.Config.Mesh, UE.Object, (
                t, e) => {
                var i = this.Hte?.StaticMesh;
                i?.IsValid() && t?.IsValid() && (this.pCn(), this.fGt.MeshIsInited = !0, t instanceof UE
                    .StaticMesh && (i.SetStaticMesh(t), i.SetReceivesDecals(!1)), i
                    .SetLinearDamping(LINEARDAMPING), i.SetAngularDamping(ANGULARDAMPING), i
                    .SetEnableGravity(!0), (t = MathUtils_1.MathUtils.CommonTempVector)
                    .Set(2 * Math.random() - 1, 2 * Math.random() - 1, 2 * Math.random() - 1), i
                    .SetCenterOfMass(t.ToUeVectorOld(), FNameUtil_1.FNameUtil.EMPTY), i
                    .SetCollisionEnabled(2), i.SetSimulatePhysics(!0), i.SetCollisionProfileName(
                        COLLISION_PROFILE_NAME), t = this.Ovr.GetRotation()
                    .Yaw, t = this.GetRandomForce(t), i.AddImpulse(t.ToUeVectorOld(), FNameUtil_1
                        .FNameUtil.EMPTY, !0), i.BodyInstance.bLockXRotation = !0, i.BodyInstance
                    .bLockYRotation = !0, i.SetConstraintMode(6), i.SetUseCCD(!0))
            }), ResourceSystem_1.ResourceSystem.LoadAsync(PHYSICAL_MATERIAL_PATH, UE.PhysicalMaterial, (t,
                e) => {
                var i = this.Hte?.StaticMesh;
                i?.IsValid() && t?.IsValid() && t instanceof UE.PhysicalMaterial && (t.Restitution =
                    ConfigManager_1.ConfigManager.RewardConfig.GetRestitution(), t.Friction =
                    ConfigManager_1.ConfigManager.RewardConfig.GetFriction(), i
                    .SetPhysMaterialOverride(t))
            }))
        }
        gCn() {
            var t = this.Hte.StaticMesh.D_GetRelativeTransform();
            this.Zdn = EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, t,
                    PARABOLIC_EFFECT, "[SceneItemDropItemComponent.InitEffects]"), EffectSystem_1.EffectSystem
                .IsValid(this.Zdn) && EffectSystem_1.EffectSystem.GetEffectActor(this.Zdn)
                ?.K2_AttachToComponent(this.Hte.StaticMesh, FNameUtil_1.FNameUtil.EMPTY, 2, 0, 0, !0)
        }
        fCn() {
            var t, e = this.Entity.GetComponent(213);
            e && (e = e.GetInteractController()) && ((t = new LevelGameplayActionsDefine_1.ActionPickupDropItem)
                .EntityId = this.Entity.Id, e.AddClientInteractOption(t))
        }
        OnForceTick(t) {
            this.KHr(t)
        }
        InitDropStateFunction() {
            this.eCn = new Map, this.eCn.set(0, this.nCn), this.eCn.set(1, this.sCn), this.eCn.set(2, this.hCn),
                this.eCn.set(3, this._Cn), this.eCn.set(4, this.cCn)
        }
        GetRandomForce(t) {
            var e, i, o, a = this.fGt.ShowPlanId,
                a = ConfigManager_1.ConfigManager.RewardConfig.GetDropShowPlan(a);
            return a ? ((e = MathUtils_1.MathUtils.CommonTempRotator)
                .Pitch = 0, i = a.Angle[0], o = a.Angle[1], e.Roll = MathUtils_1.MathUtils.GetRandomRange(i, o),
                i = a.VerticalAngle[0], o = a.VerticalAngle[1], e.Yaw = MathUtils_1.MathUtils.GetRandomRange(i,
                    o), e.Yaw += t, i = Vector_1.Vector.Create(Vector_1.Vector.UpVectorProxy), e.Quaternion()
                .RotateVector(i, i), o = a.Force[0], t = a.Force[1], i.MultiplyEqual(Math.random() * (t - o) +
                    o)) : Vector_1.Vector.UpVectorProxy
        }
        rCn(t) {
            var e;
            this.Hte.SetActorLocation(this.Hte.StaticMesh.D_K2_GetComponentLocation()), this.vCn() ? this.uCn() : (
                e = this.eCn.get(this.fGt.DropState)) && e(t)
        }
        lCn() {
            this.Hte.StaticMesh.SetCollisionEnabled(0), EffectSystem_1.EffectSystem.IsValid(this.Zdn) &&
                EffectSystem_1.EffectSystem.StopEffectById(this.Zdn,
                    "[SceneItemDropItemComponent.CreateAutoAttachEffect]", !0), this.Zdn = EffectSystem_1
                .EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, this.Hte.ActorTransform, this.fGt
                    .TailEffectPath, "[SceneItemDropItemComponent.CreateAutoAttachEffect]", new EffectContext_1
                    .EffectContext(this.Entity.Id)), EffectSystem_1.EffectSystem.GetEffectActor(this.Zdn)
                ?.K2_AttachToComponent(this.Hte.StaticMesh, FNameUtil_1.FNameUtil.EMPTY, 2, 1, 0, !0)
        }
        CheckDropRotation(t) {
            0 < this.fGt.RotationProtectTime && (this.fGt.RotationProtectTime -= t, this.fGt.RotationProtectTime <=
                0) && this.Hte.StaticMesh.SetConstraintMode(0)
        }
        vCn() {
            var t, e = Global_1.Global.BaseCharacter;
            return !(!e || (e = e.CharacterActorComponent.ActorLocation, t = ConfigManager_1.ConfigManager
                    .RewardConfig.GetHeightProtect(), Math.abs(e.Z - this.Hte.ActorLocationProxy.Z) < t) || 0 <
                this.Hte.StaticMesh.GetComponentVelocity()
                .Z)
        }
        aCn() {
            var t = this.Hte.ActorLocationProxy,
                e = (0, puerts_1.$ref)(void 0),
                e = (this.Hte.Owner.GetActorBounds(!1, void 0, e), (0, puerts_1.$unref)(e));
            return !!ModelManager_1.ModelManager.RewardModel.CheckWaterHit(this.oCn, t, CHECK_WATER_OFFSET_Z, e
                .Size()) && (this.fGt.DropFinished = !0, this.fGt.DropState = 5, (t = this.Hte.StaticMesh)
                .SetCollisionEnabled(0), t.SetConstraintMode(6), t.SetEnableGravity(!1), t.SetSimulatePhysics(!
                    1), t.SetUseCCD(!1), !0)
        }
        DestroyWithEffect() {
            var t;
            17 === this.fGt?.ItemType ? this.Entity.GetComponent(147)
                .HandleDestroyState() : (this.Hte.StaticMesh.SetCollisionEnabled(0), ModelManager_1.ModelManager
                    .InteractionModel.HandleInteractionHint(!1, this.Hte.Entity.Id), EffectSystem_1.EffectSystem
                    .IsValid(this.Zdn) && (EffectSystem_1.EffectSystem.StopEffectById(this.Zdn,
                        "[SceneItemDropItemComponent.DestroyWithEffect]", !0), this.Zdn = 0), t = EffectSystem_1
                    .EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, this.Hte.ActorTransform, this.fGt
                        .DestroyEffectPath, "[SceneItemDropItemComponent.DestroyWithEffect]", new EffectContext_1
                        .EffectContext(this.Entity.Id)), EffectSystem_1.EffectSystem.GetEffectActor(t)
                    ?.K2_AttachToComponent(this.Hte.StaticMesh, FNameUtil_1.FNameUtil.EMPTY, 2, 1, 0, !0),
                    AudioSystem_1.AudioSystem.PostEvent(PICKUP_AUDIO_EVENT_NAME), this.Entity.Disable(
                        "[SceneItemDropItemComponent.DestroyWithEffect] 播放销毁特效"), ControllerHolder_1
                    .ControllerHolder.CreatureController.DelayRemoveEntityFinished(this.Entity))
        }
        uCn() {
            this.fGt.DropState = 5, RewardController_1.RewardController.PickUpFightDrop(this.Ovr
            .GetCreatureDataId(), this.Ovr.GetPbDataId()), this.fGt.DropFinished = !0
        }
        FixBornLocation() {
            var t, e;
            return !(!Global_1.Global.BaseCharacter || !Global_1.Global.BaseCharacter.CapsuleComponent || (t =
                ControllerHolder_1.ControllerHolder.CreatureController.CheckEnableEntityLog(this.Ovr
                    .GetEntityType()), !(e = this.rXm(-3e3 + FIX_SPAWN_TRACE_HEIGHT, t))[0]) || (this.Hte
                ?.SetActorLocation(e[1].ToUeVector(), "SceneItemDropItemComponent.FixBornLocation"), t &&
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 18,
                    "[SceneItemDropItemComponent.FixBornLocation] 实体地面修正:后", ["CreatureDataId", this.Ovr
                        .GetCreatureDataId()
                    ], ["PbDataId", this.Ovr.GetPbDataId()], ["K2_GetActorLocation", this.Hte?.Owner
                        ?.D_K2_GetActorLocation()
                    ]), 0))
        }
        rXm(t, e = !0) {
            var i, o, a;
            return this.Hte?.Valid ? (i = this.Hte.ActorLocationProxy, ModelManager_1.ModelManager.TraceElementModel
                .CommonStartLocation.Reset(), ModelManager_1.ModelManager.TraceElementModel.CommonEndLocation
                .Reset(), o = ModelManager_1.ModelManager.TraceElementModel.CommonStartLocation, a =
                ModelManager_1.ModelManager.TraceElementModel.CommonEndLocation, this.Hte.ActorUpProxy.Multiply(
                    -FIX_SPAWN_TRACE_HEIGHT, o), this.Hte.ActorUpProxy.Multiply(t, a), o.AdditionEqual(i), a
                .AdditionEqual(i), this.FixBornLocationInternal(i, o, a, !1, e)) : (Log_1.Log.CheckError() &&
                Log_1.Log.Error("Entity", 18, "[SceneItemDropItemComponent.FixBornLocation] ActorComp为空。", [
                    "CreatureDataId", this.Ovr.GetCreatureDataId()
                ], ["PbDataId", this.Ovr.GetPbDataId()]), [!1, void 0])
        }
        FixBornLocationInternal(t, e, i, a, r = !0) {
            r && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 18,
                "[SceneItemDropItemComponent.FixBornLocation] 实体地面修正:前", ["CreatureDataId", this.Ovr
                    .GetCreatureDataId()
                ], ["PbDataId", this.Ovr.GetPbDataId()], ["K2_GetActorLocation", this.Hte?.Owner
                    ?.D_K2_GetActorLocation()
                ], ["ActorLocationProxy", t], ["InitLocation", this.Ovr.GetInitLocation()], ["射线开始位置", e], [
                    "射线结束位置", i
                ]);
            var o = ModelManager_1.ModelManager.TraceElementModel.GetLineTrace();
            o.WorldContextObject = this.Hte?.Owner, TraceElementCommon_1.TraceElementCommon.SetStartLocation(o, e),
                TraceElementCommon_1.TraceElementCommon.SetEndLocation(o, i), o.ActorsToIgnore.Empty();
            for (const c of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) o.ActorsToIgnore.Add(c);
            var n = TraceElementCommon_1.TraceElementCommon.LineTrace(o, PROFILE_KEY),
                s = o.HitResult;
            if (r && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 18,
                    "[SceneItemDropItemComponent.FixBornLocation] 实体地面修正:检测地面结果", ["CreatureDataId", this.Ovr
                        .GetCreatureDataId()
                    ], ["PbDataId", this.Ovr.GetPbDataId()], ["isHit", n], ["hitResult.bBlockingHit", s
                        .bBlockingHit], ["allowStartPenetrating", a], ["hitResult.bStartPenetrating", s
                        .bStartPenetrating
                    ]), n && s.bBlockingHit) {
                if (!a && s.bStartPenetrating) return [!1, void 0];
                var _ = ModelManager_1.ModelManager.TraceElementModel.CommonHitLocation;
                let e = "";
                var h = s.Actors.Num();
                let i = -1,
                    o = "";
                TraceElementCommon_1.TraceElementCommon.GetHitLocation(s, 0, _);
                for (let t = 0; t < h; ++t) {
                    var m = s.Actors.Get(t);
                    if (m?.IsValid() && (e += m.GetName() + ", ", !m.IsA(UE.Character.StaticClass()))) {
                        if (!a && s.TimeArray.Get(t) < MathUtils_1.MathUtils.SmallNumber) return r && Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("Entity", 18,
                                "[SceneItemDropItemComponent.FixBornLocation] 实体地面修正:起始碰撞", ["CreatureDataId",
                                    this.Ovr.GetCreatureDataId()
                                ], ["PbDataId", this.Ovr.GetPbDataId()], ["isHit", n], [
                                    "hitResult.bBlockingHit", s.bBlockingHit
                                ], ["allowStartPenetrating", a], ["hitResult.bStartPenetrating", s
                                    .bStartPenetrating
                                ], ["hitResult.time", s.TimeArray.Get(t)]), [!1, void 0];
                        i = t, o = m.GetName(), TraceElementCommon_1.TraceElementCommon.GetHitLocation(s, t, _);
                        break
                    }
                }
                return r && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 18,
                    "[SceneItemDropItemComponent.FixBornLocation] 实体地面修正:射线碰到地面", ["CreatureDataId", this.Ovr
                        .GetCreatureDataId()
                    ], ["PbDataId", this.Ovr.GetPbDataId()], ["Actors", e], ["HitLocationIndex", i], [
                        "HitLocationName", o
                    ], ["经过修正的位置", _]), ModelManager_1.ModelManager.TraceElementModel.ClearLineTrace(), [!0, _]
            }
            return ModelManager_1.ModelManager.TraceElementModel.ClearLineTrace(), [!1, void 0]
        }
    };
SceneItemDropItemComponent.cz = Vector_1.Vector.Create(), SceneItemDropItemComponent = SceneItemDropItemComponent_1 =
    __decorate([(0, RegisterComponent_1.RegisterComponent)(163)], SceneItemDropItemComponent), exports
    .SceneItemDropItemComponent = SceneItemDropItemComponent;
//# sourceMappingURL=SceneItemDropItemComponent.js.map
