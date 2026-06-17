"use strict";
var SceneItemDollGrabShowcaseComponent_1, __decorate = this && this.__decorate || function (e, o, t, r) {
    var i, n = arguments.length,
        l = n < 3 ? o : null === r ? r = Object.getOwnPropertyDescriptor(o, t) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(e, o, t, r);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (l = (n < 3 ? i(l) : 3 < n ? i(o, t, l) : i(o, t)) ||
            l);
    return 3 < n && l && Object.defineProperty(o, t, l), l
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemDollGrabShowcaseComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    DollGrabItemComboCsvAll_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemComboCsvAll"),
    DollGrabItemsCsvById_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemsCsvById"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    DollGrabDefine_1 = require("../../LevelGamePlay/DollGrabMachine/DollGrabDefine"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager");
class DollItemInfo {
    constructor() {
        this.Name = "", this.PartDollInfo = new Map, this.PartDollActorPaths = new Map, this.ShowedPartDollIds = [],
            this.FullDollActor = void 0, this.ParentActor = void 0, this.ViewCameraInfo = void 0
    }
}
let SceneItemDollGrabShowcaseComponent = SceneItemDollGrabShowcaseComponent_1 =
    class SceneItemDollGrabShowcaseComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.EIe = void 0, this.Hte = void 0, this.Lo = void 0, this.Mjp = void 0, this
                .Ejp = [], this.Ijp = new Map, this.sc0 = new Map, this.xKp = [], this.Rnn = () => {
                    var e = this.Hte.GetReferenceActor(DollGrabDefine_1.ELEMENT_CONTAINER_REF_KEY);
                    if (e) {
                        this.Mjp = e;
                        var o = (0, puerts_1.$ref)(void 0),
                            t = (this.Mjp.GetAttachedActors(o, !0), (0, puerts_1.$unref)(o));
                        for (let e = 0; e < t.Num(); ++e) {
                            var r = t.Get(e),
                                i = (r.GetAttachedActors(o, !0), (0, puerts_1.$unref)(o));
                            if (0 !== i.Num()) {
                                let o = void 0;
                                for (let e = 0; e < i.Num(); ++e) {
                                    var n = i.Get(e);
                                    if (n.IsA(UE.BP_DollActor_C.StaticClass())) {
                                        var l = n;
                                        const s = UE.KismetSystemLibrary.GetPathName(l.GetClass())
                                            .split("_C")
                                            .shift();
                                        o || (o = this.Ejp.find(e => e.PartDollActorPaths.has(s))) ? (l
                                            .SetActorHiddenInGame(!0), o.PartDollInfo.set(o.PartDollActorPaths
                                                .get(s), l)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                                            "DollGrabMachine", 93, "[DollGrabShowcase] 展示柜中存在没有配置的娃娃", [
                                                "DollActorPath", s
                                            ])
                                    } else o && (o.FullDollActor = n)
                                        .SetActorHiddenInGame(!0)
                                }
                                o && (o.ParentActor = r)
                            }
                        }
                        if (ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.RegisterShowcase(this),
                            this.EIe.DollGrabShowcaseInfo?.D3p)
                            for (const a of this.EIe.DollGrabShowcaseInfo.D3p) this.HandleDeliveryInfo(a, !1)
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                        "[DollGrabMachineComp] 娃娃机展示柜实体没有容器Actor")
                }
        }
        get BelongType() {
            return this.Lo.BelongType
        }
        get PdDataId() {
            return this.EIe.GetPbDataId()
        }
        get AllViewCameraInfo() {
            return this.Lo.CameraConfig?.FullViewCamera
        }
        OnInitData(e) {
            this.EIe = this.Entity.GetComponent(0);
            const t = e.GetParam(SceneItemDollGrabShowcaseComponent_1)[0];
            if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                "[DollGrabShowcase] 组件配置缺失", ["PbDataId", this.EIe?.GetPbDataId()]), !1;
            this.Lo = t;
            e = DollGrabItemComboCsvAll_1.configDollGrabItemComboCsvAll.GetConfigList();
            if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                "[DollGrabShowcase] 娃娃信息配置缺失"), !1;
            for (const t of e) {
                let e = void 0,
                    o = 0;
                for (const n of t.ItemIds) {
                    var r = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(n);
                    if (r) {
                        if (!e) {
                            if (r.ShowcaseBelongType !== this.Lo.BelongType) break;
                            (e = new DollItemInfo)
                            .Name = t.Name;
                            var i = this.Lo.CameraConfig?.DollCamera.ComboCameras.find(e => e.ComboId === t.Id);
                            i && (e.ViewCameraInfo = {
                                Location: Vector_1.Vector.Create(i.PosAndRot.X ?? 0, i.PosAndRot.Y ?? 0, i
                                    .PosAndRot.Z ?? 0),
                                Rotation: Rotator_1.Rotator.Create(i.PosAndRot.Pitch ?? 0, i.PosAndRot.A ??
                                    0, i.PosAndRot.Roll ?? 0),
                                Fov: this.Lo.CameraConfig?.DollCamera.Fov ?? 0
                            }), this.Ejp.push(e), o = this.Ejp.length - 1
                        }
                        e.PartDollInfo.set(n, void 0), e.PartDollActorPaths.set(r.ItemBpPath, n), this.Ijp.set(n,
                            o), this.sc0.set(t.Id, o)
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                        "[DollItemInfo] 娃娃信息配置缺失", ["ItemId", n])
                }
            }
            return !0
        }
        OnStart() {
            return this.Hte = this.Entity.GetComponent(218), !!this.Hte || (Log_1.Log.CheckError() && Log_1.Log
                .Error("DollGrabMachine", 93, "[DollGrabShowcase] 组件缺失", ["PbDataId", this.EIe?.GetPbDataId()]),
                !1)
        }
        OnActivate() {
            this.Hte.GetIsSceneInteractionLoadCompleted() ? this.Rnn() : EventSystem_1.EventSystem.OnceWithTarget(
                this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn)
        }
        OnEnd() {
            return ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.UnregisterShowcase(this), !0
        }
        OnNotifyDollDelivery(e) {
            this.Ijp.has(e) && !this.xKp.includes(e) && this.xKp.push(e)
        }
        HandleDeliveryInfo(e, o) {
            var t = this.Ejp[this.Ijp.get(e)];
            if (t)
                if (t.ShowedPartDollIds.push(e), t.ShowedPartDollIds.length === t.PartDollInfo.size) {
                    t.FullDollActor.SetActorHiddenInGame(!1);
                    for (const r of t.PartDollInfo.values()) r && r.SetActorHiddenInGame(!0)
                } else {
                    t = t.PartDollInfo.get(e);
                    t && t.SetActorHiddenInGame(!1)
                }
        }
        OnStartShowcaseGameplay() {
            if (0 < this.xKp.length) {
                for (const e of this.xKp) this.HandleDeliveryInfo(e, !0);
                this.xKp.splice(0, this.xKp.length)
            }
        }
        OnEndShowcaseGameplay() {}
        OpenDollViewCamera(e) {
            var e = this.sc0.get(e);
            void 0 !== e && (e = this.Ejp[e])
                .ViewCameraInfo && (e = new DollGrabDefine_1.DollGrabCameraConfig(e.ViewCameraInfo.Location, e
                        .ViewCameraInfo.Rotation, .5, .5, !0, !0, e.ViewCameraInfo.Fov), ModelManager_1.ModelManager
                    .DollGrabModel.ExecuteAdjustPlayerCamera(this.Hte, e, DollGrabDefine_1.SHOWCASE_CAMERA_REASON,
                        void 0))
        }
        CloseDollViewCamera() {
            ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.OpenAllViewCamera()
        }
    };
SceneItemDollGrabShowcaseComponent = SceneItemDollGrabShowcaseComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(374)], SceneItemDollGrabShowcaseComponent), exports.SceneItemDollGrabShowcaseComponent =
    SceneItemDollGrabShowcaseComponent;
//# sourceMappingURL=SceneItemDollGrabShowcaseComponent.js.map
