"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FeiXuePreheat = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FeiXuePreheat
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
    get ActivityId()
    {

        return this.activityid()
    }
    get DropId()
    {

        return this.dropid()
    }
    get QuestId()
    {

        return this.questid()
    }
    get QuestName()
    {

        return this.questname()
    }
    get QuestDesc()
    {

        return this.questdesc()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsFeiXuePreheat(t, e)
    {

        return (e || new FeiXuePreheat).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questname(t)
    {

        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    questdesc(t)
    {

        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.FeiXuePreheat = FeiXuePreheat;
//# sourceMappingURL=FeiXuePreheat.js.map
