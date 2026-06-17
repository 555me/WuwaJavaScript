"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballDailyConfig = void 0;
class PinballDailyConfig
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
    get LevelCompleteNum()
    {

        return this.levelcompletenum()
    }
    get DailyClearDropId()
    {

        return this.dailycleardropid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPinballDailyConfig(t, i)
    {

        return (i || new PinballDailyConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelcompletenum()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dailycleardropid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PinballDailyConfig = PinballDailyConfig;
//# sourceMappingURL=PinballDailyConfig.js.map
