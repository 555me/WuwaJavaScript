"use strict";
var ProjectorComponent_1, __decorate = this && this.__decorate || function (t, e, o, r) {
    var i, s = arguments.length,
        n = s < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, o, r);
    else
        for (var h = t.length - 1; 0 <= h; h--)(i = t[h]) && (n = (s < 3 ? i(n) : 3 < s ? i(e, o, n) : i(e, o)) ||
            n);
    return 3 < s && n && Object.defineProperty(e, o, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProjectorComponent = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ProjectorPatternById_1 = require("../../../Core/Define/ConfigQuery/ProjectorPatternById"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    PROJECTED_OBJECT_KEY = "ProjectedObject";
let ProjectorComponent = ProjectorComponent_1 = class ProjectorComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.EIe = void 0, this.Hte = void 0, this.Lo = void 0, this.wUC = void 0, this
            .K0h = "", this.PUC = "", this.AUC = 0, this.DUC = [], this.UUC = void 0, this.xUC = void 0, this
            .BUC = void 0, this.kUC = !1, this.Rnn = () => {
                if (this.BUC && !this.BUC.IsFulfilled()) {
                    const o = this.Hte?.GetActorInSceneInteraction(PROJECTED_OBJECT_KEY);
                    if (o?.IsValid()) {
                        const r = this.K0h;
                        if (r) {
                            this.UUC = o;
                            var t = Transform_1.Transform.Create(o.D_GetTransform());
                            const i = ActorSystem_1.ActorSystem.Get(UE.StaticMeshActor.StaticClass(), t
                                .ToUeTransform());
                            i?.IsValid() ? (i.SetActorHiddenInGame(!0), this.xUC = i, ResourceSystem_1
                                .ResourceSystem.LoadAsync(r, UE.StaticMesh, t => {
                                    var e;
                                    this.Valid && this.xUC === i && (i.IsValid() && o.IsValid() ? t
                                        ?.IsValid() ? (e = i.StaticMeshComponent) ? (e.SetMobility(
                                                2), e.SetStaticMesh(t), e.SetVisibility(!0), e
                                            .SetCastShadow(!1), e.MobileCastShadow = !1, i
                                            .K2_AttachToActor(o, void 0, 2, 2, 2, !1), i
                                            .SetActorHiddenInGame(!1), this.kUC = !0, this.qUC(!0)
                                            ) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                                                "ProjectorPuzzle", 100, "ProjectorComponent投影网格组件缺失"
                                                ), this.OUC("[ProjectorComponent] MissingMeshComp"),
                                            this.qUC(!1)) : (Log_1.Log.CheckWarn() && Log_1.Log
                                            .Warn("ProjectorPuzzle", 100,
                                                "ProjectorComponent投影网格加载失败", ["meshPath", r]), this
                                            .OUC("[ProjectorComponent] LoadMeshFail"), this.qUC(!1)
                                            ) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                                            "ProjectorPuzzle", 100,
                                            "ProjectorComponent投影Actor失效"), this.OUC(
                                            "[ProjectorComponent] InvalidActor"), this.qUC(!1)))
                                })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
                                "ProjectorComponent投影Actor创建失败", ["meshPath", r]), this.qUC(!1))
                        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
                            "ProjectorComponent投影网格路径为空"), this.qUC(!1)
                    } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
                        "ProjectorComponent找不到挂点Actor", ["Key", PROJECTED_OBJECT_KEY]), this.qUC(!1)
                }
            }
    }
    static get Dependencies() {
        return [218, 0]
    }
    get ProjectorConfig() {
        return this.Lo
    }
    get Pattern() {
        return this.wUC
    }
    get MeshPath() {
        return this.K0h
    }
    get BackgroundDecalPath() {
        return this.PUC
    }
    get BackgroundEntityId() {
        return this.AUC
    }
    get TargetRotators() {
        return this.DUC
    }
    get AttachActor() {
        return this.UUC
    }
    get ProjectedActor() {
        return this.xUC
    }
    get IsMeshReady() {
        return this.kUC
    }
    WaitForMeshReady() {
        return this.kUC ? Promise.resolve(!0) : (this.BUC || (this.BUC = new CustomPromise_1.CustomPromise),
            this.BUC.Promise)
    }
    OnInitData(t) {
        var t = t.GetParam(ProjectorComponent_1)
            ?.[0];
        return this.Lo = t, this.EIe = this.Entity.GetComponent(0), this.Lo ? ((t = ProjectorPatternById_1
                .configProjectorPatternById.GetConfig(this.Lo.ProjectorPatternId)) ? (this.wUC = t, this
                .K0h = t.ProjectedMeshPath ?? "", this.PUC = t.BackgroundDecalPath ?? "", this.AUC = this.Lo
                .BackgroundEntityId ?? 0, this.GUC(this.Lo.RotationTargetAngles ?? [])) : Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorComponent找不到投影仪玩法配置", [
                "ProjectorPatternId", this.Lo.ProjectorPatternId
            ]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("ProjectorPuzzle", 100,
            "ProjectorComponent配置缺失", ["PbDataId", this.EIe?.GetPbDataId()]), !1)
    }
    OnStart() {
        return this.Hte = this.Entity.GetComponent(218), this.BUC || (this.BUC = new CustomPromise_1
                .CustomPromise), this.Lo && this.wUC ? this.Hte ? this.Hte
        .GetIsSceneInteractionLoadCompleted() ? this.Rnn() : EventSystem_1.EventSystem.OnceWithTarget(this
                .Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn) : (Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
                    "ProjectorComponent缺少SceneItemActorComponent", ["PbDataId", this.EIe?.GetPbDataId()]), this
                .qUC(!1)) : this.qUC(!1), !0
    }
    OnEnd() {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
            .OnSceneInteractionShowCompleted, this.Rnn) && EventSystem_1.EventSystem.RemoveWithTarget(this
            .Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn), this.OUC(
            "[ProjectorComponent] End"), this.qUC(!1), !0
    }
    OnClear() {
        return this.OUC("[ProjectorComponent] Clear"), this.qUC(!1), this.BUC = void 0, this.UUC = void 0, this
            .Lo = void 0, this.wUC = void 0, this.K0h = "", this.PUC = "", this.AUC = 0, this.DUC.length = 0,
            this.kUC = !1, this.Hte = void 0, !(this.EIe = void 0)
    }
    GUC(t) {
        if (this.DUC.length = 0, t && 0 !== t.length)
            for (const o of t) {
                var e = Rotator_1.Rotator.Create(o.Y ?? 0, o.Z ?? 0, o.X ?? 0);
                e.Normalize(e), this.DUC.push(e)
            }
    }
    OUC(t) {
        this.xUC?.IsValid() && ActorSystem_1.ActorSystem.Put(t, this.xUC), this.xUC = void 0, this.kUC = !1
    }
    qUC(t) {
        this.BUC && !this.BUC.IsFulfilled() && this.BUC.SetResult(t)
    }
};
ProjectorComponent = ProjectorComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(364)],
    ProjectorComponent), exports.ProjectorComponent = ProjectorComponent;
//# sourceMappingURL=ProjectorComponent.js.map
