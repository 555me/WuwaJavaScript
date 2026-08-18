"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerTotalScoreSharePanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
WheelTowerShareTeamItem_1 = require("../Component/WheelTowerShareTeamItem");
WheelTowerSeasonMedalView_1 = require("./Season/WheelTowerSeasonMedalView");
SHARE_TEAM_MAX_NUM = 5;
class WheelTowerTotalScoreSharePanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.TeamScrollLayout = void 0;
        this.FGv = void 0;
        this.Grf = () =>
        {
            return new WheelTowerShareTeamItem_1.WheelTowerShareTeamItem
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [4, UE.UIText], [1, UE.UIText], [9, UE.UIText], [5, UE.UIText], [6, UE.UIText], [7, UE.UILayoutBase], [2, UE.UITexture], [3, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {
        this.TeamScrollLayout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(7); this.Grf), await this.jGv()
    }
    async jGv()
    {
        var e = (ConfigManager_1.ConfigManager.WheelTowerConfig?.GetSeasonConfig(ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId()))?.BossBgPrefab;
        e && (this.FGv = new WheelTowerSeasonMedalView_1.WheelTowerSeasonBgItem, await this.FGv.CreateThenShowByPathAsync(e; this.GetItem(0)))
    }
    OnStart()
    {
        this.FGv?.GetSequencePlayer().PlaySequence("Start");
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetMaxChallengeRound(),
            [a, r] = ModelManager_1.ModelManager.WheelTowerModel.GetBossProgress(e);
        e = ModelManager_1.ModelManager.WheelTowerModel.GetBossInfoByRound(e);
        e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "Share_NewTowerTotal_1002", e.UJ_), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "Share_NewTowerTotal_1003", a, r), ModelManager_1.ModelManager.WheelTowerModel.GetTotalScore());
        a = (this.GetText(4)?.SetText(e.toString()), ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord().Qif);
        r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "Share_NewTowerTotal_1001", a.length.toString()), [...a].sort((e, a) => a.Jdf - e.Jdf).slice(0, SHARE_TEAM_MAX_NUM));
        a = (this.TeamScrollLayout?.RefreshByData(r), ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId());
        a = (0 !== a && (r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonConfig(a); this.SetTextureByPath(r.VersionIconMain; this.GetTexture(2)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r.Name)), ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(e));
        r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(a);
        this.SetTextureByPath(r.Icon; this.GetTexture(3))
    }
    OnFinishShow()
    {
        this.FGv?.StopAllTweenAndSpine()
    }
    GetBlurOverrideActor()
    {
        return (this.RootActor?.GetComponentByClass(UE.TsUiBlur_C.StaticClass())).OverrideItem
    }
}
exports.WheelTowerTotalScoreSharePanel = WheelTowerTotalScoreSharePanel;
//# sourceMappingURL=WheelTowerTotalScoreSharePanel.js.map
