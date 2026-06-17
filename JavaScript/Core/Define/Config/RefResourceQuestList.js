"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RefResourceQuestList = void 0;
class RefResourceQuestList
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get BitId()
    {

        return this.bitid()
    }
    get QuestId()
    {

        return this.questid()
    }
    get HasRefResource()
    {

        return this.hasrefresource()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRefResourceQuestList(t, s)
    {

        return (s || new RefResourceQuestList).__init(t.readInt32(t.position()) + t.position(), t)
    }
    bitid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    hasrefresource()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RefResourceQuestList = RefResourceQuestList;
//# sourceMappingURL=RefResourceQuestList.js.map
