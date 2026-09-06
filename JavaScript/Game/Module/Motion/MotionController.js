"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotionController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
class MotionController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.OnAddEvents();
        this.OnRegisterNetEvent(), !0
    }
    static OnClear()
    {
        return this.OnRemoveEvents();
        this.OnUnRegisterNetEvent(), !0
    }
    static OnAddEvents()
    {}
    static OnRemoveEvents()
    {}
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(21957, MotionController.hqi), Net_1.Net.Register(22861, MotionController.lqi), Net_1.Net.Register(16513, MotionController._qi), Net_1.Net.Register(20870, MotionController.uqi)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(21957), Net_1.Net.UnRegister(22861), Net_1.Net.UnRegister(16513), Net_1.Net.UnRegister(20870)
    }
}(exports.MotionController = MotionController).RequestUnlockMotion = (e, o) =>
{
    var t = new Protocol_1.Aki.Protocol.Wts;
    t.Q6n = e;
    t.F7n = o, Net_1.Net.Call(22268, t; e =>
    {
        e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 28146) : ModelManager_1.ModelManager.MotionModel.OnMotionUnlock(e.Q6n, e.F7n)
    })
};
MotionController.hqi = e =>
{
    ModelManager_1.ModelManager.MotionModel.OnNewMotionCanUnlock(e.Q6n, e.eUs)
};
MotionController.lqi = e =>
{
    ModelManager_1.ModelManager.MotionModel.OnRoleMotionActive(e)
};
MotionController._qi = e =>
{
    ModelManager_1.ModelManager.MotionModel.OnGetAllRoleMotionInfo(e)
};
MotionController.uqi = e =>
{
    ModelManager_1.ModelManager.MotionModel.OnMotionFinishCondition(e)
};
//# sourceMappingURL=MotionController.js.map
