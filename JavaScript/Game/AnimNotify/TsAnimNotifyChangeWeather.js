"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../Core/Common/Log"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    WeatherController_1 = require("../Module/Weather/WeatherController"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyChangeWeather extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.Weather = 0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, t) {
        return 0 === this.Weather ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 102,
                "[TsAnimNotifyChangeWeather] Weather 未设置!") : WeatherController_1.WeatherController
            .RequestChangeWeather(this.Weather, Protocol_1.Aki.Protocol.uZ0.Proto_ClientSkill), !0
    }
    GetNotifyName() {
        return "切换天气"
    }
}
exports.default = TsAnimNotifyChangeWeather;
//# sourceMappingURL=TsAnimNotifyChangeWeather.js.map
