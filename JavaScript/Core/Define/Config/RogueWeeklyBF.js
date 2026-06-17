"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueWeeklyBF = void 0;
class RogueWeeklyBF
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
    get ExchangeRewardId()
    {

        return this.exchangerewardid()
    }
    get SilentAreaDetectionId()
    {

        return this.silentareadetectionid()
    }
    get ShowItemId()
    {

        return this.showitemid()
    }
    get SortId()
    {

        return this.sortid()
    }
    get IconId1()
    {

        return this.iconid1()
    }
    get IconId2()
    {

        return this.iconid2()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRogueWeeklyBF(t, e)
    {

        return (e || new RogueWeeklyBF).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    exchangerewardid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    silentareadetectionid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showitemid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    iconid1()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    iconid2()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RogueWeeklyBF = RogueWeeklyBF;
//# sourceMappingURL=RogueWeeklyBF.js.map
