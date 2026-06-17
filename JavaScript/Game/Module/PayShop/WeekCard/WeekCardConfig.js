"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeekCardConfig = void 0;
const WeekCardById_1 = require("../../../../Core/Define/ConfigQuery/WeekCardById");
WeekCardByPayGiftId_1 = require("../../../../Core/Define/ConfigQuery/WeekCardByPayGiftId");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class WeekCardConfig extends ConfigBase_1.ConfigBase
{

    GetConfig(e)
    {

        e = WeekCardById_1.configWeekCardById.GetConfig(e);
        if (e) return e
    }
    GetWeekConfigByPayGiftId(e)
    {

        e = WeekCardByPayGiftId_1.configWeekCardByPayGiftId.GetConfig(e);
        if (void 0 !== e) return e
    }
}
exports.WeekCardConfig = WeekCardConfig;
//# sourceMappingURL=WeekCardConfig.js.map
