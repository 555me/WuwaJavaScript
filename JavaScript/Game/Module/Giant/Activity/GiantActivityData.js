"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantActivityData = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityData_1 = require("../../Activity/ActivityData");
GiantConfig_1 = require("../GiantConfig");
class GiantActivityData extends ActivityData_1.ActivityBaseData
{
    PhraseEx(t)
    {
        var i;
        t = t.btS;
        void 0 !== t && void 0 !== (i = ModelManager_1.ModelManager.GiantModel) && (i.SetActivityId(this.Id); i.SetGotRewardIds(t.DtS); i.SetInteractedNodeIds(t.FsS); i.SetTotalStableValue(t.PtS))
    }
    GetExDataRedPointShowState()
    {
        if (!this.GetPreGuideQuestFinishState()) return !1;
        if (void 0 === ModelManager_1.ModelManager.GiantModel) return !1;
        for (const t of [Protocol_1.Aki.Protocol.Eby.Proto_Fire, Protocol_1.Aki.Protocol.Eby.Proto_Water, Protocol_1.Aki.Protocol.Eby.Proto_Wood])
            if (GiantConfig_1.GiantConfig.CanEcoLevelUp(t) || GiantConfig_1.GiantConfig.HasNewAccessForEco(t)) return !0;
        return GiantConfig_1.GiantConfig.HasClaimableNode() || GiantConfig_1.GiantConfig.HasUnreadActivatedNode()
    }
    GetExDataFinishShowState()
    {
        return GiantConfig_1.GiantConfig.IsActivityAllFinished()
    }
}
exports.GiantActivityData = GiantActivityData;
//# sourceMappingURL=GiantActivityData.js.map
