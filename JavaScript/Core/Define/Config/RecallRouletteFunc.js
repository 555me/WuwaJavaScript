"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallRouletteFunc = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RecallRouletteFunc
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get FunctionId()
    {
        return this.functionid()
    }
    get NeedFinishQuestIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.needfinishquestidsLength(); this.needfinishquestids, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRecallRouletteFunc(t, s)
    {
        return (s || new RecallRouletteFunc).__init(t.readInt32(t.position()) + t.position(), t)
    }
    functionid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetNeedfinishquestidsAt(t)
    {
        return this.needfinishquestids(t)
    }
    needfinishquestids(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    needfinishquestidsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    needfinishquestidsArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RecallRouletteFunc = RecallRouletteFunc;
//# sourceMappingURL=RecallRouletteFunc.js.map
