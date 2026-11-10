"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecommendQualityModel = void 0;
const Info_1 = require("../../../Core/Common/Info");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
CloudGameManager_1 = require("../../Manager/CloudGameManager");
ConfigManager_1 = require("../../Manager/ConfigManager");
UiManager_1 = require("../../Ui/UiManager");
class RecommendQualityModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.QualityRangeMap = void 0;
        this.nml = void 0;
        this.sml = 0;
        this.aml = !1;
        this.IsNeedApply = !1;
        this.NeedApplyQuality = 2
    }
    OnInit()
    {
        var e;
        return CloudGameManager_1.CloudGameManager.IsCloudGame ? (this.aml = !0, void 0 !== (e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetRecommendQualityLv()) && (this.SaveApply(e), !0)) : Info_1.Info.IsHomeConsolePlatform() && !Info_1.Info.IsWinGDKPlatform() ? this.aml = !0 : (this.aml = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsFinishRecommendQuality, !1), !0)
    }
    OnClear()
    {
        return !0
    }
    InitQualityRangeMap()
    {
        this.QualityRangeMap = new Map([[0, [0, 1, 2]], [1, [1, 2, 3]], [2, [2, 3]], [3, [3]], [4, [2, 3, 4]], [5, [3, 4, 5]]])
    }
    InitQualityList()
    {
        this.QualityRangeMap || this.InitQualityRangeMap();
        this.nml = [];
        this.sml = 0;
        var e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetQualityRange();
        let t = this.QualityRangeMap?.get(e);
        if (t)
        {
            e = GameSettingsManager_1.GameSettingsManager.ValidApplyConfigMap.get(GameSettingsDefine_1.EFunction.IMAGEQUALITY);
            const n = e?.OptionsName ?? [];
            r = e?.OptionsValue ?? [];
            i = GameSettingsManager_1.GameSettingsManager.GetMaxQualityLevelByResourceTier();
            o = (void 0 !== i && t.some(e => e > i) && (t = r.filter(e => e <= i && void 0 !== GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDeviceRenderFeature(e)).sort((e, t) => e - t).slice(-t.length)), GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetRecommendQualityLv());
            t.forEach((e, t) =>
            {
                var i = "T_LoginSetQuality" + (e + 1);
                i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i);
                a = r.indexOf(e);
                a = {
                    Quality: e,
                    Name: n[a] ?? n[0],
                    IsRecommend: o === e,
                    Bg: i
                };
                this.nml.push(a), a.IsRecommend && (this.sml = t)
            })
        }
    }
    GetQualityList()
    {
        return this.nml ?? []
    }
    GetRecommendQualityIndex()
    {
        return this.sml
    }
    SaveApply(e)
    {
        this.IsNeedApply = !0;
        this.NeedApplyQuality = e
    }
    FinishRecommendQualityShow()
    {
        LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsFinishRecommendQuality, !0)
    }
    CheckOpenRecommendQuality()
    {
        this.aml || GameSettingsManager_1.GameSettingsManager.HasImageQualityOrSubSettingLoginOverride() ? UiManager_1.UiManager.CloseView("CreateCharacterView") : UiManager_1.UiManager.OpenView("RecommendQualityView")
    }
}
exports.RecommendQualityModel = RecommendQualityModel;
//# sourceMappingURL=RecommendQualityModel.js.map
