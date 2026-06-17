"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoadBookArea = void 0;
class RoadBookArea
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
    get UnLockCondition()
    {

        return this.unlockcondition()
    }
    get UnlockAccessId()
    {

        return this.unlockaccessid()
    }
    get Sort()
    {

        return this.sort()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoadBookArea(t, i)
    {

        return (i || new RoadBookArea).__init(t.readInt32(t.position()) + t.position(), t)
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
    unlockcondition()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockaccessid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sort()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RoadBookArea = RoadBookArea;
//# sourceMappingURL=RoadBookArea.js.map
