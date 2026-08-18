"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HoldingHandsSeqStateHandler = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../Manager/ModelManager");
HoldingHandsController_1 = require("../../../HoldHands/HoldingHandsController");
SeqNpcPerformStateHandler_1 = require("./SeqNpcPerformStateHandler");
class HoldingHandsSeqStateHandler extends SeqNpcPerformStateHandler_1.SeqNpcPerformStateHandler
{
    get PerformType()
    {
        return 0
    }
    get RelationType()
    {
        return 1
    }
    Capture(e)
    {
        return ModelManager_1.ModelManager.HoldingHandsModel.GetRelation(e)
    }
    Restore(e, r)
    {
        var o = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(e.Leader?.Entity);
        a = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(e.Follower?.Entity);
        o && a ? HoldingHandsController_1.HoldingHandsController.RequestHoldHands(e.Key, o, a, e.LeaderHandType, !1, !1, r) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "[SeqNpcPerformState] 牵手者获取失败", ["leaderHandle", o], ["followerHandle", a])
    }
}
exports.HoldingHandsSeqStateHandler = HoldingHandsSeqStateHandler;
//# sourceMappingURL=HoldingHandsSeqStateHandler.js.map
