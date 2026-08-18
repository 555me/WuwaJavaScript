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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet; this.DQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.RQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddCommonItemList; this.TTt), Net_1.Net.Register(15872, MotorcycleDiyController.Pyf), Net_1.Net.Register(25297, MotorcycleDiyController.Ayf), Net_1.Net.Register(19015, MotorcycleDiyController.Dyf), Net_1.Net.Register(25829, MotorcycleDiyController.Uyf), Net_1.Net.Register(22593, MotorcycleDiyController.MDp)
    }
    static OnUnRegisterNetEvent()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet; this.DQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.RQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddCommonItemList; this.TTt), Net_1.Net.UnRegister(15872), Net_1.Net.UnRegister(25297), Net_1.Net.UnRegister(19015), Net_1.Net.UnRegister(25829)
    }
    static MotorDiyInfoRequest()
    {
        var e = Protocol_1.Aki.Protocol.Bpf.create();
        Net_1.Net.Call(27056, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookInfo(e) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20233))
        })
    }
    static EquipMotorSkinRequest(e, o)
    {
        var t = Protocol_1.Aki.Protocol.Apf.create();
        t.Z7n = e, Net_1.Net.Call(22022, t; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? o?.() : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28777))
        })
    }
    static EquipMotorOutLookRequest(e, o, t, r)
    {
        var a = Protocol_1.Aki.Protocol.bpf.create();
        a.Gpf = e;
        a.Tvg = o;
        a.bvg = t, Net_1.Net.Call(23455, a; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? r && r() : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18201))
        })
    }
    static CreateMotorOutlookPresetRequest(e, o, t, r, a)
    {
        var n = Protocol_1.Aki.Protocol.APp.create();
        l = Protocol_1.Aki.Protocol.Xpf.create();
        l.Gpf = e;
        l.Tvg = o;
        l.bvg = t;
        n.GPp = l;
        n.H8n = r, Net_1.Net.Call(26068, n; e =>
        {
            var o, t;
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (t = (o = e.OPp).Qzg, ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateCustomPresetInfo(o), a?.(t)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15857))
        })
    }
    static async CreateMotorOutlookPresetRequestAsync(e, o, t, r)
    {
        var a = Protocol_1.Aki.Protocol.APp.create();
        n = Protocol_1.Aki.Protocol.Xpf.create();
        e = (n.Gpf = e; n.Tvg = o; n.bvg = t; a.GPp = n; a.H8n = r, await Net_1.Net.CallAsync(26068, a));
        return e ? (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17807) : ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateCustomPresetInfo(e.OPp), e.Q4n) : Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError
    }
    static DeleteMotorOutlookPresetRequest(o, t)
    {
        var e = Protocol_1.Aki.Protocol.DPp.create();
        e.s5n = o, Net_1.Net.Call(26346, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.MotorcycleDiyModel.RemoveSingleCustomPresetInfo(o), t?.()) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28577))
        })
    }
    static async EditMotorOutlookPresetRequestAsync(e, o, t, r, a)
    {
        var n = Protocol_1.Aki.Protocol.BPp.create();
        l = Protocol_1.Aki.Protocol.Xpf.create();
        o = (l.Gpf = o; l.Tvg = t; l.bvg = r, Protocol_1.Aki.Protocol.VPp.create());
        t = (o.s5n = e; o.GPp = l; o.H8n = a; n.FPp = o, await Net_1.Net.CallAsync(22065, n));
        return t ? (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 17807) : ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateCustomPresetInfo(t.OPp), t.Q4n) : Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError
    }
    static EditMotorOutlookPresetRequest(e, o, t, r, a, n)
    {
        var l = Protocol_1.Aki.Protocol.BPp.create();
        i = Protocol_1.Aki.Protocol.Xpf.create();
        o = (i.Gpf = o; i.Tvg = t; i.bvg = r, Protocol_1.Aki.Protocol.VPp.create());
        o.s5n = e;
        o.GPp = i;
        o.H8n = a;
        l.FPp = o, Net_1.Net.Call(22065, l; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateCustomPresetInfo(e.OPp), n?.()) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17807))
        })
    }
    static EquipMotorStickerRequest(e, o)
    {
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId();
        r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationIdList();
        this.EquipMotorOutLookRequest(e, r, t, o)
    }
    static EquipMotorFrameRequest(e, o)
    {
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList();
        r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationIdList();
        this.EquipMotorOutLookRequest(t, r, e, o)
    }
    static EquipMotorDecorationRequest(e, o)
    {
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList();
        r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId();
        this.EquipMotorOutLookRequest(t, e, r, o)
    }
    static UseMotorSceneRequest(t, r)
    {
        var e = Protocol_1.Aki.Protocol.QSv.create();
        e.BKn = t, Net_1.Net.Call(16293, e; e =>
        {
            var o;
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (o = 0 < e.YSv ? e.YSv : t, ModelManager_1.ModelManager.MotorcycleDiyModel.SetCurrentSceneId(o), r?.()) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18051))
        })
    }
    static async OpenRootView()
    {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("MotorcycleDiyRootView")
    }
    static OpenTargetViewByReward(o; t = 0)
    {
        if (0 !== o.length)
        {
            let e = 0;
            for (const r of o)
                if (27 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(r.ConfigId))
                {
                    e = r.ConfigId;
                    break
                } 0 === e ? this.OpenRootViewByReward(o, t) : ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorSkin_Tips03") : this.EquipMotorSkinRequest(e, () =>
            {
                UiManager_1.UiManager.OpenView("MotorcycleDiySkinView"), ModelManager_1.ModelManager.MotorcycleDiyModel.CheckRedDotForAnyItem(e)
            })
        }
    }
    static OpenRootViewByReward(e; o = 0)
    {
        var t = [];
        r = [];
        let a = i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId();
        n = "MotorcycleDiyFrameTabView";
        switch (o)
        {
            case 1:
                n = "MotorcycleDiyFrameTabView";
                break;
            case 2:
                n = "MotorcycleDiyStickerTabView";
                break;
            case 3:
                n = "MotorcycleDiyDecorationTabView"
        }
        for (const y of e)
        {
            var l = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(y.ConfigId);
            25 === l ? a = y.ConfigId : 21 === l ? t.push(y.ConfigId) : 26 === l && r.push(y.ConfigId)
        }
        if (i !== a && ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer()) return ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo(), void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning02");
        var i = a;
        c = [0, 0, 0];
        for (const v of t)
        {
            var _ = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(v);
            _ && (_ = _.PartId, -1 !== (_ = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.indexOf(_))) && (c[_] = v)
        }
        var M = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDefaultDecorationIdList();
        for (const g of r)
        {
            var s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(g);
            s && (s = s.PartId, -1 !== (s = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.indexOf(s))) && (M[s] = g)
        }
        this.EquipMotorOutLookRequest(c, M, i, () =>
        {
            ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo();
            var e = {
                OpenTabView: n
            };
            UiManager_1.UiManager.OpenView("MotorcycleDiyRootView", e)
        })
    }
    static OpenMotorGeneralPreviewView(o)
    {
        var t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorGeneralPreviewConfig(o);
        if (t)
        {
            let e = void 0;
            0 < t.Sticker.length ? e = "MotorcycleDiyStickerPreviewView" : (0 < t.Decorations.length || 0 < t.Frame) && (e = "MotorcycleDiyDecorationPreviewView"), e && UiManager_1.UiManager.OpenView(e, o)
        }
    }
    static async OpenMotorcycleScenePopupView()
    {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("MotorcycleScenePopupView")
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
MotorcycleDiyController.TTt = e =>
{
    for (const t of e)
    {
        var o = t.s5n;
        if (ModelManager_1.ModelManager.MotorcycleDiyModel.IsSceneItemId(o))
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiySceneItemUpdate);
            break
        }
    }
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
MotorcycleDiyController.MDp = e =>
{
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookFullChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyFullOutlookUpdate))
};
//# sourceMappingURL=MotorcycleDiyController.js.map
