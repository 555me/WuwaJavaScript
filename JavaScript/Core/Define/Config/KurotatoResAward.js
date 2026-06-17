"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoResAward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoResAward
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
    get AwardType()
    {

        return this.awardtype()
    }
    get DropId()
    {

        return this.dropid()
    }
    get TabId()
    {

        return this.tabid()
    }
    get Desc()
    {

        return this.desc()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsKurotatoResAward(t, s)
    {

        return (s || new KurotatoResAward).__init(t.readInt32(t.position()) + t.position(), t)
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
    awardtype()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tabid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.KurotatoResAward = KurotatoResAward;
//# sourceMappingURL=KurotatoResAward.js.map
