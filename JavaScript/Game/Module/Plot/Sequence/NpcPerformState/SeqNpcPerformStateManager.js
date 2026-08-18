"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SeqNpcPerformStateManager = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../Manager/ModelManager");
AssistedWalkSeqStateHandler_1 = require("./AssistedWalkSeqStateHandler");
CancelAssistedWalkSeqStateHandler_1 = require("./CancelAssistedWalkSeqStateHandler");
HoldingHandsSeqStateHandler_1 = require("./HoldingHandsSeqStateHandler");
class SeqNpcPerformStateManager
{
    constructor()
    {}
    static Afy()
    {
        SeqNpcPerformStateManager.S_e || (SeqNpcPerformStateManager.S_e = !0, SeqNpcPerformStateManager.pUr(new HoldingHandsSeqStateHandler_1.HoldingHandsSeqStateHandler), SeqNpcPerformStateManager.pUr(new AssistedWalkSeqStateHandler_1.AssistedWalkSeqStateHandler), SeqNpcPerformStateManager.pUr(new CancelAssistedWalkSeqStateHandler_1.CancelAssistedWalkSeqStateHandler))
    }
    static pUr(e)
    {
        SeqNpcPerformStateManager.Dfy.set(e.PerformType, e), SeqNpcPerformStateManager.Ufy.set(e.RelationType, e)
    }
    static Capture(e, a)
    {
        SeqNpcPerformStateManager.Afy();
        e = SeqNpcPerformStateManager.Dfy.get(e);
        if (e) return e.Capture(a)
    }
    static OnBattleCharacterHidden(e)
    {
        SeqNpcPerformStateManager.Afy();
        var a = ModelManager_1.ModelManager.SequenceModel?.NpcRelationMap;
        if (a)
            for (var [, r] of a) SeqNpcPerformStateManager.Ufy.get(r.RelationType)?.OnBattleCharacterHidden(r, e)
    }
    static Restore(e, a)
    {
        SeqNpcPerformStateManager.Afy();
        var r = SeqNpcPerformStateManager.Ufy.get(e.RelationType);
        r ? r.Restore(e, a) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "[SeqNpcPerformState] Restore 未注册的关系类型", ["RelationType", e.RelationType])
    }
}(exports.SeqNpcPerformStateManager = SeqNpcPerformStateManager).Dfy = new Map;
SeqNpcPerformStateManager.Ufy = new Map;
SeqNpcPerformStateManager.S_e = !1;
//# sourceMappingURL=SeqNpcPerformStateManager.js.map
