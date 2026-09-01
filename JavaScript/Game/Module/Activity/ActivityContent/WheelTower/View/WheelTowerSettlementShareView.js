"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerSettlementShareView = void 0;
const UE = require("ue");
GaChaShareById_1 = require("../../../../../../Core/Define/ConfigQuery/GaChaShareById");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
WheelTowerSettlementBossResultPanel_1 = require("../Component/Settlement/WheelTowerSettlementBossResultPanel");
WheelTowerSettlementRoleItem_1 = require("../Component/Settlement/WheelTowerSettlementRoleItem");
WheelTowerSettlementRoundPanel_1 = require("../Component/Settlement/WheelTowerSettlementRoundPanel");
WheelTowerSettlementScorePanel_1 = require("../Component/Settlement/WheelTowerSettlementScorePanel");
WheelTowerModeTitleItem_1 = require("../Component/WheelTowerModeTitleItem");
class WheelTowerSettlementShareView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.dzg = void 0;
        this.Czg = void 0;
        this.pzg = void 0;
        this.vzg = void 0;
        this.tFe = void 0;
        this.uyi = () => new WheelTowerSettlementRoleItem_1.WheelTowerSettlementRoleItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIVerticalLayout], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {
        this.dzg = new WheelTowerModeTitleItem_1.WheelTowerModeSettlementTitleItem;
        this.Czg = new WheelTowerSettlementRoundPanel_1.WheelTowerSettlementRoundPanel;
        this.pzg = new WheelTowerSettlementScorePanel_1.WheelTowerSettlementScorePanel;
        this.vzg = new WheelTowerSettlementBossResultPanel_1.WheelTowerSettlementBossResultPanel;
        this.tFe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4); this.uyi; this.GetItem(5).GetOwner()), await Promise.all([this.dzg.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.Czg.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.pzg.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.vzg.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())])
    }
    OnStart()
    {
        var e = this.OpenParam,
            [t, n] = this.IvC(e.BossInfoList);
        n = n % e.MaxBossWaveNum;
        n = 0 != n ? n : e.MaxBossWaveNum;
        r = ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(e.TotalScore);
        this.dzg?.Refresh(e.EndlessMode);
        this.Czg?.RefreshRoundScore(e.CurrentScore);
        this.pzg?.RefreshTotalScore(e.TotalScore);
        this.pzg?.RefreshScoreLevel(r);
        this.pzg?.RefreshRoundWave(e.EndlessMode, t, n, e.MaxBossWaveNum);
        this.vzg?.Refresh(e.BossInfoList);
        this.tFe?.RefreshByData(e.RoleList);
        let o = e.RoleList[0].RoleId;
        ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(o) && (o = ModelManager_1.ModelManager.WheelTowerModel.GetRealRoleId(o));
        r = GaChaShareById_1.configGaChaShareById.GetConfig(o);
        this.SetTextureByPath(r.SharePic; this.GetTexture(7));
        this.vzg?.SetBossScrollEnable(!1)
    }
    IvC(e)
    {
        let t = 1;
        n = 0;
        for (const o of e)
        {
            o.BossInfo.Round > t && (t = o.BossInfo.Round);
            var r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(o.BossInfo.WaveConfigId);
            n = r.Wave
        }
        return [t, n]
    }
}
exports.WheelTowerSettlementShareView = WheelTowerSettlementShareView;
//# sourceMappingURL=WheelTowerSettlementShareView.js.map
