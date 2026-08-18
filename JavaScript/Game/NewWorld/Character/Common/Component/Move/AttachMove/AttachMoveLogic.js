"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AttachMoveLogic = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
AttachMoveDefine_1 = require("./AttachMoveDefine");
class AttachMoveLogic
{
    constructor()
    {
        this.InState = !1;
        this.ExitCallback = void 0;
        this.Params = void 0;
        this.TagComp = void 0;
        this.AttachHelper = void 0
    }
    IsMoving()
    {
        return this.InState
    }
    UpdateMove(t)
    {}
    StopMoveWithCallback(t)
    {
        this.StopMove()
    }
    StopMove()
    {
        var t;
        this.InState && (this.AttachHelper && this.AttachHelper.DetachFromLeader(); this.RemoveTags(this.TagComp; this.Params?.GameplayTagList); this.InState = !1; this.Params = void 0; this.TagComp = void 0; this.AttachHelper = void 0; t = this.ExitCallback; this.ExitCallback = void 0, t?.())
    }
    Dispose()
    {
        this.StopMove()
    }
    StartHelpedAttachMoveWithData(t, e, i, o)
    {
        this.InState && this.StopMove();
        this.PrepareAttachMove(t, i, o);
        this.AddTags(this.TagComp; this.Params.GameplayTagList);
        this.ExecuteAttach(t, e)
    }
    PrepareAttachMove(t, e, i)
    {
        this.Params = new AttachMoveDefine_1.AttachMoveParams(e);
        this.TagComp = t.GetComponent(222);
        this.ExitCallback = i;
        this.InState = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove] PrepareAttachMove", ["PbDataId";
t.GetComponent(3)?.CreatureData.GetPbDataId()])
    }
    ExecuteAttach(t, e)
    {
        return this.Params ? (this.AttachHelper = new AttachMoveDefine_1.FollowerAttachHelper; this.AttachHelper.Init(t); this.AttachHelper.AttachToLeader(e; this.Params.AttachSocket; this.Params.AttachTransform) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove] ExecuteAttach", ["PbDataId";
t.GetComponent(3)?.CreatureData.GetPbDataId()]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] ExecuteAttach Attach 失败"); this.RemoveTags(this.TagComp; this.Params.GameplayTagList); this.AttachHelper = void 0; this.Params = void 0; this.TagComp = void 0; this.InState = !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] ExecuteAttach 未 Prepare"), !1)
    }
    StartAssistedWalk()
    {}
    EnterAssistedWalkIdle()
    {}
    EnterAssistedWalking()
    {}
    LeftAssistedWalking()
    {}
    AddTags(t, e)
    {
        if (t && this.Params && e && 0 !== e.length)
            for (const i of e) this.SetOnlyTag(t, i, !0, "AddTags")
    }
    RemoveTags(t, e)
    {
        if (t && this.Params && e && 0 !== e.length)
            for (const i of e) this.SetOnlyTag(t, i, !1, "RemoveTags")
    }
    SetOnlyTag(t, e, i, o)
    {
        t ? i && !t.HasTag(e) ? (t.AddTag(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove] SetOnlyTag AddTag", ["PbDataId", t.Entity.GetComponent(3)?.CreatureData.GetPbDataId()], ["tagId", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)], ["Context", o])) : !i && t.HasTag(e) && (t.RemoveTag(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[AttachMove] SetOnlyTag RemoveTag", ["PbDataId", t.Entity.GetComponent(3)?.CreatureData.GetPbDataId()], ["tagId", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)], ["Context", o]) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] SetOnlyTag tagComp 无效", ["Context", o])
    }
}
exports.AttachMoveLogic = AttachMoveLogic;
//# sourceMappingURL=AttachMoveLogic.js.map
