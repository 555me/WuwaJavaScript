"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityAction = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicStringString_1 = require("./SubType/DicStringString");
class ActivityAction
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
    get ActionType()
    {
        return this.actiontype()
    }
    get ActionParams()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.actionparamsLength(); this.actionparamsKey; this.actionparamsValue, this)
    }
    actionparamsKey(t)
    {
        return this.actionparams(t)?.key()
    }
    actionparamsValue(t)
    {
        return this.actionparams(t)?.value()
    }
    get Priority()
    {
        return this.priority()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsActivityAction(t, i)
    {
        return (i || new ActivityAction).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    actiontype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetActionparamsAt(t, i)
    {
        return this.actionparams(t)
    }
    actionparams(t, i)
    {
        var r = this.J7.__offset(this.z7, 8);
        return r ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + r) + 4 * t); this.J7) : null
    }
    actionparamsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    priority()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.ActivityAction = ActivityAction;
//# sourceMappingURL=ActivityAction.js.map
