"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallData = exports.RecallQuestDefine = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
class RecallQuestDefine
{
    static ToStatus(t)
    {
        return t
    }
    static ToProtoQuestState(t)
    {
        return t
    }
    static ToQuestUpdateReason(t)
    {
        return t
    }
    static IsFinish(t)
    {
        return t === Protocol_1.Aki.Protocol.hTs.a3_
    }
}
exports.RecallQuestDefine = RecallQuestDefine;
class RecallData
{
    constructor(t, e)
    {
        this.RecallId = 0;
        this.Status = 0;
        this.RecallId = t;
        this.Status = e
    }
}
exports.RecallData = RecallData;
//# sourceMappingURL=RecallQuestDefine.js.map
