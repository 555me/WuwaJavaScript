"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ChatPartner = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ChatPartner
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
    get Icon()
    {

        return this.icon()
    }
    get IconMid()
    {

        return this.iconmid()
    }
    get IconSmall()
    {

        return this.iconsmall()
    }
    get Name()
    {

        return this.name()
    }
    get IsGroupChat()
    {

        return this.isgroupchat()
    }
    get Desc()
    {

        return this.desc()
    }
    get PeopleNum()
    {

        return this.peoplenum()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsChatPartner(t, s)
    {

        return (s || new ChatPartner).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    iconmid(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    iconsmall(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isgroupchat()
    {

        var t = this.J7.__offset(this.z7, 14);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    peoplenum()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.ChatPartner = ChatPartner;
//# sourceMappingURL=ChatPartner.js.map
