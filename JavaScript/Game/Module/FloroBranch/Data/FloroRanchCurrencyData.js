"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchCurrencyData = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
class FloroRanchCurrencyData
{

    constructor(t)
    {

        this.UGe = 0;
        this.gDu = 0;
        this.ConfigData = void 0;
        this.ConfigData = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCurrencyConfig(t)
    }
    ChangeAmount(t)
    {

        this.UGe += t
    }
    SetAmount(t)
    {

        this.UGe = t
    }
    SetTotal(t)
    {

        this.gDu = t
    }
    GetAmount()
    {

        return this.UGe
    }
    GetTotalAmount()
    {

        return this.gDu
    }
    GetIconPath()
    {

        return this.ConfigData.GetSmallIcon()
    }
}
exports.FloroRanchCurrencyData = FloroRanchCurrencyData;
//# sourceMappingURL=FloroRanchCurrencyData.js.map
