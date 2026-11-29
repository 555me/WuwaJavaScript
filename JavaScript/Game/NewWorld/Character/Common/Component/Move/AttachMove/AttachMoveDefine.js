"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FollowerAttachHelper = exports.AttachMoveParams = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
Transform_1 = require("../../../../../../../Core/Utils/Math/Transform");
AttachToActorController_1 = require("../../../../../../World/Controller/AttachToActorController");
class AttachMoveParams
{
    constructor(o)
    {
        if (this.Debug = !1; this.GameplayTagList = []; this.AttachSocket = ""; this.AttachTransform = Transform_1.Transform.Create(), void 0 !== o)
        {
            this.Debug = o.Debug;
            this.AttachSocket = o.AttachSocket;
            this.AttachTransform.FromUeTransform(o.AttachTransform);
            for (let t = 0; t < o.GameplayTagList.GameplayTags.Num(); t++) this.GameplayTagList.push(o.GameplayTagList.GameplayTags.Get(t).TagId)
        }
    }
}
exports.AttachMoveParams = AttachMoveParams;
class FollowerAttachHelper
{
    constructor()
    {
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.fhy = void 0;
        this.fey = void 0;
        this.Cey = 0;
        this.Chy = !1;
        this.MwS = void 0;
        this.EwS = 0
    }
    Init(t)
    {
        this.Hte = t.GetComponent(3);
        this.Gce = t.GetComponent(51);
        this.oRe = t.GetComponent(196);
        this.fhy = t.GetComponent(131)
    }
    IsAttached()
    {
        return this.Chy
    }
    GetLeader()
    {
        return this.fey
    }
    AttachToLeader(t, o, e)
    {
        return !this.Hte?.Actor?.IsValid() || !t?.Actor.Mesh?.IsValid() || o.length < 1 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] AttachToLeader 失败：参数无效", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["AttachSocket", o]), !1) : (this.fey = t; this.phy(!1, "[AttachMove] AttachToLeader"); this.Gce?.SetLockedRotation(!0); this.vhy(t, o, e) ? this.Chy = !0 : (this.IwS("[AttachMove] AttachToLeader rollback"); this.Gce?.SetLockedRotation(!1); this.phy(!0, "[AttachMove] AttachToLeader rollback"); this.fey = void 0, !1))
    }
    DetachFromLeader()
    {
        this.Chy && (this.yhy(); this.IwS("[AttachMove] DetachFromLeader"); this.phy(!0, "[AttachMove] DetachFromLeader"); this.Gce?.SetLockedRotation(!1); this.Chy = !1; this.fey = void 0)
    }
    Dispose()
    {
        this.Chy && this.DetachFromLeader();
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.fhy = void 0
    }
    vhy(t, o, e)
    {
        var h, i, s, r, a;
        return !!t.Actor.Mesh && (h = new UE.FName(o); i = t.Actor.Mesh.D_GetSocketTransform(h, 1); s = t.ActorTransform; s = UE.KismetMathLibrary.D_ComposeTransforms(i, s); e = e.ToUeTransform(); s = UE.KismetMathLibrary.D_ComposeTransforms(e, s); r = this.Hte.ActorTransform.GetTranslation(), (a = this.Hte.Actor.CharacterMovement)?.IsValid() && (this.MwS = a.MovementMode; this.EwS = a.CustomMovementMode; a.SetMovementMode(0, 0)); this.Hte.Actor.D_K2_SetActorTransformForce(s, !1, void 0, !0), !!AttachToActorController_1.AttachToActorController.AttachToComponent(this.Hte.Actor, t.Actor.Mesh, 2, "FollowerAttachHelper.DoSocketAttach", h, 0, 0, 0, !1)) && ((a = this.Hte.Actor.RootComponent)?.IsValid() && a.D_K2_SetRelativeTransform(e, !1, void 0, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove] DoSocketAttach", ["AttachSocket", o], ["AttachRule", "KeepRelative"], ["SocketRTSActor_Loc";
i.GetTranslation()], ["AttachLocal_Loc";
e.GetTranslation()], ["RootRelative_Loc", a?.D_GetRelativeTransform().GetTranslation()], ["NpcLoc_Before", r], ["NpcLoc_Target";
s.GetTranslation()], ["NpcLoc_After";
this.Hte.ActorTransform.GetTranslation()]), !0)
    }
    yhy()
    {
        this.Hte?.Actor?.IsValid() && AttachToActorController_1.AttachToActorController.DetachActor(this.Hte.Actor, !1, "FollowerAttachHelper.DoDetach", 1, 1, 1)
    }
    IwS(t)
    {
        var o = this.MwS;
        void 0 !== o && (this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: o,
            CustomMode: this.EwS,
            Context: t
        }); this.MwS = void 0; this.EwS = 0)
    }
    phy(t, o)
    {
        this.fhy && this.fhy.Valid && (t && this.Cey ? (this.fhy.Enable(this.Cey, o); this.Cey = 0; this.oRe?.ConsumeRootMotion()) : t || this.Cey || (this.Cey = this.fhy.Disable(o)))
    }
}
exports.FollowerAttachHelper = FollowerAttachHelper;
//# sourceMappingURL=AttachMoveDefine.js.map
