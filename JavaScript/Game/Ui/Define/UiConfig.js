"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    StringBuilder_1 = require("../../../Core/Utils/StringBuilder"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    InputSettingsManager_1 = require("../../InputSettings/InputSettingsManager"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    LoadingDefine_1 = require("../../Module/Loading/LoadingDefine"),
    InputDefine_1 = require("../Input/InputDefine"),
    InputMappingsDefine_1 = require("../InputDistribute/InputMappingsDefine"),
    UiViewStorage_1 = require("../UiViewStorage"),
    UiLayerType_1 = require("./UiLayerType"),
    UiViewInfo_1 = require("./UiViewInfo");
class UiConfig {
    static TryGetViewInfo(r) {
        let n = UiConfig.Jcr.get(r);
        if (!n) {
            var t = ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(r),
                o = UiViewStorage_1.UiViewStorage.GetUiTsInfo(r);
            if (!o) return void(Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 16,
                "[UiConfig.TryGetViewInfo] 未在UiViewManager中注册", ["name", r]));
            var a = o.ResourceId;
            let e = "",
                i = "";
            if (this.zcr(r)) e = ConfigManager_1.ConfigManager.CommonConfig.GetDebugGmViewPath(r), i = e;
            else {
                var g = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourceConfig(a);
                if (!g) return void(Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 16,
                    "[UiConfig.TryGetViewInfo] 找不到界面配置", ["name", r], ["resourceId", a]));
                e = g.Path, i = g.PcPath
            }
            var s = [];
            if (t.SkipAnim)
                if (t.IsShortKeysExitView) {
                    for (var [f, _] of InputDefine_1.openViewActionsMap.entries())
                        if (r === _) {
                            if ("Escape" === (InputSettingsManager_1.InputSettingsManager.GetActionBinding(f)
                                    ?.GetPcKey())
                                ?.GetKeyName()) break;
                            s.push(f);
                            break
                        } s.push(InputMappingsDefine_1.actionMappings.Ui返回)
                } else Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 37,
                    "[UiConfig.SkipAnim] 配置错误,跳过动画功能前提为IsShortKeysExitView=True");
            a = UiLayerType_1.ELayerType[t.Type];
            n = new UiViewInfo_1.UiViewInfo(r, a, o.Ctor, e, i, t.ObstructUi, t.AudioEvent, t.OpenAudioEvent, t
                .LoopAudioEvent, t.CloseAudioEvent, t.KeepLoopEvent, t.TimeDilation, t.ShowCursorType, t
                .CanOpenViewByShortcutKey, t.IsShortKeysExitView, o.SourceType, t.LoadAsync, t.NeedGC, t
                .IsFullScreen, UiLayerType_1.NORMAL_CONTAINER_TYPE & a ? ConfigManager_1.ConfigManager
                .UiViewConfig.GetUiNormalConfig(r)
                .SortIndex : -1, t.CommonPopBg, t.CommonPopBgKey, t.ScenePath, t.ExtraScenePath, t.IsPermanent,
                s, t.FunctionCondition, t.ScenePointTag), UiConfig.Jcr.set(r, n)
        }
        return n
    }
    static zcr(e) {
        return "GmView" === e || "LoginDebugView" === e
    }
    static RewritePath(e, i, r) {
        i = i?.GetExtraResourceId?.(r);
        !i || StringUtils_1.StringUtils.IsBlank(i) ? (e.Path = e.ConfigPath, e.PcPath = e.ConfigPcPath) : (r =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourceConfig(i)) ? (e.Path = r.Path, e.PcPath =
            r.PcPath) : (Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 10,
                "[UiConfig.RewritePath] 找不到界面配置", ["name", e.Name], ["resourceId", i]), e.Path = e.ConfigPath, e
            .PcPath = e.ConfigPcPath)
    }
    static RewritePopFrameType(e, i, r) {
        i = i?.GetExtraPopFrameType?.(r);
        e.CommonPopBg = void 0 === i ? e.ConfigCommonPopBg : i
    }
    static GetCsViewProxyInfo() {
        var e = this.Jcr.get("CsViewProxy");
        return e || (e = UiViewStorage_1.UiViewStorage.GetUiTsInfo("CsViewProxy"), e = new UiViewInfo_1.UiViewInfo(
            "CsViewProxy", UiLayerType_1.ELayerType.Normal, e.Ctor, "", "", [], "", "", "", "", !1, 1, 0, !
            1, !1, void 0, !1, !1, !1, -1, 0, "", "", [], !1, [], 0), this.Jcr.set("CsViewProxy", e), e)
    }
    static GetMemoryTag(e) {
        var i = ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(e);
        return i.MemoryModuleTag ? (this.__m.Clear(), this.__m.Append(i.MemoryModuleTag), this.__m.Append("."), this
            .__m.Append(e), this.__m.ToString()) : e
    }
}(exports.UiConfig = UiConfig)
.__m = new StringBuilder_1.StringBuilder, UiConfig.Jcr = new Map, UiConfig.CanOpenWhileClearSceneViewNameSet = new Set(
    LoadingDefine_1.loadingViewList);
//# sourceMappingURL=UiConfig.js.map
