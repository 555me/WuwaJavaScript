"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolExam = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolExam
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
    get InstanceId()
    {
        return this.instanceid()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get ExamType()
    {
        return this.examtype()
    }
    get AttrMax()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.attrmaxLength(); this.attrmax, this)
    }
    get AttrWeight()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.attrweightLength(); this.attrweight, this)
    }
    get ScoreMin()
    {
        return this.scoremin()
    }
    get ScoreMax()
    {
        return this.scoremax()
    }
    get ScoreRankGroupId()
    {
        return this.scorerankgroupid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolExam(t, i)
    {
        return (i || new SolarSchoolExam).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instanceid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    examtype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAttrmaxAt(t)
    {
        return this.attrmax(t)
    }
    attrmax(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    attrmaxLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attrmaxArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetAttrweightAt(t)
    {
        return this.attrweight(t)
    }
    attrweight(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    attrweightLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attrweightArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    scoremin()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scoremax()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scorerankgroupid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SolarSchoolExam = SolarSchoolExam;
//# sourceMappingURL=SolarSchoolExam.js.map
