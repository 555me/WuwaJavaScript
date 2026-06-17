"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringFestivalUnlock = void 0;
class SpringFestivalUnlock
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
    get ConditionGroup()
    {

        return this.conditiongroup()
    }
    get OpenDay()
    {

        return this.openday()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSpringFestivalUnlock(t, i)
    {

        return (i || new SpringFestivalUnlock).__init(t.readInt32(t.position()) + t.position(), t)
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
    conditiongroup()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    openday()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SpringFestivalUnlock = SpringFestivalUnlock;
//# sourceMappingURL=SpringFestivalUnlock.js.map
