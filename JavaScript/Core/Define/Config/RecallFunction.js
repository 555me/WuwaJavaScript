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
    get FunctionName()
    {
        return this.functionname()
    }
    get FunctionIcon()
    {
        return this.functionicon()
    }
    get Sort()
    {
        return this.sort()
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
    functionname(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    functionicon(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sort()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetNeedfinishquestidsAt(t)
    {
        return this.needfinishquestids(t)
    }
    needfinishquestids(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    needfinishquestidsLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    needfinishquestidsArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RecallFunction = RecallFunction;
//# sourceMappingURL=RecallFunction.js.map
