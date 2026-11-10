"use strict";
var SceneItemAttachTargetComponent_1;
__decorate = this && this.__decorate || function (t, e, i, n)
{
    var a;
    s = arguments.length;
    h = s < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, n);
    else
        for (var o = t.length - 1; 0 <= o; o--)(a = t[o]) && (h = (s < 3 ? a(h) : 3 < s ? a(e, i, h) : a(e, i)) || h);
    return 3 < s && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemAttachTargetComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
SceneItemDynamicAttachTargetComponent_1 = require("./SceneItemDynamicAttachTargetComponent");
let SceneItemAttachTargetComponent = SceneItemAttachTargetComponent_1 = class SceneItemAttachTargetComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Lo = void 0;
        this.EIe = void 0;
        this.oln = void 0;
        this.rln = void 0;
        this.nln = void 0;
        this.Iln = void 0;
        this.zOc = void 0;
        this.Hte = void 0;
        this.Gce = void 0;
        this.qLy = !1;
        this.OLy = !1;
        this.FLy = void 0;
        this.NLy = () =>
        {
            this.VLy()
        };
        this.gi1 = () =>
        {
            this.VLy();
            this.qLy = !0
        };
        this.Ci1 = () =>
        {
            this.VLy();
            var t = this.qLy;
            this.qLy = !1, t || this.OLy || (t = this.HLy())?.SplineEntityId && this.FLy === t.SplineEntityId && this.jLy()
        }
    }
    static get Dependencies()
    {
        return [224, 0]
    }
    OnInitData(t)
    {
        t = t.GetParam(SceneItemAttachTargetComponent_1)[0];
        if (this.Lo = t; this.EIe = this.Entity.GetComponent(0); this.$Ly() || this.Lo?.AttachTarget)
        {
            switch (this.Iln = new SceneItemDynamicAttachTargetComponent_1.AttachParam; this.Lo.PosRule)
            {
                case "Absolute":
                    this.Iln.PosAbsolute = !0;
                    this.Iln.PosAttachType = 1;
                    break;
                case "AlignTarget":
                    this.Iln.PosAbsolute = !1;
                    this.Iln.PosAttachType = 2;
                    break;
                default:
                    this.Iln.PosAbsolute = !1;
                    this.Iln.PosAttachType = 3
            }
            switch (this.Lo.RotRule)
            {
                case "Absolute":
                    this.Iln.RotAbsolute = !0;
                    this.Iln.RotAttachType = 1;
                    break;
                case "AlignTarget":
                    this.Iln.RotAbsolute = !1;
                    this.Iln.RotAttachType = 2;
                    break;
                default:
                    this.Iln.RotAbsolute = !1;
                    this.Iln.RotAttachType = 3
            }
            switch (this.Lo.AttachTarget?.Type)
            {
                case "Entity":
                    this.oln = this.Lo.AttachTarget.EntityId;
                    this.rln = this.Lo.AttachTarget.AttachPoint;
                    this.Lo.AttachTarget?.PosOffset && (this.Iln.PosAttachType = 2; this.Iln.PosAttachOffset = Vector_1.Vector.Create(this.Lo.AttachTarget.PosOffset.X ?? 0; this.Lo.AttachTarget.PosOffset.Y ?? 0; this.Lo.AttachTarget.PosOffset.Z ?? 0));
                    break;
                case "Actor":
                    var e = this.Lo.AttachTarget.ActorRef.PathName.split(".");
                    if (e.length < 3) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[SceneItemAttachTargetComponent] Invalid ActorRefConfig", ["PbDataId:";
this.EIe?.GetPbDataId()]), !1;
                    this.nln = e[1] + "." + e[2]
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[SceneItemAttachTargetComponent]附加目标配置无效，请联系对应策划检查配置", ["PbDataId:";
this.EIe?.GetPbDataId()]);
        return !0
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(224);
        this.Hte ? this.WLy() && (this.Gce = this.Entity.GetComponent(146), !this.Gce) ? (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[SceneItemAttachTargetComponent] Invalid MoveComp", ["PbDataId:";
this.EIe?.GetPbDataId()]), !1) : !!this.$Ly() || (this.zOc = this.Entity.GetComponent(143), !!this.zOc) || (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[SceneItemAttachTargetComponent] Invalid DynamicAttachComp", ["PbDataId:";
this.EIe?.GetPbDataId()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[SceneItemAttachTargetComponent] Invalid ActorComp", ["PbDataId:";
this.EIe?.GetPbDataId()]), !1)
    }
    OnActivate()
    {
        this.WLy() ? this.Si1() : this.jLy()
    }
    OnEnd()
    {
        return this.OLy ? this.KLy() : this.zOc && this.pln(), EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), !0
    }
    WLy()
    {
        return "OnMoveWithSplineEnd" === this.Lo?.AttachTiming?.Type
    }
    $Ly()
    {
        return "SpecialRuleSwordRail" === this.Lo?.PosRule || "SpecialRuleSwordRail" === this.Lo?.RotRule
    }
    HLy()
    {
        if (this.WLy()) return this.Lo?.AttachTiming
    }
    Si1()
    {
        var t = this.HLy();
        t?.SplineEntityId ? (this.VLy(), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveStarted; this.NLy) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveStarted; this.NLy), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveBroken; this.gi1) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveBroken; this.gi1), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveStopped; this.Ci1) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveStopped; this.Ci1)) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[SceneItemAttachTargetComponent] OnMoveWithSplineEnd AttachTiming SplineEntityId invalid", ["PbDataId:";
this.EIe?.GetPbDataId()], ["SplineEntityId", t?.SplineEntityId])
    }
    VLy()
    {
        var t = this.Gce?.GetCurSplineMoveTask();
        t && (this.FLy = t.SplineEntityId)
    }
    QLy()
    {
        var t;
        e = this.Hte?.Owner;
        e?.IsValid() ? (t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.GetComponent(1)?.Owner)?.IsValid() ? this.OLy = ControllerHolder_1.ControllerHolder.AttachToActorController.AttachToActor(e, t, 2, "SceneItemAttachTargetComponent.AttachBySpecialRuleSwordRail", void 0, 1, 1, 1, !1, !0, !1, !0, !1) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[SceneItemAttachTargetComponent] SpecialRuleSwordRail target actor invalid", ["PbDataId:";
this.EIe?.GetPbDataId()]) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[SceneItemAttachTargetComponent] SceneItemActor invalid", ["PbDataId:";
this.EIe?.GetPbDataId()])
    }
    jLy()
    {
        this.$Ly() ? this.QLy() : this.fln()
    }
    KLy()
    {
        var t = this.Hte?.Owner;
        t?.IsValid() && ControllerHolder_1.ControllerHolder.AttachToActorController.DetachActor(t, !1, "SceneItemAttachTargetComponent.DetachBySpecialRuleSwordRail", 1, 1, 1) && (this.OLy = !1)
    }
    fln()
    {
        switch (this.Lo?.AttachTarget?.Type)
        {
            case "Entity":
                this.zOc.RegEntityTarget(this.oln; this.rln; this.Iln, "[SceneItemAttachTargetComponent] HandleTargetAttach");
                break;
            case "Actor":
                this.zOc.RegRefActorTarget(this.nln; this.Iln, "[SceneItemAttachTargetComponent] HandleTargetAttach")
        }
    }
    pln()
    {
        switch (this.Lo?.AttachTarget?.Type)
        {
            case "Entity":
            case "Actor":
                this.zOc.UnRegTarget("[SceneItemAttachTargetComponent] HandleTargetDetach")
        }
    }
};
SceneItemAttachTargetComponent = SceneItemAttachTargetComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(142)], SceneItemAttachTargetComponent);
exports.SceneItemAttachTargetComponent = SceneItemAttachTargetComponent;
//# sourceMappingURL=SceneItemAttachTargetComponent.js.map
