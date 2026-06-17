"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringFestivalSubTask = void 0;
class SpringFestivalSubTask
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
    get QuestId()
    {

        return this.questid()
    }
    get TrackEntity()
    {

        return this.trackentity()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSpringFestivalSubTask(t, s)
    {

        return (s || new SpringFestivalSubTask).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    trackentity()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SpringFestivalSubTask = SpringFestivalSubTask;
//# sourceMappingURL=SpringFestivalSubTask.js.map
