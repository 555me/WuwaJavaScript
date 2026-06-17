"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoExp = void 0;
class KurotatoExp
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
    get RoleLevel()
    {

        return this.rolelevel()
    }
    get ActivityId()
    {

        return this.activityid()
    }
    get LevelExp()
    {

        return this.levelexp()
    }
    get Type()
    {

        return this.type()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsKurotatoExp(t, i)
    {

        return (i || new KurotatoExp).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rolelevel()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelexp()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
}
exports.KurotatoExp = KurotatoExp;
//# sourceMappingURL=KurotatoExp.js.map
