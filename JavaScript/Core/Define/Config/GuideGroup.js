"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuideGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntPair_1 = require("./SubType/IntPair");
class GuideGroup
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
    get Step()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.stepLength(); this.step, this)
    }
    get MultiPlatformStep()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.multiplatformstepLength(); this.multiplatformstep, this)
    }
    get OpenLimitActivityCondition()
    {
        return this.openlimitactivitycondition()
    }
    get OpenLimitCondition()
    {
        return this.openlimitcondition()
    }
    get AutoOpenActivityCondition()
    {
        return this.autoopenactivitycondition()
    }
    get AutoOpenCondition()
    {
        return this.autoopencondition()
    }
    get LimitRepeat()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.limitrepeatLength(); this.limitrepeat, this)
    }
    get DungeonId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dungeonidLength(); this.dungeonid, this)
    }
    get DungeonSets()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dungeonsetsLength(); this.dungeonsets, this)
    }
    get DungeonTypes()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dungeontypesLength(); this.dungeontypes, this)
    }
    get ResetInDungeon()
    {
        return this.resetindungeon()
    }
    get OnlineMode()
    {
        return this.onlinemode()
    }
    get Priority()
    {
        return this.priority()
    }
    get PriorityBreakExclude()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.prioritybreakexcludeLength(); this.prioritybreakexclude, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsGuideGroup(t, i)
    {
        return (i || new GuideGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetStepAt(t)
    {
        return this.step(t)
    }
    step(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    stepLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    stepArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetMultiplatformstepAt(t)
    {
        return this.multiplatformstep(t)
    }
    multiplatformstep(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    multiplatformstepLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    multiplatformstepArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    openlimitactivitycondition()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    openlimitcondition()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    autoopenactivitycondition()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    autoopencondition()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetLimitrepeatAt(t)
    {
        return this.limitrepeat(t)
    }
    limitrepeat(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    limitrepeatLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    limitrepeatArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDungeonidAt(t)
    {
        return this.dungeonid(t)
    }
    dungeonid(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    dungeonidLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dungeonidArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDungeonsetsAt(t)
    {
        return this.dungeonsets(t)
    }
    dungeonsets(t, i)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    dungeonsetsLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetDungeontypesAt(t, i)
    {
        return this.dungeontypes(t)
    }
    dungeontypes(t, i)
    {
        var s = this.J7.__offset(this.z7, 24);
        return s ? (i || new IntPair_1.IntPair).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    dungeontypesLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    resetindungeon()
    {
        var t = this.J7.__offset(this.z7, 26);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    onlinemode()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    priority()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPrioritybreakexcludeAt(t)
    {
        return this.prioritybreakexclude(t)
    }
    prioritybreakexclude(t)
    {
        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    prioritybreakexcludeLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    prioritybreakexcludeArray()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.GuideGroup = GuideGroup;
//# sourceMappingURL=GuideGroup.js.map
