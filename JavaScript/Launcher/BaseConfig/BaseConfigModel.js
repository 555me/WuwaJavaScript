"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.parseClientEntryJson = exports.EntryJson = exports.BaseConfigModel = void 0;
class BaseConfigModel
{}(exports.BaseConfigModel = BaseConfigModel).BaseConfig = new Map;
BaseConfigModel.PublicConfigLoaded = !1;
BaseConfigModel.BuildInfoMap = new Map;
BaseConfigModel.ConfigVersionMap = new Map;
BaseConfigModel.ParamsConfigInited = !1;
BaseConfigModel.EntryJson = void 0;
BaseConfigModel.GrayBoxConfigMap = new Map;
BaseConfigModel.BoxResultMap = new Map;
class EntryJson
{
    constructor(i, s)
    {
        this.CdnUrl = void 0;
        this.SpeedRatio = -0;
        this.PriceRatio = -0;
        this.NoticeUrl = "";
        this.LoginServers = void 0;
        this.PrivateServers = void 0;
        this.GmOpen = !1;
        this.RptOpen = !0;
        this.AsyncCheck = !1;
        this.NewHttpTimer = !0;
        this.NewHttpApi = !0;
        this.GARUrl = "";
        this.TDCfg = void 0;
        this.KDCfg = void 0;
        this.LogReport = void 0;
        this.PackageUpdateUrl = void 0;
        this.PackageUpdateDescUrl = void 0;
        this.ParallelPackageDescUrl = void 0;
        this.IosAuditFirstDownloadTip = !1;
        this.MixUri = "";
        this.ResUri = "";
        this.GachaUrl = void 0;
        this.GrayBox = void 0;
        this.VulkanSettings = void 0;
        this.UdpDelay = void 0;
        this.CdnEvalCfg = void 0;
        this.CdnScoreCfg = void 0;
        this.SDKEnvironment = void 0;
        this.CdnUrl = (s && s.CdnUrl ? s : i).CdnUrl;
        this.SpeedRatio = s && void 0 !== s.SpeedRatio ? s.SpeedRatio : i.SpeedRatio ?? 0;
        this.PriceRatio = s && void 0 !== s.PriceRatio ? s.PriceRatio : i.PriceRatio ?? 0;
        this.NoticeUrl = (s && void 0 !== s.NoticeUrl ? s : i).NoticeUrl;
        this.LoginServers = (s && s.LoginServers ? s : i).LoginServers;
        this.PrivateServers = (s && s.PrivateServers ? s : i).PrivateServers;
        this.GmOpen = s && void 0 !== s.GmOpen ? s.GmOpen : i.GmOpen ?? !1;
        this.RptOpen = s && void 0 !== s.RptOpen ? s.RptOpen : i.RptOpen ?? !0;
        this.AsyncCheck = s && void 0 !== s.AsyncCheck ? s.AsyncCheck : i.AsyncCheck ?? !1;
        this.NewHttpTimer = s && void 0 !== s.NewHttpTimer ? s.NewHttpTimer : i.NewHttpTimer ?? !0;
        this.NewHttpApi = s && void 0 !== s.NewHttpApi ? s.NewHttpApi : i.NewHttpApi ?? !0;
        this.GARUrl = s && void 0 !== s.GARUrl ? s.GARUrl : i.GARUrl ?? "";
        this.TDCfg = (s && s.TDCfg ? s : i).TDCfg;
        this.KDCfg = (s && s.KDCfg ? s : i).KDCfg;
        this.ServerTimeUrl = s && void 0 !== s.ServerTimeUrl ? s.ServerTimeUrl : i.ServerTimeUrl ?? [];
        this.LogReport = (s && s.LogReport ? s : i).LogReport;
        this.IosAuditFirstDownloadTip = s && void 0 !== s.IosAuditFirstDownloadTip ? s.IosAuditFirstDownloadTip : i.IosAuditFirstDownloadTip ?? !1;
        this.MixUri = s && void 0 !== s.MixUri ? s.MixUri : i.MixUri ?? "";
        this.ResUri = s && void 0 !== s.ResUri ? s.ResUri : i.ResUri ?? "";
        this.GachaUrl = (s && s.GachaUrl ? s : i).GachaUrl;
        this.PackageUpdateUrl = (s && s.PackageUpdateUrl ? s : i).PackageUpdateUrl;
        this.PackageUpdateDescUrl = (s && s.PackageUpdateDescUrl ? s : i).PackageUpdateDescUrl;
        this.ParallelPackageDescUrl = (s && s.ParallelPackageDescUrl ? s : i).ParallelPackageDescUrl;
        this.GrayBox = (s && s.GrayBox ? s : i).GrayBox;
        this.VulkanSettings = (s && s.VulkanSettings ? s : i).VulkanSettings;
        this.SDKEnvironment = (s && s.SDKEnvironment ? s : i).SDKEnvironment;
        this.UdpDelay = (s && s.UdpDelay ? s : i).UdpDelay;
        this.CdnEvalCfg = (s && s.CdnEvalCfg ? s : i).CdnEvalCfg;
        this.CdnScoreCfg = (s && s.CdnScoreCfg ? s : i).CdnScoreCfg
    }
}

function parseGrayBox(i)
{}

function parseClientEntryJson(t, i)
{
    let o = void 0;
    h = void 0;
    Object.entries(i).forEach(i =>
    {
        var s = i[0];
        i = i[1];
        "default" === s ? o = i : s === t && (h = i)
    });
    i = new EntryJson(o, h);
    parseGrayBox((BaseConfigModel.EntryJson = i).GrayBox)
}
exports.EntryJson = EntryJson;
exports.parseClientEntryJson = parseClientEntryJson;
//# sourceMappingURL=BaseConfigModel.js.map
