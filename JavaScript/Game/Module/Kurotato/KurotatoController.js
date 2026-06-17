"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
InstanceDungeonEntranceController_1 = require("../InstanceDungeon/InstanceDungeonEntranceController");
class KurotatoController extends UiControllerBase_1.UiControllerBase
{

    static OnInit()
    {

        return !0
    }
    static OnRegisterNetEvent()
    {

        Net_1.Net.Register(21675; this.vcC), Net_1.Net.Register(16697; this.ycC), Net_1.Net.Register(28125; this.ScC), Net_1.Net.Register(25924; this.McC), Net_1.Net.Register(29637; this.EcC), Net_1.Net.Register(28135; this.IcC), Net_1.Net.Register(27197; this.TcC)
    }
    static OnUnRegisterNetEvent()
    {

        Net_1.Net.UnRegister(21675), Net_1.Net.UnRegister(16697), Net_1.Net.UnRegister(28125), Net_1.Net.UnRegister(25924), Net_1.Net.UnRegister(29637), Net_1.Net.UnRegister(28135), Net_1.Net.UnRegister(27197)
    }
    static OnAddEvents()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInstanceChange; this.jUc)
    }
    static OnRemoveEvents()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInstanceChange; this.jUc)
    }
    static RequestEnterInst(e, t, o)
    {

        o = {

            NId: o,
            Q6n: t,
            gG_: e
        };
        e = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(t).RelatedCharacterId;
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.mJg = o, ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(0, [e])
    }
    static async RequestKurotatoChestRewardSelect(e)
    {

        var t = Protocol_1.Aki.Protocol.jYg.create();
        e = (t.AJg = e, await Net_1.Net.CallAsync(27661, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18758)
    }
    static async RequestKurotatoUpgradeRewardSelect(e)
    {

        var t = Protocol_1.Aki.Protocol.KYg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(20342, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 26429)
    }
    static async RequestKurotatoUpgradeRewardRefresh()
    {

        var e = Protocol_1.Aki.Protocol.XYg.create();
        e = await Net_1.Net.CallAsync(19786, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 28705) && (ModelManager_1.ModelManager.KurotatoModel.SetUpgradeRewardData(e.DJg), !0)
    }
    static async RequestKurotatoShopProductSelect(e)
    {

        var t = Protocol_1.Aki.Protocol.zYg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(23948, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 20363) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoShopRewardLock(e)
    {

        var t = Protocol_1.Aki.Protocol.eJg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(23107, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 16688) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoShopRewardRefresh()
    {

        var e = Protocol_1.Aki.Protocol.iJg.create();
        e = await Net_1.Net.CallAsync(22356, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 16354) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoEndShopStep(e)
    {

        var t = Protocol_1.Aki.Protocol.aJg.create();
        e = (t.BJg = e, await Net_1.Net.CallAsync(24812, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 21360)
    }
    static CheckInKurotatoInstance()
    {

        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e))) || 51 !== e.InstSubType)
    }
    static async RequestKurotatoRefineWeapon(e)
    {

        var t = Protocol_1.Aki.Protocol.lJg.create();
        e = (t.Qtm = e, await Net_1.Net.CallAsync(28496, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27032) && (ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg), !0)
    }
    static async RequestKurotatoSellWeapon(e)
    {

        var t = Protocol_1.Aki.Protocol.KCC.create();
        e = (t.Qtm = e, await Net_1.Net.CallAsync(19680, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23432) && (ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg), !0)
    }
    static OpenLeaveInstanceView()
    {

        InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.LeaveInstanceDungeon()
    }
}(exports.KurotatoController = KurotatoController).vcC = e =>
{

    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86, "OnKurotatoStepUpdateNotify", ["_wd", e._wd], ["fJg", e.fJg], ["gJg", e.gJg], ["CJg", e.CJg], ["pJg", e.pJg], ["CurWaveNum", ModelManager_1.ModelManager.KurotatoModel.CurWaveNum]), ModelManager_1.ModelManager.KurotatoModel.SetStepData(e);
    2 === ModelManager_1.ModelManager.KurotatoModel.GetStep() && UiManager_1.UiManager.OpenView("KurotatoShopMainView")
};
KurotatoController.ycC = e =>
{

    ModelManager_1.ModelManager.KurotatoModel.SetChestRewardData(e.L8n, e.PJg, e.I9n, e.EJg), UiManager_1.UiManager.OpenView("KurotatoBoxDropMainView")
};
KurotatoController.ScC = e =>
{

    ModelManager_1.ModelManager.KurotatoModel.SetUpgradeRewardData(e.DJg), UiManager_1.UiManager.OpenView("KurotatoAttrSelectMainView")
};
KurotatoController.McC = e =>
{

    ModelManager_1.ModelManager.KurotatoModel.SetCurLevelId(e.gG_), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86, "OnKurotatoSystemInfoNotify", ["CurLevelId", ModelManager_1.ModelManager.KurotatoModel.GetCurLevelId()], ["CurWaveNum", ModelManager_1.ModelManager.KurotatoModel.CurWaveNum]), ModelManager_1.ModelManager.KurotatoModel.BattleData.SetBehaviorTreeVar(e.i9u)
};
KurotatoController.EcC = e =>
{

    ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg)
};
KurotatoController.IcC = e =>
{

    ModelManager_1.ModelManager.KurotatoModel.UpdateItem(
    {

        ItemId: e.UJg.L8n,
        Count: e.UJg.m9n
    }, e.lWn)
};
KurotatoController.TcC = e =>
{

    ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg)
};
KurotatoController.nye = () =>
{};
KurotatoController.jUc = (e, t) =>
{};
//# sourceMappingURL=KurotatoController.js.map
