"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ShortMessage = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ShortMessage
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
    get WhichChat()
    {
        return this.whichchat()
    }
    get FlowParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.flowparamLength(); this.flowparam, this)
    }
    get TipType()
    {
        return this.tiptype()
    }
    get ListenQuestId()
    {
        return this.listenquestid()
    }
    get FinallPopType()
    {
        return this.finallpoptype()
    }
    get DropId()
    {
        return this.dropid()
    }
    get QuestId()
    {
        return this.questid()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get ActivityIcon()
    {
        return this.activityicon()
    }
    get ActivityPre()
    {
        return this.activitypre()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsShortMessage(t, i)
    {
        return (i || new ShortMessage).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    whichchat()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFlowparamAt(t)
    {
        return this.flowparam(t)
    }
    flowparam(t, i)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    flowparamLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    tiptype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    listenquestid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finallpoptype()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityicon(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    activitypre(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.ShortMessage = ShortMessage;
//# sourceMappingURL=ShortMessage.js.map
