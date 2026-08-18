"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiViewInfo = void 0;
const Info_1 = require("../../../Core/Common/Info");
ConfigManager_1 = require("../../Manager/ConfigManager");
UiConfig_1 = require("./UiConfig");
UiLayerType_1 = require("./UiLayerType");
UiScenePathResolver_1 = require("./UiScenePathResolver");
class UiViewInfo
{
    constructor(i, t, s, e, h, r, n, o, a, f, u, y, U, _, g, c, p, C, v, L, T, l, I, q, M, S; d = ""; P = 0; x = !1)
    {
        this.Name = i;
        this.Type = t;
        this.Ctor = s;
        this.ConfigPath = e;
        this.ConfigPcPath = h;
        this.BeObstructView = r;
        this.AudioEvent = n;
        this.OpenAudioEvent = o;
        this.LoopAudioEvent = a;
        this.CloseAudioEvent = f;
        this.KeepLoopEvent = u;
        this.TimeDilation = y;
        this.ShowCursorType = U;
        this.CanOpenViewByShortcutKey = _;
        this.IsShortKeysExitView = g;
        this.SourceType = c;
        this.LoadAsync = p;
        this.NeedGc = C;
        this.IsFullScreen = v;
        this.SortIndex = L;
        this.ConfigCommonPopBg = T;
        this.CommonPopBgKey = l;
        this.SceneIdInternal = I;
        this.IsPermanent = q;
        this.SkipAnimActions = M;
        this.FunctionCondition = S;
        this.ScenePointTag = d;
        this.LockWorldRender = P;
        this.LockFrameRate = x;
        this.CF_ = UiLayerType_1.ELayerType.Normal;
        this.CommonPopBg = 0;
        this.Path = "";
        this.PcPath = "";
        this.ExtraDynamicData = void 0;
        this.CF_ = this.Type;
        this.CommonPopBg = this.ConfigCommonPopBg;
        this.Path = this.ConfigPath;
        this.PcPath = this.ConfigPcPath
    }
    SetContainerLayerType(i)
    {
        i ? (this.CF_ = i; this.Type < i && (this.Type = i)) : (i = ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(this.Name); i = UiLayerType_1.ELayerType[i.Type]; this.CF_ = i)
    }
    GetContainerLayerType()
    {
        return this.CF_
    }
    get UiPath()
    {
        return !Info_1.Info.IsInTouch() && this.PcPath ? this.PcPath : this.Path
    }
    get SceneId()
    {
        if (this.Type !== UiLayerType_1.ELayerType.Normal) return "";
        var i = UiScenePathResolver_1.UiScenePathResolver.UiViewToRootViewForUiScene.get(this.Name);
        if (i)
        {
            i = UiConfig_1.UiConfig.TryGetViewInfo(i);
            if (i) return i.SceneId
        }
        if (this.ExtraDynamicData)
        {
            i = this.ExtraDynamicData.GetSceneId();
            if (i) return i
        }
        return this.SceneIdInternal
    }
}
exports.UiViewInfo = UiViewInfo;
//# sourceMappingURL=UiViewInfo.js.map
