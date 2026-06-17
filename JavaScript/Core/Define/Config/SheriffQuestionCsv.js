"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffQuestionCsv = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SheriffQuestionCsv
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {
        return this.id()
    }
    get QuestionDesc()
    {
        return this.questiondesc()
    }
    get EnterFlowStateId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.enterflowstateidLength(); this.enterflowstateid, this)
    }
    get NeedClueCount()
    {
        return this.needcluecount()
    }
    get FailResultDesc()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.failresultdescLength(); this.failresultdesc, this)
    }
    get SoftPityCount()
    {
        return this.softpitycount()
    }
    get SoftPityClueIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.softpityclueidsLength(); this.softpityclueids, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSheriffQuestionCsv(t, s)
    {
        return (s || new SheriffQuestionCsv).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questiondesc(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetEnterflowstateidAt(t)
    {
        return this.enterflowstateid(t)
    }
    enterflowstateid(t, s)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    enterflowstateidLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    needcluecount()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFailresultdescAt(t)
    {
        return this.failresultdesc(t)
    }
    failresultdesc(t, s)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    failresultdescLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    softpitycount()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSoftpityclueidsAt(t)
    {
        return this.softpityclueids(t)
    }
    softpityclueids(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    softpityclueidsLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    softpityclueidsArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.SheriffQuestionCsv = SheriffQuestionCsv;
//# sourceMappingURL=SheriffQuestionCsv.js.map
