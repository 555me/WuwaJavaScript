"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpeakerChange = void 0;
class SpeakerChange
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
    get PartnerBefore()
    {
        return this.partnerbefore()
    }
    get ImageId()
    {
        return this.imageid()
    }
    get SpeakerBefore()
    {
        return this.speakerbefore()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsSpeakerChange(t, e)
    {
        return (e || new SpeakerChange).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    partnerbefore()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    imageid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    speakerbefore()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SpeakerChange = SpeakerChange;
//# sourceMappingURL=SpeakerChange.js.map
