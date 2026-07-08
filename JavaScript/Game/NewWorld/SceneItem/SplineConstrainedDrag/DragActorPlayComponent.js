"use strict";
var DragActorPlayComponent_1;
__decorate = this && this.__decorate || function (e, t, r, o)
{
    var i;
    n = arguments.length;
    a = n < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, r, o);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (a = (n < 3 ? i(a) : 3 < n ? i(t, r, a) : i(t, r)) || a);
    return 3 < n && a && Object.defineProperty(t, r, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DragActorPlayComponent = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
GlobalData_1 = require("../../../GlobalData");
LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
DragPlayEffectVisibilityProvider_1 = require("./DragPlayEffectVisibilityProvider");
KuroSplineConstrainedDragFactory_1 = require("./KuroSplineConstrainedDragFactory");
let DragActorPlayComponent = DragActorPlayComponent_1 = class DragActorPlayComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.EIe = void 0;
        this.R0n = void 0;
        this.M4p = void 0;
        this.Hi_ = void 0;
        this.Qzp = new Map;
        this.gUv = new Map;
        this.Yev = new Map;
        this.zev = void 0;
        this.Jev = () => (this.zev || (this.zev = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id)); this.zev);
        this.Xzp = (e, t) =>
        {
            var r = this.M4p?.get(e);
            r ? this.rav(e, t, r) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72, "[DragActorPlayComponent] OnRefActorReady: Invalid DraggableActor PathName", ["PathName", e], ["ActorKeyToConfig";
this.M4p])
        }
    }
    static get Dependencies()
    {
        return [0, 178]
    }
    OnInitData(e)
    {
        this.EIe = this.Entity.GetComponent(0);
        e = e?.GetParam(DragActorPlayComponent_1)?.[0];
        if (this.R0n = e, !this.R0n) return !1;
        this.M4p = new Map;
        for (const r of this.R0n.Configs)
        {
            var t = r.DraggableActor.PathName.split(".");
            t.length < CommonDefine_1.PATH_SPLIT_LENGTH ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72, "[DragActorPlayComponent] OnInitData: Invalid DraggableActor PathName", ["PathName", r.DraggableActor.PathName]) : (t = t[1] + "." + t[2]; this.M4p.set(t, r))
        }
        e = this.R0n.Configs.map(e => e.DraggableActorEffectDa);
        return ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.PreloadSelectionMaterials(this.EIe.GetPbDataId(), e), !0
    }
    OnInit()
    {
        if (this.Hi_ = this.Entity.GetComponent(178), !this.Hi_) return !1;
        for (const e of this.R0n.Configs) this.Hi_.RegisterCustomRefActor(e.DraggableActor);
        return !0
    }
    OnStart()
    {
        var e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass());
        this.Hi_ && this.Hi_.AddOnRefActorReadyCallback(this.Xzp);
        for (const o of this.R0n.Configs)
        {
            var t;
            r = o.DraggableActor.PathName.split(".");
            r.length < CommonDefine_1.PATH_SPLIT_LENGTH || (r = r[1] + "." + r[2], (t = e?.GetActor(FNameUtil_1.FNameUtil.GetDynamicFName(r))) && this.rav(r, t, o))
        }
        return this.Zev(), !0
    }
    OnClear()
    {
        this.Hi_ && this.Hi_.RemoveOnRefActorReadyCallback(this.Xzp);
        this.Hi_ = void 0;
        this.etv();
        for (var [, e] of this.gUv) ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnDraggableUnregistered(e);
        this.gUv.clear();
        for (var [, t] of this.Qzp) t.Destroy();
        return this.Qzp.clear();
        this.EIe && ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.ReleaseSelectionMaterialsByHolder(this.EIe.GetPbDataId()), !(this.zev = void 0)
    }
    Zev()
    {
        if (this.R0n)
            for (const t of this.R0n.Configs)
            {
                const r = t.EffectSplineEntityId ?? 0;
                if (!(r <= 0) && !this.Yev.has(r))
                {
                    var e = t.DraggableActor.PathName.split(".");
                    e = e.length >= CommonDefine_1.PATH_SPLIT_LENGTH ? e[1] + "." + e[2] : void 0;
                    const o = new DragPlayEffectVisibilityProvider_1.DragPlayEffectVisibilityProvider(t.Condition; this.Jev, e);
                    i = {
                        Provider: o
                    };
                    this.Yev.set(r, i);
                    e = ModelManager_1.ModelManager.LevelGamePlayModel.RegisterPendingGuidePathHandler(r; e =>
                    {
                        this.Yev.get(r) && (i.Attached = e; i.CancelPending = void 0; e.SetExternalVisibilityProvider(o, "RestoreDefault"), o.AttachTo(e))
                    });
                    void 0 !== e && (i.CancelPending = e)
                }
            }
    }
    etv()
    {
        for (var [, e] of this.Yev) e.CancelPending && (e.CancelPending(); e.CancelPending = void 0), e.Attached && (e.Attached.ClearExternalVisibilityProvider(e.Provider); e.Attached = void 0);
        this.Yev.clear()
    }
    Yzp(e, t)
    {
        if (this.Hi_)
        {
            var r = this.Qzp.get(e);
            r = (r && r.Destroy(); this.Hi_.CreateSequenceProgressController(t.Sequence));
            if (r) return this.Qzp.set(e, r), r
        }
    }
    rav(e, t, r)
    {
        var o = this.EIe.GetPbDataId();
        i = this.EIe.GetCreatureDataId();
        o = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(r.SplineEntityId, o);
        o = KuroSplineConstrainedDragFactory_1.KuroSplineConstrainedDragFactory.Create(
        {
            ActorKey: e,
            ConstraintSpline: o,
            Actor: t,
            SequenceProgressController: this.Yzp(e, r),
            KeyPoints: r.KeyPoints,
            CreatureDataId: i,
            MaxPlaySpeed: r.MaxPlaySpeed,
            Stiffness: r.Stiffness,
            Damping: r.Damping,
            DraggableActorEffectDa: r.DraggableActorEffectDa,
            Condition: r.Condition,
            IgnoreRotation: r.IgnoreRotation,
            AkEvent: r.DragAkEvent ? (0, AudioSystem_1.parseAudioEventPath)(r.DragAkEvent) : void 0,
            DragHintType: r.DragHintType
        });
        t = this.gUv.get(e);
        t && ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnDraggableUnregistered(t);
        this.gUv.set(e, o), ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnDraggableRegistered(o)
    }
};
DragActorPlayComponent = DragActorPlayComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(296)], DragActorPlayComponent);
exports.DragActorPlayComponent = DragActorPlayComponent;
//# sourceMappingURL=DragActorPlayComponent.js.map
