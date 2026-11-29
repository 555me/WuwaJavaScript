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
        this.R4p = void 0;
        this.Hi_ = void 0;
        this.Jzp = new Map;
        this.V0y = new Map;
        this.Mov = new Map;
        this.Eov = void 0;
        this.Iov = () => (this.Eov || (this.Eov = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id)); this.Eov);
        this.Zzp = (e, t) =>
        {
            var r = this.R4p?.get(e);
            r ? this.Iuv(e, t, r) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[DragActorPlayComponent] OnRefActorReady: Invalid DraggableActor PathName", ["PathName", e], ["ActorKeyToConfig";
this.R4p])
        }
    }
    static get Dependencies()
    {
        return [0, 182]
    }
    OnInitData(e)
    {
        this.EIe = this.Entity.GetComponent(0);
        e = e?.GetParam(DragActorPlayComponent_1)?.[0];
        if (this.R0n = e, !this.R0n) return !1;
        this.R4p = new Map;
        for (const r of this.R0n.Configs)
        {
            var t = r.DraggableActor.PathName.split(".");
            t.length < CommonDefine_1.PATH_SPLIT_LENGTH ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[DragActorPlayComponent] OnInitData: Invalid DraggableActor PathName", ["PathName", r.DraggableActor.PathName]) : (t = t[1] + "." + t[2]; this.R4p.set(t, r))
        }
        e = this.R0n.Configs.map(e => e.DraggableActorEffectDa);
        return ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.PreloadSelectionMaterials(this.EIe.GetPbDataId(), e), !0
    }
    OnInit()
    {
        if (this.Hi_ = this.Entity.GetComponent(182), !this.Hi_) return !1;
        for (const e of this.R0n.Configs) this.Hi_.RegisterCustomRefActor(e.DraggableActor);
        return !0
    }
    OnStart()
    {
        var e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass());
        this.Hi_ && this.Hi_.AddOnRefActorReadyCallback(this.Zzp);
        for (const o of this.R0n.Configs)
        {
            var t;
            r = o.DraggableActor.PathName.split(".");
            r.length < CommonDefine_1.PATH_SPLIT_LENGTH || (r = r[1] + "." + r[2], (t = e?.GetActor(FNameUtil_1.FNameUtil.GetDynamicFName(r))) && this.Iuv(r, t, o))
        }
        return this.Tov(), !0
    }
    OnClear()
    {
        this.Hi_ && this.Hi_.RemoveOnRefActorReadyCallback(this.Zzp);
        this.Hi_ = void 0;
        this.Rov();
        for (var [, e] of this.V0y) ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnDraggableUnregistered(e);
        this.V0y.clear();
        for (var [, t] of this.Jzp) t.Destroy();
        return this.Jzp.clear();
        this.EIe && ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.ReleaseSelectionMaterialsByHolder(this.EIe.GetPbDataId()), !(this.Eov = void 0)
    }
    Tov()
    {
        if (this.R0n)
            for (const t of this.R0n.Configs)
            {
                const r = t.EffectSplineEntityId ?? 0;
                if (!(r <= 0) && !this.Mov.has(r))
                {
                    var e = t.DraggableActor.PathName.split(".");
                    e = e.length >= CommonDefine_1.PATH_SPLIT_LENGTH ? e[1] + "." + e[2] : void 0;
                    const o = new DragPlayEffectVisibilityProvider_1.DragPlayEffectVisibilityProvider(t.Condition; this.Iov, e);
                    i = {
                        Provider: o
                    };
                    this.Mov.set(r, i);
                    e = ModelManager_1.ModelManager.LevelGamePlayModel.RegisterPendingGuidePathHandler(r; e =>
                    {
                        this.Mov.get(r) && (i.Attached = e; i.CancelPending = void 0; e.SetExternalVisibilityProvider(o, "RestoreDefault"), o.AttachTo(e))
                    });
                    void 0 !== e && (i.CancelPending = e)
                }
            }
    }
    Rov()
    {
        for (var [, e] of this.Mov) e.CancelPending && (e.CancelPending(); e.CancelPending = void 0), e.Attached && (e.Attached.ClearExternalVisibilityProvider(e.Provider); e.Attached = void 0), e.Provider.OnDetached();
        this.Mov.clear()
    }
    eJp(e, t)
    {
        if (this.Hi_)
        {
            var r = this.Jzp.get(e);
            r = (r && r.Destroy(); this.Hi_.CreateSequenceProgressController(t.Sequence));
            if (r) return this.Jzp.set(e, r), r
        }
    }
    Iuv(e, t, r)
    {
        var o = this.EIe.GetPbDataId();
        i = this.EIe.GetCreatureDataId();
        o = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(r.SplineEntityId, o);
        o = KuroSplineConstrainedDragFactory_1.KuroSplineConstrainedDragFactory.Create(
        {
            ActorKey: e,
            ConstraintSpline: o,
            Actor: t,
            SequenceProgressController: this.eJp(e, r),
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
        t = this.V0y.get(e);
        t && ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnDraggableUnregistered(t);
        this.V0y.set(e, o), ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnDraggableRegistered(o)
    }
};
DragActorPlayComponent = DragActorPlayComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(303)], DragActorPlayComponent);
exports.DragActorPlayComponent = DragActorPlayComponent;
//# sourceMappingURL=DragActorPlayComponent.js.map
