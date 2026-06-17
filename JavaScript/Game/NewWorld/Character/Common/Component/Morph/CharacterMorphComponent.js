"use strict";
var CharacterMorphComponent_1, __decorate = this && this.__decorate || function (t, e, r, i) {
    var o, a = arguments.length,
        h = a < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, r, i);
    else
        for (var s = t.length - 1; 0 <= s; s--)(o = t[s]) && (h = (a < 3 ? o(h) : 3 < a ? o(e, r, h) : o(e, r)) ||
            h);
    return 3 < a && h && Object.defineProperty(e, r, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterMorphComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../../Core/Common/Stats"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    DataTableUtil_1 = require("../../../../../../Core/Utils/DataTableUtil"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    ModelUtil_1 = require("../../../../../../Core/Utils/ModelUtil"),
    CameraController_1 = require("../../../../../Camera/CameraController"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    CharacterNameDefines_1 = require("../../CharacterNameDefines"),
    CustomMovementDefine_1 = require("../Move/CustomMovementDefine"),
    CAPSULE_COMPONENT = "胶囊体组件",
    CAPSULE_HALF_HEIGHT = "胶囊体半高",
    CAPSULE_RADIUS = "胶囊体半径",
    MESH_COMPONENT = "网格体",
    MESH_LOCATION = "位置",
    MOVE_COMPONENT = "角色移动",
    MOVE_MAX_STEP_HEIGHT = "最大步高",
    MOVE_WALKABLE_FLOOR_ANGLE = "可行走地面角度",
    MOVE_MAINTAIN_HORIZONTAL_GROUND_VELOCITY = "维持水平地面速度",
    MOVE_DEFAULT_WATER_MOVEMENT_MODE = "默认水中运动模式",
    MESH_ADJUSTABLE_CAPSULE = "网格体#可变胶囊体碰撞",
    CAPSULE_ADD_RADIUS = "AddRadius",
    CAPSULE_MIN_RADIUS = "MinRadius",
    CAPSULE_MAX_RADIUS = "MaxRadius",
    IS_ENABLE_OPTIMIZE = !0;
let CharacterMorphComponent = CharacterMorphComponent_1 = class CharacterMorphComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.m6_ = 0, this.CW_ = void 0, this.qQ_ = !1, this.f6_ = void 0, this.g6_ =
                void 0, this.gRc = void 0, this.CRc = void 0, this.pRc = void 0, this.vRc = void 0, this.xYm =
                void 0, this.EIe = void 0, this.C6_ = void 0, this.Hte = void 0, this.Gce = void 0, this.Lie =
                void 0, this.nnf = void 0, this.aBg = void 0, this.HIu = void 0, this.$Iu = !1, this.WIu = void 0,
                this.Aia = void 0, this.JFu = !1, this.cz = void 0, this.D3u = 0, this.U3u = 0, this.EGC = void 0,
                this.QIu = (t, e) => {
                    e ? this.SetMorphType(1) : this.SetMorphType(0)
                }
        }
        OnInitData() {
            return !0
        }
        OnStart() {
            return this.EIe = this.Entity.GetComponent(0), this.C6_ = this.Entity.GetComponent(236), this.Hte = this
                .Entity.GetComponent(3), this.Gce = this.Entity.GetComponent(192), this.Lie = this.Entity
                .GetComponent(221), this.nnf = this.Entity.GetComponent(191), this.aBg = this.Entity.GetComponent(
                    41), this.p6_(), this.qQ_ && (this.Lie && (this.HIu = this.Lie.ListenForTagAddOrRemove(-
                        1867735064, this.QIu)), this.Hte?.IsRoleAndCtrlByMe && this.ZFu(), this.cz = Vector_1.Vector
                    .Create()), !0
        }
        OnEnd() {
            var t;
            return this.qQ_ && (0 !== this.m6_ && (t = this.GetMorphCameraConfig()) && CameraController_1
                .CameraController.UnloadCharacterCameraConfig(t), this.HIu?.EndTask(), this.HIu = void 0, this
                .f6_ = void 0, this.g6_ = void 0, this.gRc = void 0, this.CRc = void 0, this.pRc = void 0, this
                .vRc = void 0, this.Aia = void 0, this.JFu = !1, this.cz = void 0, this.qQ_ = !1), !0
        }
        p6_() {
            if (this.dZ_(), this.g6_) {
                var t, e, r, i, o, a = this.C6_?.GetFightInfo()
                    ?.MorphModelInfoMap,
                    h = new Map;
                for ([t, e] of this.g6_.entries()) 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Battle",
                    67, "[CharacterMorphComponent]初始化获取ModelId有误", ["ModelId", e], ["MorphType", t]), h.set(
                    t, {
                        ModelId: 0
                    })) : (r = ModelUtil_1.ModelUtil.GetModelConfig(e), i = a?.Get(t), o = {
                        ModelId: e,
                        SkeletalMesh: ResourceSystem_1.ResourceSystem.GetLoadedAsset(r.网格体.ToAssetPathName(), UE
                            .SkeletalMesh),
                        AnimClass: ResourceSystem_1.ResourceSystem.GetLoadedAsset(r.动画蓝图.ToAssetPathName(), UE
                            .Class),
                        ComponentFloatParams: new Map,
                        ComponentVectorParams: new Map
                    }, 1 === t && (o.DtBaseMovementSetting = i?.DtBaseMovementSetting, o.DtCameraConfig = i
                        ?.DtCameraConfig, o.InputComponentClass = i?.InputComponentClass, this.mZ_(o, i
                            ?.ComponentFloatParams), this.fZ_(o, i?.ComponentVectorParams)), o.SkeletalMesh ||
                    Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 67, "[CharacterMorphComponent]初始化资源有误",
                        ["ModelId", e], ["MorphType", t], ["SkeletalMeshPath", r.网格体.ToAssetPathName()]), o
                    .AnimClass || Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 67,
                        "[CharacterMorphComponent]初始化资源有误", ["ModelId", e], ["MorphType", t], ["AnimClassPath",
                            r.动画蓝图.ToAssetPathName()
                        ]), h.set(t, o));
                this.f6_ = h, this.qQ_ = 0 !== h.size
            }
        }
        dZ_() {
            if (!this.g6_) {
                var e = this.C6_?.GetFightInfo()
                    ?.MorphModelInfoMap;
                if (e && 0 < e.Num()) {
                    var t, r = new Map;
                    for (let t = 0; t < e.Num(); t++) {
                        var i, o = e.GetKey(t);
                        0 === o ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                            "[CharacterMorphComponent]不需要配置默认形态") : (i = e.Get(o)) && (0 !== i.ModelId ? r.set(
                            o, i.ModelId) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                            "[CharacterMorphComponent]多形态配置的模型Id为0", ["MorphType", o]))
                    }
                    0 < r.size && 0 !== (t = this.EIe?.GetModelId() ?? 0) && (r.set(0, t), this.g6_ = r)
                }
            }
        }
        mZ_(t, r) {
            if (r) {
                var i = t.ComponentFloatParams;
                for (let t = 0; t < r.Num(); t++) {
                    var o = r.GetKey(t),
                        a = r.Get(o);
                    let e = o.split(".");
                    if (!(void 0 === a || e.length < 2)) {
                        var o = (e = 2 < e.length && "可变胶囊体碰撞" === e[1] ? CharacterMorphComponent_1.IGC(e) : e)[0],
                            h = e[1];
                        let t = i.get(o);
                        t || (t = new Map, i.set(o, t)), t.set(h, a)
                    }
                }
            }
        }
        fZ_(t, e) {
            if (e) {
                var r = t.ComponentVectorParams;
                for (let t = 0; t < e.Num(); t++) {
                    var i = e.GetKey(t),
                        o = e.Get(i),
                        i = i.split(".");
                    if (!(void 0 === o || i.length < 2)) {
                        var a = i[0],
                            i = i[1];
                        let t = r.get(a);
                        t || (t = new Map, r.set(a, t));
                        a = Vector_1.Vector.Create();
                        a.FromUeVector(o), t.set(i, a)
                    }
                }
            }
        }
        static IGC(t) {
            return [t[0] + "#" + t[1], t.slice(2)
                .join("#")
            ]
        }
        static TGC(e, t) {
            t = t.GetOwner();
            if (t) {
                var r = t.K2_GetComponentsByClass(UE.KuroAdjustableCapsuleComponent.StaticClass());
                for (let t = 0; t < r.Num(); t++) {
                    var i = r.Get(t),
                        o = i.GetName();
                    if (i && o === e) return i
                }
            }
        }
        GetMorphType() {
            return this.m6_
        }
        GetMorphData(t = void 0) {
            return void 0 !== t ? this.f6_?.get(t) : this.CW_
        }
        GetMorphCameraConfig(t = void 0) {
            t = t ?? this.m6_, t = this.GetMorphData(t)
                ?.DtCameraConfig?.ToAssetPathName() ?? "";
            let e = void 0;
            if (!t || "None" === t || (e = ResourceSystem_1.ResourceSystem.GetLoadedAsset(t, UE.DataTable))
                ?.IsValid()) return e
        }
        GetMorphBpInputComp() {
            return this.Aia
        }
        v6_(t) {
            return t < 2
        }
        IsEnableMorph() {
            return this.qQ_
        }
        IsMorphing() {
            return 0 !== this.m6_
        }
        HasComponentFloatParam(t, e, r) {
            t = this.GetMorphData(t);
            return !!t && void 0 !== t.ComponentFloatParams?.get(e)
                ?.get(r)
        }
        SetComponentFloatParam(e, r, i, o) {
            e = this.GetMorphData(e);
            if (e) {
                e = e.ComponentFloatParams;
                let t = e?.get(r);
                void 0 === t && (t = new Map, e?.set(r, t)), t.set(i, o)
            }
        }
        HasComponentVectorParam(t, e, r) {
            t = this.GetMorphData(t);
            return !!t && void 0 !== t.ComponentVectorParams?.get(e)
                ?.get(r)
        }
        SetComponentVectorParam(e, r, i, o) {
            e = this.GetMorphData(e);
            if (e) {
                e = e.ComponentVectorParams;
                let t = e?.get(r);
                void 0 === t && (t = new Map, e?.set(r, t)), t.set(i, o)
            }
        }
        SetAssetElement(t, e) {
            void 0 === this.gRc && (this.gRc = new Map), this.gRc.set(t, e)
        }
        AddMontage(r, i, o) {
            var a = this.vRc?.get(o);
            if (a) {
                void 0 === this.CRc && (this.CRc = new Map);
                let t = this.CRc.get(a),
                    e = (t || (t = new Map, this.CRc.set(a, t)), t.set(r, i), void 0 === this.pRc && (this.pRc =
                        new Map), this.pRc.get(a));
                e || (e = new Map, this.pRc.set(a, e)), e.set(r, o)
            }
        }
        AddMorphMontagePath(t, e) {
            void 0 === this.vRc && (this.vRc = new Map), this.vRc.set(t, e)
        }
        SetMontageSubPathMorphType(t, e) {
            this.xYm || (this.xYm = new Map), this.xYm.set(t, e)
        }
        GetMontagePathMorphType(t) {
            if (this.xYm)
                for (var [e, r] of this.xYm.entries())
                    if (t.includes(e)) return r;
            return 0
        }
        GetMontageByName(t) {
            return this.CRc?.get(this.m6_)
                ?.get(t)
        }
        GetMontagePathByName(t) {
            return this.pRc?.get(this.m6_)
                ?.get(t)
        }
        GetCenterActorLocationOffset() {
            if (this.IsMorphing() && this.WIu) return this.WIu.ToUeVector()
        }
        SetMorphType(t) {
            var e, r;
            t !== this.m6_ && (this.v6_(t) ? (e = this.f6_?.get(t)) ? e.SkeletalMesh && e.AnimClass ? (
                    CharacterMorphComponent_1.KIu.Start(), this.XIu(), CombatLog_1.CombatLog.Info("Skill", this
                        .Entity, "设置形态成功, 开始切换", ["MorphType", t]), r = this.m6_, this.m6_ = t, this.CW_ = e,
                    EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                        .OnBeforeCharacterMorphTypeChanged, this.Entity, t, r), CharacterMorphComponent_1.G5g
                    .Start(), this.Hte?.ChangeMeshAnim(e.SkeletalMesh, e.AnimClass), this.EIe?.SetModelConfig(e
                        .ModelId), this.Hte?.UpdateModelResPath(), CharacterMorphComponent_1.G5g.Stop(),
                    CharacterMorphComponent_1.F5g.Start(), this.pW_(), this.YIu(), CharacterMorphComponent_1.F5g
                    .Stop(), CharacterMorphComponent_1.N5g.Start(), this.vW_(), this.OQ_(), this.gZ_(), this
                    .RGC(), CharacterMorphComponent_1.N5g.Stop(), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.OnCharacterMorphTypeChanged, this.Entity, t, r), EventSystem_1.EventSystem
                    .EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnCharacterMorphTypeChanged, this
                        .Entity, t, r), CharacterMorphComponent_1.KIu.Stop()) : Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("Battle", 67, "[CharacterMorphComponent]设置形态失败, 对应形态数据有误", ["MorphType", t], [
                    "SkeletalMesh", e.SkeletalMesh
                ], ["AnimClass", e.AnimClass]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 67,
                    "[CharacterMorphComponent]设置形态失败, 无对应形态数据", ["MorphType", t]) : Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("Battle", 67, "[CharacterMorphComponent]设置了无效的形态类型", ["MorphType", t]))
        }
        pW_() {
            if (this.Gce) {
                let t = void 0;
                var e;
                (t = 0 === this.m6_ ? this.Hte?.Actor.DtBaseMovementSetting : this.CW_?.DtBaseMovementSetting
                ?.Get()) && (e = DataTableUtil_1.DataTableUtil.GetDataTableRow(t, CharacterNameDefines_1
                    .CharacterNameDefines.NORMAL.toString())) && this.Gce.SetMovementData(e, !0)
            }
        }
        YIu() {
            var t, e, r, i, o = this.Gce;
            o && (i = (r = this.CW_?.ComponentFloatParams?.get(MOVE_COMPONENT))
                ?.get(MOVE_MAX_STEP_HEIGHT), t = r?.get(MOVE_WALKABLE_FLOOR_ANGLE), e = r?.get(
                    MOVE_MAINTAIN_HORIZONTAL_GROUND_VELOCITY), r = r?.get(MOVE_DEFAULT_WATER_MOVEMENT_MODE),
                0 !== this.m6_ ? (void 0 !== i && o.SetStepHeight(i), void 0 !== t && o.SetWalkableFloorAngle(
                    t)) : (o.ResetStepHeight(), o.ResetWalkableFloorAngle()), i = o.CharacterMovement) && (
                void 0 !== e && (i.bMaintainHorizontalGroundVelocity = Boolean(e)), void 0 !== r) && (i
                .DefaultWaterMovementMode = r)
        }
        gZ_() {
            var t;
            this.Hte?.Actor.Mesh && (t = (this.CW_?.ComponentVectorParams?.get(MESH_COMPONENT))
                ?.get(MESH_LOCATION)) && this.nnf?.SetOriginLocation(t)
        }
        LGC(t) {
            if (t) {
                var e, r, i = new Map;
                for ([e, r] of t.entries()) {
                    var o = e.split("#");
                    if (!(o.length < 2)) {
                        var a = o[0],
                            o = o[1];
                        let t = i.get(a);
                        t || (t = new Map, i.set(a, t)), t.set(o, r)
                    }
                }
                return i
            }
        }
        RGC() {
            var t = this.Hte?.Actor.Mesh;
            if (t)
                if (0 === this.m6_) {
                    var e = this.EGC;
                    if (e && 0 < e.size)
                        for (var [r, i] of e) {
                            var o = CharacterMorphComponent_1.TGC(r, t);
                            if (o)
                                for (var [a, h] of i) switch (a) {
                                    case CAPSULE_ADD_RADIUS:
                                        o.AddRadius = h;
                                        break;
                                    case CAPSULE_MIN_RADIUS:
                                        o.MinRadius = h;
                                        break;
                                    case CAPSULE_MAX_RADIUS:
                                        o.MaxRadius = h
                                }
                        }
                } else {
                    e = this.CW_?.ComponentFloatParams?.get(MESH_ADJUSTABLE_CAPSULE), e = this.LGC(e);
                    if (e)
                        for (var [s, _] of e) {
                            var n = CharacterMorphComponent_1.TGC(s, t);
                            if (n)
                                for (var [C, p] of _) switch (C) {
                                    case CAPSULE_ADD_RADIUS:
                                        n.AddRadius = p;
                                        break;
                                    case CAPSULE_MIN_RADIUS:
                                        n.MinRadius = p;
                                        break;
                                    case CAPSULE_MAX_RADIUS:
                                        n.MaxRadius = p
                                }
                        }
                }
        }
        vW_() {
            var e = this.Hte;
            if (e) {
                let t = 0;
                var r, i, o, a, h = e.IsRoleAndCtrlByMe;
                0 === this.m6_ ? (t = this.U3u - e.HalfHeight, e.SetDefaultRadiusAndHalfHeight(this.D3u, this.U3u),
                        IS_ENABLE_OPTIMIZE ? e.SetRadiusAndHalfHeight(this.D3u, this.U3u, !1, !1) : e
                        .ResetCapsuleRadiusAndHeight(!0), h && ControllerHolder_1.ControllerHolder
                        .GameBudgetController.SetCenterOffset(Vector_1.Vector.ZeroVectorDouble)) : (r = (a = this
                            .CW_?.ComponentFloatParams?.get(CAPSULE_COMPONENT))
                        ?.get(CAPSULE_HALF_HEIGHT), a = a?.get(CAPSULE_RADIUS), void 0 === r && void 0 === a || (r =
                            r ?? e.HalfHeight, a = a ?? e.Radius, 0 < r && 0 < a ? (IS_ENABLE_OPTIMIZE ? (e
                                    .SetRadiusAndHalfHeight(a, r, !1, !1), t = r - e.DefaultHalfHeight) : e
                                .SetRadiusAndHalfHeight(a, r, !0, !0), h && (i = e.DefaultHalfHeight, o = e
                                    .DefaultRadius, 0 < i) && 0 < o && (this.WIu || (this.WIu = Vector_1.Vector
                                        .Create(0, 0, -(r + a - i - o))), ControllerHolder_1.ControllerHolder
                                    .GameBudgetController.SetCenterOffset(this.WIu.ToUeVector())), this.U3u = e
                                .DefaultHalfHeight, this.D3u = e.DefaultRadius, e.SetDefaultRadiusAndHalfHeight(a,
                                    r)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                                "[CharacterMorphComponent]更新胶囊体失败, 参数非法", ["Radius", a], ["HalfHeight", r]))),
                    IS_ENABLE_OPTIMIZE && h && 0 !== (i = this.aBg?.IsNearGround ? t - this.aBg.NearGroundDist :
                    t) && (o = e.Actor.CharacterMovement?.MovementMode, a = e.Actor.CharacterMovement
                        ?.CustomMovementMode, 1 === o || 2 === o || 0 === o || a === CustomMovementDefine_1
                        .CUSTOM_MOVEMENTMODE_FLOATING && this.aBg?.IsNearGround) && (this.cz || (this.cz = Vector_1
                            .Vector.Create()), this.cz.FromUeVector(e.ActorLocation), this.cz.Z += i, e
                        .SetActorLocation(this.cz.ToUeVector(), "角色形态改变修改胶囊体的位置修正优化"))
            }
        }
        OQ_() {
            var t, e;
            this.Hte?.IsRoleAndCtrlByMe && (t = this.Hte?.Actor.DtCameraConfig) && (e = this
            .GetMorphCameraConfig()) && (0 === this.m6_ ? (CameraController_1.CameraController
                    .UnloadCharacterCameraConfig(e), CameraController_1.CameraController
                    .LoadCharacterCameraConfig(t)) : (CameraController_1.CameraController
                    .UnloadCharacterCameraConfig(t), CameraController_1.CameraController
                    .LoadCharacterCameraConfig(e)))
        }
        XIu() {
            if (0 === this.m6_ && !this.$Iu) {
                this.$Iu = !0;
                var t = this.Gce?.CharacterMovement,
                    e = (t && (this.HasComponentFloatParam(1, MOVE_COMPONENT,
                            MOVE_MAINTAIN_HORIZONTAL_GROUND_VELOCITY) && this.SetComponentFloatParam(0,
                            MOVE_COMPONENT, MOVE_MAINTAIN_HORIZONTAL_GROUND_VELOCITY, Number(t
                                .bMaintainHorizontalGroundVelocity)), this.HasComponentFloatParam(1,
                            MOVE_COMPONENT, MOVE_DEFAULT_WATER_MOVEMENT_MODE)) && this.SetComponentFloatParam(0,
                            MOVE_COMPONENT, MOVE_DEFAULT_WATER_MOVEMENT_MODE, Number(t.DefaultWaterMovementMode)),
                        this.Hte?.Actor.Mesh);
                if (e) {
                    this.HasComponentVectorParam(1, MESH_COMPONENT, MESH_LOCATION) && ((t = Vector_1.Vector
                        .Create())
                        .FromUeVector(e.RelativeLocation), this.SetComponentVectorParam(0, MESH_COMPONENT,
                            MESH_LOCATION, t));
                    t = this.GetMorphData(1)
                        ?.ComponentFloatParams?.get(MESH_ADJUSTABLE_CAPSULE);
                    if (t && 0 !== t.size) {
                        t = this.LGC(t);
                        if (t && 0 !== t.size) {
                            this.EGC = new Map;
                            for (var [r, i] of t) {
                                var o = CharacterMorphComponent_1.TGC(r, e);
                                if (o) {
                                    var a, h = new Map;
                                    for ([a] of i) switch (a) {
                                        case CAPSULE_ADD_RADIUS:
                                            h.set(CAPSULE_ADD_RADIUS, o.AddRadius);
                                            break;
                                        case CAPSULE_MIN_RADIUS:
                                            h.set(CAPSULE_MIN_RADIUS, o.MinRadius);
                                            break;
                                        case CAPSULE_MAX_RADIUS:
                                            h.set(CAPSULE_MAX_RADIUS, o.MaxRadius)
                                    }
                                    this.EGC.set(r, h)
                                }
                            }
                        }
                    }
                }
            }
        }
        ZFu() {
            var t;
            this.Aia || this.JFu || (t = this.GetMorphData(1)
                ?.InputComponentClass?.AssetPathName.toString()) && (this.JFu = !0, ResourceSystem_1
                .ResourceSystem.LoadAsync(t, UE.Class, t => {
                    var e = this.Hte?.Actor;
                    e && ((t = e.AddComponentByClass(t, !1, MathUtils_1.MathUtils.DefaultTransform, !1))
                            .OwnerActor = e, this.Aia = t, 1 === this.m6_) && this.Entity.GetComponent(
                        69) && ControllerHolder_1.ControllerHolder.InputController.GetInputLayer(this.Entity
                            .Id, 1)
                        ?.SetBpInputComp(t), this.JFu = !1
                }))
        }
    };
CharacterMorphComponent.KIu = Stats_1.Stat.Create("[CharacterMorphComponent]SetMorphType"), CharacterMorphComponent
    .G5g = Stats_1.Stat.Create("[CharacterMorphComponent]UpdateModel"), CharacterMorphComponent.F5g = Stats_1.Stat
    .Create("[CharacterMorphComponent]UpdateMovement"), CharacterMorphComponent.N5g = Stats_1.Stat.Create(
        "[CharacterMorphComponent]UpdateComponents"), CharacterMorphComponent = CharacterMorphComponent_1 = __decorate([
        (0, RegisterComponent_1.RegisterComponent)(316)
    ], CharacterMorphComponent), exports.CharacterMorphComponent = CharacterMorphComponent;
//# sourceMappingURL=CharacterMorphComponent.js.map
