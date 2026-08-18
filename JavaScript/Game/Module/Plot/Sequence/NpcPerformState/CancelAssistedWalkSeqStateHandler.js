"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CancelAssistedWalkSeqStateHandler = exports.CancelAssistedWalkSeqRelation = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
AssistedWalkUtils_1 = require("../../../../NewWorld/Character/Common/Component/Move/AssistedWalk/AssistedWalkUtils");
AttachMoveUtils_1 = require("../../../../NewWorld/Character/Common/Component/Move/AttachMove/AttachMoveUtils");
NpcRelationDefine_1 = require("../../../../NewWorld/Character/Npc/Datas/NpcRelationDefine");
SeqNpcPerformStateHandler_1 = require("./SeqNpcPerformStateHandler");
class CancelAssistedWalkSeqRelation extends NpcRelationDefine_1.NpcRelation
{
    constructor()
    {
        super(...arguments);
        this.RelationType = 4;
        this.Key = ""
    }
}
exports.CancelAssistedWalkSeqRelation = CancelAssistedWalkSeqRelation;
class CancelAssistedWalkSeqStateHandler extends SeqNpcPerformStateHandler_1.SeqNpcPerformStateHandler
{
    get PerformType()
    {
        return 7
    }
    get RelationType()
    {
        return 4
    }
    Capture(e)
    {
        var t;
        if (AttachMoveUtils_1.AttachMoveUtils.GetRelation(e)) return (t = new CancelAssistedWalkSeqRelation).Key = e, t;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "[SeqNpcPerformState] 取消搀扶登记失败：关系表中查不到 Key", ["Key", e])
    }
    OnBattleCharacterHidden(e, t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 75, "[SeqNpcPerformState] 实机角色隐藏后解除搀扶", ["Key", e.Key], ["Reason", t]), AssistedWalkUtils_1.AssistedWalkUtils.RequestStopAssistedWalk(e.Key, t)
    }
    Restore(e, t)
    {
        AttachMoveUtils_1.AttachMoveUtils.GetRelation(e.Key) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "[SeqNpcPerformState] 取消搀扶兜底补解", ["Key", e.Key]), AssistedWalkUtils_1.AssistedWalkUtils.RequestStopAssistedWalk(e.Key, t))
    }
}
exports.CancelAssistedWalkSeqStateHandler = CancelAssistedWalkSeqStateHandler;
//# sourceMappingURL=CancelAssistedWalkSeqStateHandler.js.map
