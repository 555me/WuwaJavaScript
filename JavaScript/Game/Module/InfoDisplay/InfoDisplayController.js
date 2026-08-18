"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InfoDisplayController = exports.INFO_DISPLAY_ITEM_TYPE = void 0;
const Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
InfoDisplayGroupById_1 = require("../../../Core/Define/ConfigQuery/InfoDisplayGroupById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
exports.INFO_DISPLAY_ITEM_TYPE = 12;
class InfoDisplayController extends ControllerBase_1.ControllerBase
{
    static OpenInfoDisplay(e, o, r; n = !1, i)
    {
        if (UiManager_1.UiManager.IsViewOpen("InfoDisplayTypeOneView") || UiManager_1.UiManager.IsViewOpen("InfoDisplayTypeTwoView") || UiManager_1.UiManager.IsViewOpen("InfoDisplayTypeThreeView") || UiManager_1.UiManager.IsViewOpen("InfoDisplayTypeFourNewView") || UiManager_1.UiManager.IsViewOpen("InfoDisplayTypeFiveView")) return !1;
        var a = CommonParamById_1.configCommonParamById.GetIntConfig("infodisplay_use_item_cd");
        if (0 !== InfoDisplayController.njt && Time_1.Time.Now - InfoDisplayController.njt <= 1e3 * a) return ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("InDisplayCd"), !1;
        ModelManager_1.ModelManager.InfoDisplayModel.ClearGroupInfo(), ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentOpenInformationId(e);
        a = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayType(e);
        e = InfoDisplayController.Oly(a);
        return n ? UiManager_1.UiManager.OpenViewByPlot(e, r, o) : i ? UiManager_1.UiManager.OpenViewWithLayer(e, i, void 0, o) : UiManager_1.UiManager.OpenView(e, void 0, o);
        InfoDisplayController.njt = Time_1.Time.Now, !0
    }
    static Oly(e)
    {
        return 1 === e ? "InfoDisplayTypeOneView" : 2 === e ? "InfoDisplayTypeTwoView" : 3 === e ? "InfoDisplayTypeThreeView" : 4 === e ? "InfoDisplayTypeFourNewView" : 5 === e ? "InfoDisplayTypeFiveView" : void 0
    }
    static OpenInfoDisplayGroup(e, o, r; n = !1, i)
    {
        var a = InfoDisplayGroupById_1.configInfoDisplayGroupById.GetConfig(e);
        if (!a || 0 === a.InfoList.length) return Log_1.Log.CheckError() && Log_1.Log.Error("InfoDisplay", 75, "信息展示组配置不存在或信息列表为空", ["groupId", e]), !1;
        var a = a.InfoList;
        t = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayType(a[0]);
        if (1 !== t && 3 !== t) return Log_1.Log.CheckError() && Log_1.Log.Error("InfoDisplay", 75, "信息展示组配置错误，仅支持类型1和3", ["groupId", e], ["type", t]), !1;
        for (const s of a)
        {
            var l = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayType(s);
            if (l !== t) return Log_1.Log.CheckError() && Log_1.Log.Error("InfoDisplay", 75, "信息展示组配置错误，组内信息类型不一致", ["groupId", e], ["infoId", s], ["type", l], ["groupType", t]), !1
        }
        o = InfoDisplayController.OpenInfoDisplay(a[0], o, r, n, i);
        return o && ModelManager_1.ModelManager.InfoDisplayModel.SetGroupInfo(a), o
    }
    static OpenInfoDisplayImgView()
    {
        UiManager_1.UiManager.OpenView("InfoDisplayImgView")
    }
    static OpenInfoDisplayAttachmentBigImgView()
    {
        UiManager_1.UiManager.OpenView("InfoDisplayAttachmentBigImgView")
    }
    static OnInit()
    {
        return this.OnAddEvents(), !0
    }
    static OnClear()
    {
        return this.OnRemoveEvents(), !0
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemUse; this.OnItemUse)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemUse; this.OnItemUse)
    }
    static RequestReadDisplayInfo(e)
    {
        var o = new Protocol_1.Aki.Protocol.bos;
        o.T9n = e, Net_1.Net.Call(26247, o; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("InfoDisplay", 28, "协议接收", ["协议id", "10162"]), e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22913)
        })
    }
}(exports.InfoDisplayController = InfoDisplayController).njt = 0;
InfoDisplayController.OnItemUse = (e, o) =>
{
    var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(e);
    0 < e.Parameters.size && void 0 !== (e = e.Parameters.get(exports.INFO_DISPLAY_ITEM_TYPE)) && 0 !== e && InfoDisplayController.OpenInfoDisplay(e)
};
//# sourceMappingURL=InfoDisplayController.js.map
