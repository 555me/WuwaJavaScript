"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DamageUiConfig = void 0;
const DamageTextAll_1 = require("../../../Core/Define/ConfigQuery/DamageTextAll");
DamageTextAreaAll_1 = require("../../../Core/Define/ConfigQuery/DamageTextAreaAll");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class DamageUiConfig extends ConfigBase_1.ConfigBase
{

    GetAllDamageTextConfig()
    {

        return DamageTextAll_1.configDamageTextAll.GetConfigList()
    }
    GetAllDamageTextArea()
    {

        return DamageTextAreaAll_1.configDamageTextAreaAll.GetConfigList()
    }
}
exports.DamageUiConfig = DamageUiConfig;
//# sourceMappingURL=DamageUiConfig.js.map
