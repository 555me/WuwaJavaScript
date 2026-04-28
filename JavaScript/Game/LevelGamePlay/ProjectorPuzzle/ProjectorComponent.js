"use strict";
var ProjectorComponent_1, __decorate = this && this.__decorate || function(t, e, o, r) {
    var i, s = arguments.length,
        n = s < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, o, r);
    else
        for (var h = t.length - 1; 0 <= h; h--)(i = t[h]) && (n = (s < 3 ? i(n) : 3 < s ? i(e, o, n) : i(e, o)) || n);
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
        super(...arguments), this.EIe = void 0, this.Hte = void 0, this.Lo = void 0, this.qwC = void 0, this.K0h = "", this.OwC = "", this.GwC = 0, this.FwC = [], this.NwC = void 0, this.VwC = void 0, this.HwC = void 0, this.jwC = !1, this.Rnn = () => {
            if (this.HwC && !this.HwC.IsFulfilled()) {
                const o = this.Hte?.GetActorInSceneInteraction(PROJECTED_OBJECT_KEY);
                if (o?.IsValid()) {
                    const r = this.K0h;
                    if (r) {
                        this.NwC = o;
                        var t = Transform_1.Transform.Create(o.D_GetTransform());
                        const i = ActorSystem_1.ActorSystem.Get(UE.StaticMeshActor.StaticClass(), t.ToUeTransform());
                        i?.IsValid() ? (i.SetActorHiddenInGame(!0), this.VwC = i, ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.StaticMesh, t => {
                            var e;
                            this.Valid && this.VwC === i && (i.IsValid() && o.IsValid() ? t?.IsValid() ? (e = i.StaticMeshComponent) ? (e.SetMobility(2), e.SetStaticMesh(t), e.SetVisibility(!0), e.SetCastShadow(!1), e.MobileCastShadow = !1, i.K2_AttachToActor(o, void 0, 2, 2, 2, !1), i.SetActorHiddenInGame(!1), this.jwC = !0, this.$wC(!0)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorComponent投影网格组件缺失"), this.WwC("[ProjectorComponent] MissingMeshComp"), this.$wC(!1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorComponent投影网格加载失败", ["meshPath", r]), this.WwC("[ProjectorComponent] LoadMeshFail"), this.$wC(!1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorComponent投影Actor失效"), this.WwC("[ProjectorComponent] InvalidActor"), this.$wC(!1)))
                        })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorComponent投影Actor创建失败", ["meshPath", r]), this.$wC(!1))
                    } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorComponent投影网格路径为空"), this.$wC(!1)
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorComponent找不到挂点Actor", ["Key", PROJECTED_OBJECT_KEY]), this.$wC(!1)
            }
        }
    }
    static get Dependencies() {
        return [217, 0]
    }
    get ProjectorConfig() {
        return this.Lo
    }
    get Pattern() {
        return this.qwC
    }
    get MeshPath() {
        return this.K0h
    }
    get BackgroundDecalPath() {
        return this.OwC
    }
    get BackgroundEntityId() {
        return this.GwC
    }
    get TargetRotators() {
        return this.FwC
    }
    get AttachActor() {
        return this.NwC
    }
    get ProjectedActor() {
        return this.VwC
    }
    get IsMeshReady() {
        return this.jwC
    }
    WaitForMeshReady() {
        return this.jwC ? Promise.resolve(!0) : (this.HwC || (this.HwC = new CustomPromise_1.CustomPromise), this.HwC.Promise)
    }
    OnInitData(t) {
        var t = t.GetParam(ProjectorComponent_1)?.[0];
        return this.Lo = t, this.EIe = this.Entity.GetComponent(0), this.Lo ? ((t = ProjectorPatternById_1.configProjectorPatternById.GetConfig(this.Lo.ProjectorPatternId)) ? (this.qwC = t, this.K0h = t.ProjectedMeshPath ?? "", this.OwC = t.BackgroundDecalPath ?? "", this.GwC = this.Lo.BackgroundEntityId ?? 0, this.KwC(this.Lo.RotationTargetAngles ?? [])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorComponent找不到投影仪玩法配置", ["ProjectorPatternId", this.Lo.ProjectorPatternId]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("ProjectorPuzzle", 100, "ProjectorComponent配置缺失", ["PbDataId", this.EIe?.GetPbDataId()]), !1)
    }
    OnStart() {
        return this.Hte = this.Entity.GetComponent(217), this.HwC || (this.HwC = new CustomPromise_1.CustomPromise), this.Lo && this.qwC ? this.Hte ? this.Hte.GetIsSceneInteractionLoadCompleted() ? this.Rnn() : EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorComponent缺少SceneItemActorComponent", ["PbDataId", this.EIe?.GetPbDataId()]), this.$wC(!1)) : this.$wC(!1), !0
    }
    OnEnd() {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn), this.WwC("[ProjectorComponent] End"), this.$wC(!1), !0
    }
    OnClear() {
        return this.WwC("[ProjectorComponent] Clear"), this.$wC(!1), this.HwC = void 0, this.NwC = void 0, this.Lo = void 0, this.qwC = void 0, this.K0h = "", this.OwC = "", this.GwC = 0, this.FwC.length = 0, this.jwC = !1, this.Hte = void 0, !(this.EIe = void 0)
    }
    KwC(t) {
        if (this.FwC.length = 0, t && 0 !== t.length)
            for (const o of t) {
                var e = Rotator_1.Rotator.Create(o.Y ?? 0, o.Z ?? 0, o.X ?? 0);
                e.Normalize(e), this.FwC.push(e)
            }
    }
    WwC(t) {
        this.VwC?.IsValid() && ActorSystem_1.ActorSystem.Put(t, this.VwC), this.VwC = void 0, this.jwC = !1
    }
    $wC(t) {
        this.HwC && !this.HwC.IsFulfilled() && this.HwC.SetResult(t)
    }
};
ProjectorComponent = ProjectorComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(359)], ProjectorComponent), exports.ProjectorComponent = ProjectorComponent;
//# sourceMappingURL=ProjectorComponent.js.map