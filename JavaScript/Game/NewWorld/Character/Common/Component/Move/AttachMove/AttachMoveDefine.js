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
        this.nHv = void 0;
        this.gVv = void 0;
        this.fVv = 0;
        this.sHv = !1;
        this.Zyy = void 0;
        this.eSy = 0
    }
    Init(t)
    {
        this.Hte = t.GetComponent(3);
        this.Gce = t.GetComponent(50);
        this.oRe = t.GetComponent(192);
        this.nHv = t.GetComponent(128)
    }
    IsAttached()
    {
        return this.sHv
    }
    GetLeader()
    {
        return this.gVv
    }
    AttachToLeader(t, o, e)
    {
        return !this.Hte?.Actor?.IsValid() || !t?.Actor.Mesh?.IsValid() || o.length < 1 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] AttachToLeader 失败：参数无效", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["AttachSocket", o]), !1) : (this.gVv = t; this.aHv(!1, "[AttachMove] AttachToLeader"); this.Gce?.SetLockedRotation(!0); this.hHv(t, o, e) ? this.sHv = !0 : (this.tSy("[AttachMove] AttachToLeader rollback"); this.Gce?.SetLockedRotation(!1); this.aHv(!0, "[AttachMove] AttachToLeader rollback"); this.gVv = void 0, !1))
    }
    DetachFromLeader()
    {
        this.sHv && (this.lHv(); this.tSy("[AttachMove] DetachFromLeader"); this.aHv(!0, "[AttachMove] DetachFromLeader"); this.Gce?.SetLockedRotation(!1); this.sHv = !1; this.gVv = void 0)
    }
    Dispose()
    {
        this.sHv && this.DetachFromLeader();
        this.Hte = void 0;
        this.Gce = void 0;
        this.oRe = void 0;
        this.nHv = void 0
    }
    hHv(t, o, e)
    {
        var h, i, s, r, a;
        return !!t.Actor.Mesh && (h = new UE.FName(o); i = t.Actor.Mesh.D_GetSocketTransform(h, 1); s = t.ActorTransform; s = UE.KismetMathLibrary.D_ComposeTransforms(i, s); e = e.ToUeTransform(); s = UE.KismetMathLibrary.D_ComposeTransforms(e, s); r = this.Hte.ActorTransform.GetTranslation(), (a = this.Hte.Actor.CharacterMovement)?.IsValid() && (this.Zyy = a.MovementMode; this.eSy = a.CustomMovementMode; a.SetMovementMode(0, 0)); this.Hte.Actor.D_K2_SetActorTransformForce(s, !1, void 0, !0), !!AttachToActorController_1.AttachToActorController.AttachToComponent(this.Hte.Actor, t.Actor.Mesh, 2, "FollowerAttachHelper.DoSocketAttach", h, 0, 0, 0, !1)) && ((a = this.Hte.Actor.RootComponent)?.IsValid() && a.D_K2_SetRelativeTransform(e, !1, void 0, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove] DoSocketAttach", ["AttachSocket", o], ["AttachRule", "KeepRelative"], ["SocketRTSActor_Loc";
i.GetTranslation()], ["AttachLocal_Loc";
e.GetTranslation()], ["RootRelative_Loc", a?.D_GetRelativeTransform().GetTranslation()], ["NpcLoc_Before", r], ["NpcLoc_Target";
s.GetTranslation()], ["NpcLoc_After";
this.Hte.ActorTransform.GetTranslation()]), !0)
    }
    lHv()
    {
        this.Hte?.Actor?.IsValid() && AttachToActorController_1.AttachToActorController.DetachActor(this.Hte.Actor, !1, "FollowerAttachHelper.DoDetach", 1, 1, 1)
    }
    tSy(t)
    {
        var o = this.Zyy;
        void 0 !== o && (this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: o,
            CustomMode: this.eSy,
            Context: t
        }); this.Zyy = void 0; this.eSy = 0)
    }
    aHv(t, o)
    {
        this.nHv && this.nHv.Valid && (t && this.fVv ? (this.nHv.Enable(this.fVv, o); this.fVv = 0; this.oRe?.ConsumeRootMotion()) : t || this.fVv || (this.fVv = this.nHv.Disable(o)))
    }
}
exports.FollowerAttachHelper = FollowerAttachHelper;
//# sourceMappingURL=AttachMoveDefine.js.map
