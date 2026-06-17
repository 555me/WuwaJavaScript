"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiViewInfo = void 0;
const Info_1 = require("../../../Core/Common/Info");
ConfigManager_1 = require("../../Manager/ConfigManager");
UiLayerType_1 = require("./UiLayerType");
class UiViewInfo
{
    constructor(e, i, o, t, s, a, h, R, n, V, w, l, r, u, c, p, g, y, f, C, v, S, b, M, _, U, W; I = "")
    {
        this.Name = e;
        this.Type = i;
        this.Ctor = o;
        this.ConfigPath = t;
        this.ConfigPcPath = s;
        this.BeObstructView = a;
        this.AudioEvent = h;
        this.OpenAudioEvent = R;
        this.LoopAudioEvent = n;
        this.CloseAudioEvent = V;
        this.KeepLoopEvent = w;
        this.TimeDilation = l;
        this.ShowCursorType = r;
        this.CanOpenViewByShortcutKey = u;
        this.IsShortKeysExitView = c;
        this.SourceType = p;
        this.LoadAsync = g;
        this.NeedGc = y;
        this.IsFullScreen = f;
        this.SortIndex = C;
        this.ConfigCommonPopBg = v;
        this.CommonPopBgKey = S;
        this.ScenePathInternal = b;
        this.ExtraScenePath = M;
        this.IsPermanent = _;
        this.SkipAnimActions = U;
        this.FunctionCondition = W;
        this.ScenePointTag = I;
        this.CF_ = UiLayerType_1.ELayerType.Normal;
        this.CommonPopBg = 0;
        this.Path = "";
        this.PcPath = "";
        this.CF_ = this.Type;
        this.CommonPopBg = this.ConfigCommonPopBg;
        this.Path = this.ConfigPath;
        this.PcPath = this.ConfigPcPath
    }
    SetContainerLayerType(e)
    {
        e ? (this.CF_ = e; this.Type < e && (this.Type = e)) : (e = ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(this.Name); e = UiLayerType_1.ELayerType[e.Type]; this.CF_ = e)
    }
    GetContainerLayerType()
    {
        return this.CF_
    }
    get UiPath()
    {
        return !Info_1.Info.IsInTouch() && this.PcPath ? this.PcPath : this.Path
    }
    get ScenePath()
    {
        var e = UiViewInfo.Zcr.get(this.Name);
        return e ? ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(e).ScenePath : this.ScenePathInternal
    }
}(exports.UiViewInfo = UiViewInfo).Zcr = new Map([["RoleBreachView", "RoleRootView"], ["RoleSkillView", "RoleRootView"], ["RoleBreachSuccessView", "RoleRootView"], ["RoleElementView", "RoleRootView"], ["RoleAttributeDetailView", "RoleRootView"], ["RoleLevelUpView", "RoleRootView"], ["RoleFavorInfoView", "RoleRootView"], ["RoleSelectionView", "RoleRootView"], ["PhantomBattleFettersView", "RoleRootView"], ["RoleDevRootView", "RoleRootView"], ["RoleSkillMergeView", "RoleRootView"], ["RoleDevelopRootView", "RoleRootView"], ["WeaponReplaceView", "WeaponRootView"], ["WeaponBreachSuccessView", "WeaponRootView"], ["WeaponResonanceSuccessView", "WeaponRootView"], ["SkinRootView", "WeaponRootView"], ["VisionRecoveryResultView", "CalabashRootView"], ["VisionRecoveryBatchResultView", "CalabashRootView"], ["VisionRefineResultView", "CalabashRootView"], ["VisionRefineSubResultView", "CalabashRootView"], ["GachaScanView", "DrawMainView"], ["WeeklyRogueAttributeDetailView", "WeeklyRogueInfo"], ["PhantomManageConfigView", "CalabashRootView"], ["SurvivorsAttributeDetailView", "SurvivorsHandbookView"]]);
//# sourceMappingURL=UiViewInfo.js.map
