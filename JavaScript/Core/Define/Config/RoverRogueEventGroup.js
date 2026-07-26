"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueEventGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoverRogueEventGroup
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
    get ChoicePool()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.choicepoolLength(); this.choicepool, this)
    }
    get Num()
    {
        return this.num()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoverRogueEventGroup(t, i)
    {
        return (i || new RoverRogueEventGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetChoicepoolAt(t)
    {
        return this.choicepool(t)
    }
    choicepool(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    choicepoolLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    choicepoolArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    num()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 3
    }
}
exports.RoverRogueEventGroup = RoverRogueEventGroup;
//# sourceMappingURL=RoverRogueEventGroup.js.map
