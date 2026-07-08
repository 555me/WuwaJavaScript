"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleDiyController = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
Net_1 = require("../../../../Core/Net/Net");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
MotorcycleDiyDefine_1 = require("./MotorcycleDiyDefine");
class MotorcycleDiyController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.OnRegisterNetEvent(), !0
    }
    static OnClear()
    {
        return this.OnUnRegisterNetEvent(), !0
    }
    static OnRegisterNetEvent()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet; this.DQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.RQe), Net_1.Net.Register(16775, MotorcycleDiyController.Pyf), Net_1.Net.Register(29090, MotorcycleDiyController.Ayf), Net_1.Net.Register(25678, MotorcycleDiyController.Dyf), Net_1.Net.Register(28458, MotorcycleDiyController.Uyf), Net_1.Net.Register(26109, MotorcycleDiyController.yDp)
    }
    static OnUnRegisterNetEvent()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet; this.DQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.RQe), Net_1.Net.UnRegister(16775), Net_1.Net.UnRegister(29090), Net_1.Net.UnRegister(25678), Net_1.Net.UnRegister(28458)
    }
    static MotorDiyInfoRequest()
    {
        var e = Protocol_1.Aki.Protocol.Bpf.create();
        Net_1.Net.Call(24228, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookInfo(e) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15886))
        })
    }
    static EquipMotorSkinRequest(e, o)
    {
        var r = Protocol_1.Aki.Protocol.Apf.create();
        r.Z7n = e, Net_1.Net.Call(17146, r; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? o?.() : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25016))
        })
    }
    static EquipMotorOutLookRequest(e, o, r, t)
    {
        var a = Protocol_1.Aki.Protocol.bpf.create();
        a.Gpf = e;
        a.Tvg = o;
        a.bvg = r, Net_1.Net.Call(21760, a; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? t && t() : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22566))
        })
    }
    static CreateMotorOutlookPresetRequest(e, o, r, t, a)
    {
        var l = Protocol_1.Aki.Protocol.APp.create();
        n = Protocol_1.Aki.Protocol.Xpf.create();
        n.Gpf = e;
        n.Tvg = o;
        n.bvg = r;
        l.GPp = n;
        l.H8n = t, Net_1.Net.Call(17324, l; e =>
        {
            var o, r;
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (r = (o = e.OPp).Qzg, ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateCustomPresetInfo(o), a?.(r)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15431))
        })
    }
    static async CreateMotorOutlookPresetRequestAsync(e, o, r, t)
    {
        var a = Protocol_1.Aki.Protocol.APp.create();
        l = Protocol_1.Aki.Protocol.Xpf.create();
        e = (l.Gpf = e; l.Tvg = o; l.bvg = r; a.GPp = l; a.H8n = t, await Net_1.Net.CallAsync(17324, a));
        return e ? (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28910) : ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateCustomPresetInfo(e.OPp), e.Q4n) : Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError
    }
    static DeleteMotorOutlookPresetRequest(o, r)
    {
        var e = Protocol_1.Aki.Protocol.DPp.create();
        e.s5n = o, Net_1.Net.Call(29502, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.MotorcycleDiyModel.RemoveSingleCustomPresetInfo(o), r?.()) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21972))
        })
    }
    static async EditMotorOutlookPresetRequestAsync(e, o, r, t, a)
    {
        var l = Protocol_1.Aki.Protocol.BPp.create();
        n = Protocol_1.Aki.Protocol.Xpf.create();
        o = (n.Gpf = o; n.Tvg = r; n.bvg = t, Protocol_1.Aki.Protocol.VPp.create());
        r = (o.s5n = e; o.GPp = n; o.H8n = a; l.FPp = o, await Net_1.Net.CallAsync(15756, l));
        return r ? (r.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.Q4n, 28910) : ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateCustomPresetInfo(r.OPp), r.Q4n) : Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError
    }
    static EditMotorOutlookPresetRequest(e, o, r, t, a, l)
    {
        var n = Protocol_1.Aki.Protocol.BPp.create();
        i = Protocol_1.Aki.Protocol.Xpf.create();
        o = (i.Gpf = o; i.Tvg = r; i.bvg = t, Protocol_1.Aki.Protocol.VPp.create());
        o.s5n = e;
        o.GPp = i;
        o.H8n = a;
        n.FPp = o, Net_1.Net.Call(15756, n; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateCustomPresetInfo(e.OPp), l?.()) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28910))
        })
    }
    static EquipMotorStickerRequest(e, o)
    {
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId();
        t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationIdList();
        this.EquipMotorOutLookRequest(e, t, r, o)
    }
    static EquipMotorFrameRequest(e, o)
    {
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList();
        t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationIdList();
        this.EquipMotorOutLookRequest(r, t, e, o)
    }
    static EquipMotorDecorationRequest(e, o)
    {
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList();
        t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId();
        this.EquipMotorOutLookRequest(r, e, t, o)
    }
    static async OpenRootView()
    {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("MotorcycleDiyRootView")
    }
    static OpenTargetViewByReward(o; r = 0)
    {
        if (0 !== o.length)
        {
            let e = 0;
            for (const t of o)
                if (27 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(t.ConfigId))
                {
                    e = t.ConfigId;
                    break
                } 0 === e ? this.OpenRootViewByReward(o, r) : ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorSkin_Tips03") : this.EquipMotorSkinRequest(e, () =>
            {
                UiManager_1.UiManager.OpenView("MotorcycleDiySkinView"), ModelManager_1.ModelManager.MotorcycleDiyModel.CheckRedDotForAnyItem(e)
            })
        }
    }
    static OpenRootViewByReward(e; o = 0)
    {
        var r = [];
        t = [];
        let a = i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId();
        l = "MotorcycleDiyFrameTabView";
        switch (o)
        {
            case 1:
                l = "MotorcycleDiyFrameTabView";
                break;
            case 2:
                l = "MotorcycleDiyStickerTabView";
                break;
            case 3:
                l = "MotorcycleDiyDecorationTabView"
        }
        for (const y of e)
        {
            var n = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(y.ConfigId);
            25 === n ? a = y.ConfigId : 21 === n ? r.push(y.ConfigId) : 26 === n && t.push(y.ConfigId)
        }
        if (i !== a && ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer()) return ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo(), void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning02");
        var i = a;
        c = [0, 0, 0];
        for (const v of r)
        {
            var _ = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(v);
            _ && (_ = _.PartId, -1 !== (_ = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.indexOf(_))) && (c[_] = v)
        }
        var M = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDefaultDecorationIdList();
        for (const g of t)
        {
            var s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(g);
            s && (s = s.PartId, -1 !== (s = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.indexOf(s))) && (M[s] = g)
        }
        this.EquipMotorOutLookRequest(c, M, i, () =>
        {
            ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo();
            var e = {
                OpenTabView: l
            };
            UiManager_1.UiManager.OpenView("MotorcycleDiyRootView", e)
        })
    }
    static OpenMotorGeneralPreviewView(o)
    {
        var r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorGeneralPreviewConfig(o);
        if (r)
        {
            let e = void 0;
            0 < r.Sticker.length ? e = "MotorcycleDiyStickerPreviewView" : (0 < r.Decorations.length || 0 < r.Frame) && (e = "MotorcycleDiyDecorationPreviewView"), e && UiManager_1.UiManager.OpenView(e, o)
        }
    }
}
exports.MotorcycleDiyController = MotorcycleDiyController, (_a = MotorcycleDiyController).DQe = (e, o) =>
{
    o && 10098 === e && _a.MotorDiyInfoRequest()
};
MotorcycleDiyController.RQe = (e, o) =>
{
    o && 10098 === e && _a.MotorDiyInfoRequest()
};
MotorcycleDiyController.Pyf = e =>
{
    e && ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorCanUseOutlookInfo(e)
};
MotorcycleDiyController.Ayf = e =>
{
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.AddMotorOutlookInfo(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate))
};
MotorcycleDiyController.Dyf = e =>
{
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookOwnedChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate))
};
MotorcycleDiyController.Uyf = e =>
{
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookEquippedChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate))
};
MotorcycleDiyController.yDp = e =>
{
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookFullChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyFullOutlookUpdate))
};
//# sourceMappingURL=MotorcycleDiyController.js.map
