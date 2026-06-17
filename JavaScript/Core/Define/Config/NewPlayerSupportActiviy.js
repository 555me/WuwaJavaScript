"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NewPlayerSupportActiviy = void 0;
class NewPlayerSupportActiviy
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
    get ContinueDays()
    {

        return this.continuedays()
    }
    get EnableTime()
    {

        return this.enabletime()
    }
    get EnableMaxLv()
    {

        return this.enablemaxlv()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsNewPlayerSupportActiviy(t, i)
    {

        return (i || new NewPlayerSupportActiviy).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    continuedays()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    enabletime()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    enablemaxlv()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
}
exports.NewPlayerSupportActiviy = NewPlayerSupportActiviy;
//# sourceMappingURL=NewPlayerSupportActiviy.js.map
