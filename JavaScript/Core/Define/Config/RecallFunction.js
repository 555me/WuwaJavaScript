"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallFunction = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RecallFunction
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
    get FunctionId()
    {
        return this.functionid()
    }
    get NeedFinishQuestIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.needfinishquestidsLength(); this.needfinishquestids, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRecallFunction(t, i)
    {
        return (i || new RecallFunction).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    functionid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetNeedfinishquestidsAt(t)
    {
        return this.needfinishquestids(t)
    }
    needfinishquestids(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    needfinishquestidsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    needfinishquestidsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RecallFunction = RecallFunction;
//# sourceMappingURL=RecallFunction.js.map
