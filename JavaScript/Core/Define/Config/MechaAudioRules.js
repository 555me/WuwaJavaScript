"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaAudioRules = void 0;
class MechaAudioRules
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
    get CharacterColdTime()
    {
        return this.charactercoldtime()
    }
    get PostProbability()
    {
        return this.postprobability()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMechaAudioRules(t, s)
    {
        return (s || new MechaAudioRules).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    charactercoldtime()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    postprobability()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 100
    }
}
exports.MechaAudioRules = MechaAudioRules;
//# sourceMappingURL=MechaAudioRules.js.map
