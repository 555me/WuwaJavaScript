"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChannelController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PublicUtil_1 = require("../../Common/PublicUtil");
KuroSdkData_1 = require("../../KuroSdk/KuroSdkData");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
LogReportDefine_1 = require("../LogReport/LogReportDefine");
class ChannelController extends UiControllerBase_1.UiControllerBase
{
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(24596; this.dEt)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(24596)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnShareResult; this.CEt)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnShareResult; this.CEt)
    }
    static CheckShareChannelOpen(e)
    {
        return ModelManager_1.ModelManager.ChannelModel.CheckShareChannelOpen(e)
    }
    static CheckKuroStreetOpen()
    {
        return ModelManager_1.ModelManager.ChannelModel.CheckKuroStreetOpen()
    }
    static CheckAccountSettingOpen(e)
    {
        return ModelManager_1.ModelManager.ChannelModel.CheckAccountSettingOpen(e)
    }
    static CheckCustomerServiceOpen()
    {
        return ModelManager_1.ModelManager.ChannelModel.CheckCustomerServiceOpen()
    }
    static OpenKuroStreet()
    {
        ModelManager_1.ModelManager.ChannelModel.OpenKuroStreet()
    }
    static ProcessAccountSetting(e)
    {
        ModelManager_1.ModelManager.ChannelModel.ProcessAccountSetting(e)
    }
    static OpenGameIntroduction()
    {
        let e = ModelManager_1.ModelManager.ChannelModel.GameIntroductionUrl;
        "" === e && (e = ControllerHolder_1.ControllerHolder.KuroSdkController.GetIfGlobalSdk() ? ConfigManager_1.ConfigManager.CommonConfig.GetGameIntroductionGlobalUrl() : ConfigManager_1.ConfigManager.CommonConfig.GetGameIntroductionUrl());
        var r = PublicUtil_1.PublicUtil.GetExternalUrl(e, 2) ?? "";
        o = new LogReportDefine_1.GameInformationClickLogEvent;
        ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o), ControllerHolder_1.ControllerHolder.KuroSdkController.OpenWebView("", r, !0, !0, !0)
    }
    static OpenGameIntroductionByRoleId(e)
    {
        let r = ModelManager_1.ModelManager.ChannelModel.GameIntroductionUrl;
        "" === r && (r = ControllerHolder_1.ControllerHolder.KuroSdkController.GetIfGlobalSdk() ? ConfigManager_1.ConfigManager.CommonConfig.GetGameIntroductionGlobalUrl() : ConfigManager_1.ConfigManager.CommonConfig.GetGameIntroductionUrl());
        var e = (PublicUtil_1.PublicUtil.GetExternalUrl(r, 2) ?? "") + "&role_id=" + e;
        o = new LogReportDefine_1.GameInformationClickLogEvent;
        ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o), ControllerHolder_1.ControllerHolder.KuroSdkController.OpenWebView("", e, !0, !0, !0)
    }
    static RequestFirstShareReward(r)
    {
        var e = new Protocol_1.Aki.Protocol.BCs;
        e.x8n = r, Net_1.Net.Call(20084, e; e =>
        {
            e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (ModelManager_1.ModelManager.ChannelModel.MarkActionShared(r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFirstShare))
        })
    }
    static GetOpenedShareIds()
    {
        return ModelManager_1.ModelManager.ChannelModel.GetOpenedShareIds()
    }
    static CouldShare()
    {
        return 0 < ModelManager_1.ModelManager.ChannelModel.GetOpenedShareIds().length
    }
    static ShareChannel(e, r, o, t, n)
    {
        r ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 54, "分享图片", ["channel", e], ["shareConfigId", t], ["arraySize", r.Num()]); ModelManager_1.ModelManager.ChannelModel.SharingActionId = o; ModelManager_1.ModelManager.ChannelModel.SharingConfigId = t; ModelManager_1.ModelManager.ChannelModel.ShareReportExtraType = n, (o = new KuroSdkData_1.ShareData).platform = String(e), ControllerHolder_1.ControllerHolder.KuroSdkController.ShareByteData(o, r)) : Log_1.Log.CheckError() && Log_1.Log.Error("KuroSdk", 54, "分享图片数据为空")
    }
    static CL1(e, r, o, t)
    {
        var n = new LogReportDefine_1.ShareEvent;
        n.i_share_channel = r;
        n.i_share_result = t ? 1 : 0;
        n.i_share_scene = e;
        n.i_extra_choose = o, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(n)
    }
    static ShareGacha(e)
    {
        let r = 5;
        1 === e.length && (o = ConfigManager_1.ConfigManager.GachaConfig.GetItemIdType(e[0].e9n.L8n); r = 2 === o ? 4 : 3);
        var o = {
            ScreenShot: !1,
            IsHiddenBattleView: !1,
            HandBookPhotoData: void 0,
            GachaData: e,
            ShareId: r
        };
        UiManager_1.UiManager.OpenView("PhotoSaveView", o)
    }
}
exports.ChannelController = ChannelController, (_a = ChannelController).dEt = e =>
{
    for (const r of e.mGs) ModelManager_1.ModelManager.ChannelModel.MarkActionShared(r)
};
ChannelController.CEt = e =>
{
    var r = ModelManager_1.ModelManager.ChannelModel.SharingActionId;
    o = ModelManager_1.ModelManager.ChannelModel.SharingConfigId;
    t = ModelManager_1.ModelManager.ChannelModel.ShareReportExtraType;
    e && ModelManager_1.ModelManager.ChannelModel.CouldGetShareReward(r) && _a.RequestFirstShareReward(r), _a.CL1(r, o, t, e)
};
//# sourceMappingURL=ChannelController.js.map
