"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkillAudioEvent = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SkillAudioEvent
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
    get EventName()
    {

        return this.eventname()
    }
    get Remote()
    {

        return this.remote()
    }
    get PostProbability()
    {

        return this.postprobability()
    }
    get ActorColdTime()
    {

        return this.actorcoldtime()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSkillAudioEvent(t, i)
    {

        return (i || new SkillAudioEvent).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    eventname(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    remote()
    {

        var t = this.J7.__offset(this.z7, 8);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    postprobability()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 100
    }
    actorcoldtime()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SkillAudioEvent = SkillAudioEvent;
//# sourceMappingURL=SkillAudioEvent.js.map
