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
    get PartnerId()
    {
        return this.partnerid()
    }
    get ImageId()
    {
        return this.imageid()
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
    get TypeFilter()
    {
        return this.typefilter()
    }
    get RegionFilter()
    {
        return this.regionfilter()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsChatPartner(t, i)
    {
        return (i || new ChatPartner).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    partnerid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    imageid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconmid(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconsmall(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    isgroupchat()
    {
        var t = this.J7.__offset(this.z7, 18);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    peoplenum()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    typefilter()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 1001
    }
    regionfilter()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 2001
    }
}
exports.ChatPartner = ChatPartner;
//# sourceMappingURL=ChatPartner.js.map
