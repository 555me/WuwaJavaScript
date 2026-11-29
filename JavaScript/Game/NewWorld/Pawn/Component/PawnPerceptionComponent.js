"use strict";
var __decorate = this && this.__decorate || function (t, i, e, n)
{
    var s;
    h = arguments.length;
    o = h < 3 ? i : null === n ? n = Object.getOwnPropertyDescriptor(i, e) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, e, n);
    else
        for (var r = t.length - 1; 0 <= r; r--)(s = t[r]) && (o = (h < 3 ? s(o) : 3 < h ? s(i, e, o) : s(i, e)) || o);
    return 3 < h && o && Object.defineProperty(i, e, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PawnPerceptionComponent = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
DISTANCE_OFFSET = 100;
INTERACT_LOGIC_OFFSET = 100;
let PawnPerceptionComponent = class PawnPerceptionComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Can = void 0;
        this.vhn = !1;
        this.h3M = !1;
        this.Mhn = !1;
        this.Ehn = !1;
        this.NearbyEnable = !1;
        this.Shn = !1;
        this.YbS = void 0;
        this.yhn = void 0;
        this.rzr = void 0;
        this.ConfigId = -0;
        this.Ihn = void 0;
        this.l3M = void 0;
        this.j3f = new Map;
        this.iOu = new Map;
        this.rOu = new Set;
        this.Thn = void 0;
        this.Lhn = void 0;
        this.vzr = () =>
        {
            this.Shn && (this.Shn = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLeaveNearbyTrackRange; this.Entity))
        };
        this.Rhn = t =>
        {
            var i = this.NearbyEnable;
            this.NearbyEnable = t;
            this.Shn = !1, !i && t && this.zbS()
        }
    }
    get IsInInteractRange()
    {
        return this.vhn
    }
    get IsInInteractForbiddenRange()
    {
        return this.h3M
    }
    get InAnyOptionWithOffsetRange()
    {
        return 0 < this.rOu.size
    }
    get IsInAdsorbRange()
    {
        return this.Mhn
    }
    get IsInSightRange()
    {
        return this.Ehn
    }
    SetInteractRange(t; i = 0; e = void 0)
    {
        this.rzr.SetLogicRange(Math.max(t + INTERACT_LOGIC_OFFSET, i) + (e ? e.Size() : 0));
        this.Ihn ? this.Ihn.UpdateDistance(t; 0 === i ? t : i) : this.Ihn = this.rzr.CreatePerceptionEvent(t; this.Entity?.GameBudgetManagedToken, () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 37, "进入交互范围", ["EntityId";
this.Entity.Id]);
            this.vhn = !0, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInEntityInteractRangeChange, !0)
        }, () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 37, "离开交互范围", ["EntityId";
this.Entity.Id]);
            this.vhn = !1, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInEntityInteractRangeChange, !1)
        }, void 0, void 0, i, e)
    }
    SetInteractForbiddenRange(t; i = 0; e = void 0)
    {
        this.l3M ? this.l3M.UpdateDistance(t; 0 === i ? t : i) : this.l3M = this.rzr.CreatePerceptionEvent(t; this.Entity?.GameBudgetManagedToken, () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 119, "进入禁止交互范围", ["EntityId";
this.Entity.Id]);
            this.h3M = !0
        }, () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 119, "离开禁止交互范围", ["EntityId";
this.Entity.Id]);
            this.h3M = !1
        }, void 0, void 0, i, e)
    }
    SetInteractRangeWithTags(t, i; e = 0; n = void 0; s = void 0; h = void 0)
    {
        if (this.rzr.SetLogicRange(Math.max(i + INTERACT_LOGIC_OFFSET, e) + (n ? n.Size() : 0)); this.j3f.has(t))
        {
            const o = this.j3f.get(t);
            void o.UpdateDistance(i; 0 === e ? i : e)
        }
        else
        {
            const o = this.rzr.CreatePerceptionEvent(i; this.Entity?.GameBudgetManagedToken, () =>
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 94, "进入Tag交互范围", ["EntityId";
this.Entity.Id], ["TagId", t]), s && s()
            }, () =>
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 94, "离开Tag交互范围", ["EntityId";
this.Entity.Id], ["TagId", t]), h && h()
            }, void 0, void 0, e, n);
            this.j3f.set(t, o)
        }
    }
    SetOffsetOptionInteractRange(t, i; e = 0; n = void 0; s = void 0; h = void 0)
    {
        if (this.rzr.SetLogicRange(Math.max(i + INTERACT_LOGIC_OFFSET, e) + (n ? n.Size() : 0)); this.iOu.has(t))
        {
            const o = this.iOu.get(t);
            o.UpdateDistance(i; 0 === e ? i : e)
        }
        const o = this.rzr.CreatePerceptionEvent(i; this.Entity?.GameBudgetManagedToken, () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 32, "进入交互范围", ["EntityId";
this.Entity.Id], ["OptionId", t]), s && s();
            this.rOu.add(t), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInEntityInteractRangeChange, !0)
        }, () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 32, "离开交互范围", ["EntityId";
this.Entity.Id], ["OptionId", t]), h && h();
            this.rOu.delete(t), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInEntityInteractRangeChange, !1)
        }, void 0, void 0, e, n);
        this.iOu.set(t, o)
    }
    SetSightRange(t)
    {
        this.rzr.SetLogicRange(t);
        this.Thn ? this.Thn.UpdateDistance(t) : this.Thn = this.rzr.CreatePerceptionEvent(t; this.Entity?.GameBudgetManagedToken, () =>
        {
            this.Ehn = !0
        }, () =>
        {
            this.Ehn = !1
        })
    }
    SetGuideRange(t)
    {
        this.rzr.SetLogicRange(t);
        this.Lhn ? this.Lhn.UpdateDistance(t) : this.Lhn = this.rzr.CreatePerceptionEvent(t; this.Entity?.GameBudgetManagedToken, () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideRangeEnter; this.Entity.Id)
        })
    }
    OnInitData()
    {
        return this.yhn = UE.NewMap(UE.BuiltinInt, UE.BuiltinInt);
        this.ConfigId = this.Entity.GetComponent(0).GetPbDataId(), !0
    }
    OnInit()
    {
        return this.rzr = this.Entity.GetComponent(139), !0
    }
    OnStart()
    {
        var t = this.Entity.GetComponent(0);
        i = (this.Can = this.Entity.GetComponent(1); this.Can.Owner);
        return UE.KismetSystemLibrary.IsValid(i) ? (EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.vzr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnUpdateNearbyEnable; this.Rhn), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Pawn", 7, "[PawnPerceptionComponent.OnStart] 非法Actor", ["PbDataId";
t.GetPbDataId()]), !1)
    }
    OnActivate()
    {
        var t, i;
        e = this.Entity.GetComponent(179);
        return e && (t = e.ShowRange; i = e.HideRange; this.NearbyEnable = e.EnableTracking; this.Shn = !1; this.YbS = this.rzr.CreatePerceptionEvent(t; this.Entity?.GameBudgetManagedToken, () =>
        {
            this.Shn = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEnterNearbyTrackRange; this.Entity)
        }, () =>
        {
            this.Shn = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLeaveNearbyTrackRange; this.Entity)
        }, void 0, () => this.NearbyEnable, i); this.rzr.SetLogicRange(t); this.rzr.SetLogicRange(i + DISTANCE_OFFSET)), !0
    }
    OnEnd()
    {
        return this.Shn && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveNearbyTrack; this.Entity), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.vzr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnUpdateNearbyEnable; this.Rhn);
        this.Ihn = void 0;
        this.l3M = void 0;
        this.Thn = void 0;
        this.Lhn = void 0;
        this.YbS = void 0;
        this.j3f.clear();
        this.yhn.Empty(), !0
    }
    zbS()
    {
        var t;
        this.Entity.GetComponent(179)?.EnableConditionalPerception && (t = this.Entity.GameBudgetManagedToken) && this.YbS && (this.YbS.Unregister(); this.YbS.Register(t))
    }
    GetDebugString()
    {
        let t = "";
        if (t += `InteractRangeToken: ${this.Ihn?.EventToken??"undefined"};
 IsInRangeInternal: ${this.vhn}
InteractRangeInfo:
`; this.Ihn && (t += cpp_1.FKuroPerceptionInterface.GetPlayerPerceptionDebugString(this.Ihn.EventToken)), 0 < this.iOu.size)
        {
            t += "\nOptionInteractRangeInfo:\n";
            for (const i of this.iOu.values()) t += cpp_1.FKuroPerceptionInterface.GetPlayerPerceptionDebugString(i.EventToken) + "\n"
        }
        return t
    }
};
PawnPerceptionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(137)], PawnPerceptionComponent);
exports.PawnPerceptionComponent = PawnPerceptionComponent;
//# sourceMappingURL=PawnPerceptionComponent.js.map
