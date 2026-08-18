"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PersonalController = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../Core/Net/Net");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventCSharpBridge_1 = require("../../../Common/Event/EventCSharpBridge");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../../Ui/UiManager");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
class PersonalController extends UiControllerBase_1.UiControllerBase
{
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone; this.xkt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet; this.Wac), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.Wac), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleViewActiveSequenceFinish; this.vVd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerTitleUnlock; this.vVd)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone; this.xkt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet; this.Wac), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.Wac), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleViewActiveSequenceFinish; this.vVd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerTitleUnlock; this.vVd)
    }
    static c3l()
    {
        var e = new Protocol_1.Aki.Protocol.E0_;
        Net_1.Net.Call(15090, e; e =>
        {
            e && (ModelManager_1.ModelManager.PersonalModel.InitPlayerHeadData(e.FE_); e = Protocol_1.Aki.Protocol.I0_.encode(e).finish().slice().buffer, EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncHeadInfo, e))
        })
    }
    static SendBirthdayInitRequest(t)
    {
        var e = Protocol_1.Aki.Protocol.SYn.create();
        e.ZVn = t, Net_1.Net.Call(17909, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.PersonalModel.SetBirthday(t), ModelManager_1.ModelManager.BirthdayModel.ResetBirthday()) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17137))
        })
    }
    static SendBirthdayShowSetRequest(t)
    {
        var e = Protocol_1.Aki.Protocol.wYn.create();
        e.$7n = t, Net_1.Net.Call(28857, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.PersonalModel.SetBirthdayDisplay(t) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24192))
        })
    }
    static SendRoleShowListUpdateRequest(t)
    {
        var e = Protocol_1.Aki.Protocol.yYn.create();
        e.Y7n = t, Net_1.Net.Call(16952, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.PersonalModel.UpdateRoleShowList(t) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17207))
        })
    }
    static async SendRoleShowListUpdateRequestAsync(e)
    {
        var t = Protocol_1.Aki.Protocol.yYn.create();
        t = (t.Y7n = e, await Net_1.Net.CallAsync(16952, t));
        if (t)
        {
            if (t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return ModelManager_1.ModelManager.PersonalModel.UpdateRoleShowList(e), !0;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 17207)
        }
        return !1
    }
    static SendChangeCardRequest(t)
    {
        var e = Protocol_1.Aki.Protocol.RYn.create();
        e.J7n = t, Net_1.Net.Call(26472, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.PersonalModel.SetCurCardId(t) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29217))
        })
    }
    static SendReadCardRequest(t)
    {
        var e = Protocol_1.Aki.Protocol.AYn.create();
        e.J7n = t, Net_1.Net.Call(15863, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.PersonalModel.UpdateCardUnlockList(t, !0) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22941))
        })
    }
    static SendModifySignatureRequest(t)
    {
        var e = Protocol_1.Aki.Protocol.uYn.create();
        e.zVn = t, Net_1.Net.Call(27721, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.PersonalModel.SetSignature(t) : e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ContainsDirtyWord || e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrRoleInvalidNameLength ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NotElegantName") : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22846))
        })
    }
    static SendChangeHeadPhotoRequest(t)
    {
        var e = Protocol_1.Aki.Protocol.dYn.create();
        e.z7n = t, Net_1.Net.Call(28207, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.PersonalModel.SetHeadPhotoId(t) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22077))
        })
    }
    static CheckCardIsUsing(e)
    {
        return ModelManager_1.ModelManager.PersonalModel.GetCurCardId() === e
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(22821; e =>
        {
            ModelManager_1.ModelManager.PersonalModel.AddCardUnlockList(e.J7n, !1)
        }), Net_1.Net.Register(22045; e =>
        {
            ModelManager_1.ModelManager.PersonalModel.SetHeadPhotoId(e.dSs)
        }), Net_1.Net.Register(21872; e =>
        {
            ModelManager_1.ModelManager.PersonalModel.SetRoleShowList(e.MSs)
        }), Net_1.Net.Register(23645; e =>
        {
            ModelManager_1.ModelManager.PersonalModel.SetSignature(e.zVn)
        }), Net_1.Net.Register(17076; e =>
        {
            ModelManager_1.ModelManager.PlayerInfoModel.SetPlayerName(e.H8n), ModelManager_1.ModelManager.PersonalModel.SetModifyNameInfo(e.Zha, StringUtils_1.EMPTY_STRING)
        }), Net_1.Net.Register(24569; e =>
        {
            ModelManager_1.ModelManager.PersonalModel.UpdatePlayerHeadData(e.NE_)
        }), Net_1.Net.Register(27032; e =>
        {
            ModelManager_1.ModelManager.PersonalModel.SetDressedPlayerTitle(e.tnc, e.inc)
        }), Net_1.Net.Register(25906; e =>
        {
            ModelManager_1.ModelManager.PersonalModel.UpdateUnDressedPlayerTitleList(e.rnc)
        }), Net_1.Net.Register(17570; e =>
        {
            ModelManager_1.ModelManager.PersonalModel.InitPlayerTitleData(e.onc, e.WoC)
        })
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(22821), Net_1.Net.UnRegister(22045), Net_1.Net.UnRegister(21872), Net_1.Net.UnRegister(23645), Net_1.Net.UnRegister(17076), Net_1.Net.UnRegister(24569), Net_1.Net.UnRegister(27032), Net_1.Net.UnRegister(25906), Net_1.Net.UnRegister(17570)
    }
    static SendChangePlayerTitleRequest(e)
    {
        var t = Protocol_1.Aki.Protocol.Zoc.create();
        t.tnc = e, Net_1.Net.Call(16235, t; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25847)
        })
    }
    static TryOpenTitleGetView()
    {
        for (var e = ModelManager_1.ModelManager.PersonalModel.CurrentNewUnLockTitleArray; 0 < e.length;)
        {
            var t = e.shift();
            UiManager_1.UiManager.OpenView("PersonalPlayerTitleUnLockTipsView", t)
        }
    }
}
exports.PersonalController = PersonalController, (_a = PersonalController).xkt = () =>
{
    PersonalController.c3l()
};
PersonalController.RequestModifySignature = async e =>
{
    var t = Protocol_1.Aki.Protocol.uYn.create();
    t = (t.zVn = e, await Net_1.Net.CallAsync(27721, t));
    return t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.PersonalModel.SetSignature(e) : t.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ContainsDirtyWord || t.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrRoleInvalidNameLength ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NotElegantName") : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 22846), t.Q4n
};
PersonalController.RequestModifyName = async e =>
{
    var t = Protocol_1.Aki.Protocol.lYn.create();
    e = (t.H8n = e, await Net_1.Net.CallAsync(17271, t));
    return e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.PersonalModel.SetModifyNameInfo(e.Zha, e.ela) : e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ContainsDirtyWord || e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrRoleInvalidNameLength ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NotElegantName") : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22077), e.Q4n
};
PersonalController.Wac = (e, t) =>
{
    10082 === e && t && (e = Protocol_1.Aki.Protocol.zoc.create(), Net_1.Net.Call(29113, e; e =>
    {
        e && ModelManager_1.ModelManager.PersonalModel.InitPlayerTitleData(e.onc, e.WoC)
    }))
};
PersonalController.vVd = () =>
{
    _a.TryOpenTitleGetView()
};
//# sourceMappingURL=PersonalController.js.map
