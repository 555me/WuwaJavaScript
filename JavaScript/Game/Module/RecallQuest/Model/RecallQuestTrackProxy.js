"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallQuestTrackProxy = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class RecallQuestTrackProxy
{
    constructor()
    {
        this._nv = void 0
    }
    GetTrack()
    {
        return this._nv
    }
    SetTrack(e)
    {
        this._nv = e
    }
    Accept(e)
    {
        return 15 === e.Type || (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 27, "[Recall] 拒收非 Recall 任务的追踪请求", ["任务Id", e.Id], ["Type", e.Type]), !1)
    }
}
exports.RecallQuestTrackProxy = RecallQuestTrackProxy;
//# sourceMappingURL=RecallQuestTrackProxy.js.map
