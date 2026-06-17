"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryPollutionStage = void 0;
class HonamiStoryPollutionStage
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
    get WarningLevel()
    {

        return this.warninglevel()
    }
    get DangerLevel()
    {

        return this.dangerlevel()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsHonamiStoryPollutionStage(t, i)
    {

        return (i || new HonamiStoryPollutionStage).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    warninglevel()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dangerlevel()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.HonamiStoryPollutionStage = HonamiStoryPollutionStage;
//# sourceMappingURL=HonamiStoryPollutionStage.js.map
