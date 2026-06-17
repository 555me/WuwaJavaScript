"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeatherSwitch = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class WeatherSwitch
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
    get Name()
    {

        return this.name()
    }
    get Weather()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.weatherLength(); this.weatherKey; this.weatherValue, this)
    }
    weatherKey(t)
    {

        return this.weather(t)?.key()
    }
    weatherValue(t)
    {

        return this.weather(t)?.value()
    }
    get ValidTime()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.validtimeLength(); this.validtime, this)
    }
    get UnlockCondition()
    {

        return this.unlockcondition()
    }
    get MarkConfigId()
    {

        return this.markconfigid()
    }
    get Background()
    {

        return this.background()
    }
    get Icon()
    {

        return this.icon()
    }
    get QuestId()
    {

        return this.questid()
    }
    get BanAreaList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.banarealistLength(); this.banarealist, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsWeatherSwitch(t, i)
    {

        return (i || new WeatherSwitch).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetWeatherAt(t, i)
    {

        return this.weather(t)
    }
    weather(t, i)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    weatherLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetValidtimeAt(t)
    {

        return this.validtime(t)
    }
    validtime(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    validtimeLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    validtimeArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    unlockcondition()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markconfigid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    background(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    questid()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBanarealistAt(t)
    {

        return this.banarealist(t)
    }
    banarealist(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    banarealistLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    banarealistArray()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.WeatherSwitch = WeatherSwitch;
//# sourceMappingURL=WeatherSwitch.js.map
