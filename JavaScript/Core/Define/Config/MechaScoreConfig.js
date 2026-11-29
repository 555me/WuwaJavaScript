"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaScoreConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaScoreConfig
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
    get GroupId()
    {
        return this.groupid()
    }
    get ScoreEventType()
    {
        return this.scoreeventtype()
    }
    get FrameEventType()
    {
        return this.frameeventtype()
    }
    get FrameEventId()
    {
        return this.frameeventid()
    }
    get TagName()
    {
        return this.tagname()
    }
    get TagScoreType()
    {
        return this.tagscoretype()
    }
    get TriggerInterval()
    {
        return this.triggerinterval()
    }
    get ScoreValue()
    {
        return this.scorevalue()
    }
    get UiStyleType()
    {
        return this.uistyletype()
    }
    get WwiseEventName()
    {
        return this.wwiseeventname()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMechaScoreConfig(t, e)
    {
        return (e || new MechaScoreConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scoreeventtype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    frameeventtype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    frameeventid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tagname(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    tagscoretype()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    triggerinterval()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scorevalue()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uistyletype()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wwiseeventname(t)
    {
        var e = this.J7.__offset(this.z7, 24);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.MechaScoreConfig = MechaScoreConfig;
//# sourceMappingURL=MechaScoreConfig.js.map
