"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AttachMoveLogic = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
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
        this.InState && (this.AttachHelper && this.AttachHelper.DetachFromLeader(); this.RemoveTags(); this.InState = !1; this.Params = void 0; this.TagComp = void 0; this.AttachHelper = void 0; t = this.ExitCallback; this.ExitCallback = void 0, t?.())
    }
    Dispose()
    {
        this.StopMove()
    }
    StartHelpedAttachMoveWithData(t, e, i, s)
    {
        this.InState && this.StopMove();
        this.PrepareAttachMove(t, i, s);
        this.ExecuteAttach(t, e)
    }
    PrepareAttachMove(t, e, i)
    {
        this.Params = new AttachMoveDefine_1.AttachMoveParams(e);
        this.TagComp = t.GetComponent(222);
        this.ExitCallback = i;
        this.AddTags();
        this.InState = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove] PrepareAttachMove", ["PbDataId";
t.GetComponent(3)?.CreatureData.GetPbDataId()])
    }
    ExecuteAttach(t, e)
    {
        return this.Params ? (this.AttachHelper = new AttachMoveDefine_1.FollowerAttachHelper; this.AttachHelper.Init(t); this.AttachHelper.AttachToLeader(e; this.Params.AttachSocket; this.Params.AttachTransform) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove] ExecuteAttach", ["PbDataId";
t.GetComponent(3)?.CreatureData.GetPbDataId()]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] ExecuteAttach Attach 失败"); this.RemoveTags(); this.AttachHelper = void 0; this.Params = void 0; this.TagComp = void 0; this.InState = !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] ExecuteAttach 未 Prepare"), !1)
    }
    StartAssistedWalk()
    {}
    EnterAssistedWalkIdle()
    {}
    EnterAssistedWalking()
    {}
    LeftAssistedWalking()
    {}
    AddTags()
    {
        if (this.TagComp && this.Params)
            for (const t of this.Params.GameplayTagList) this.SetOnlyTag(this.TagComp, t, !0, "AddTags")
    }
    RemoveTags()
    {
        if (this.TagComp && this.Params)
            for (const t of this.Params.GameplayTagList) this.SetOnlyTag(this.TagComp, t, !1, "RemoveTags")
    }
    SetOnlyTag(t, e, i, s)
    {
        t ? i && !t.HasTag(e) ? t.AddTag(e) : !i && t.HasTag(e) && t.RemoveTag(e) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] SetOnlyTag tagComp 无效", ["Context", s])
    }
}
exports.AttachMoveLogic = AttachMoveLogic;
//# sourceMappingURL=AttachMoveLogic.js.map
