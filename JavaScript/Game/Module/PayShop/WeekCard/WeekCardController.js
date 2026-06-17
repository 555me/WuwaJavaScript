"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeekCardController = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../Core/Net/Net");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
class WeekCardController extends UiControllerBase_1.UiControllerBase
{

    static OnInit()
    {

        return !0
    }
    static OnRegisterNetEvent()
    {

        Net_1.Net.Register(22773; this.dLg)
    }
    static OnUnRegisterNetEvent()
    {

        Net_1.Net.UnRegister(22773)
    }
    static async RequestWeekCardInfo(e)
    {

        var r = Protocol_1.Aki.Protocol.akf.create();
        e = (r.ukf = e, await Net_1.Net.CallAsync(17138, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 25617) && (ModelManager_1.ModelManager.WeekCardModel.SetWeekCardInfo(e.OUs), !0)
    }
    static async RequestWeekCardReward(e)
    {

        var r = Protocol_1.Aki.Protocol.lkf.create();
        e = (r.mkf = e, await Net_1.Net.CallAsync(18743, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 16209)
    }
}(exports.WeekCardController = WeekCardController).dLg = e =>
{

    ModelManager_1.ModelManager.WeekCardModel.SetWeekCardInfo(e.OUs)
};
//# sourceMappingURL=WeekCardController.js.map
