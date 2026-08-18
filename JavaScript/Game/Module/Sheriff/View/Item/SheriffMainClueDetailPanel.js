"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffMainCluePagePoint = exports.SheriffMainClueDetailPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
class SheriffMainClueDetailPanel extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.Proxy = void 0;
        this.AnomalyInfo = void 0;
        this.DataList = [];
        this.CurIndex = 0;
        this.Of0 = void 0;
        this.LevelSequencePlayer = void 0;
        this.Nf0 = () => new SheriffMainCluePagePoint;
        this.iR0 = () =>
        {
            this.CurIndex >= this.DataList.length - 1 || (this.CurIndex++; this.Of0.RefreshByData(this.DataList.map((i, e) => e === this.CurIndex)); this.RefreshClueDetail())
        };
        this.rR0 = () =>
        {
            this.CurIndex <= 0 || (this.CurIndex--; this.Of0.RefreshByData(this.DataList.map((i, e) => e === this.CurIndex)); this.RefreshClueDetail())
        };
        this.oR0 = () =>
        {
            this.Proxy.CloseClueDetail()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIHorizontalLayout], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [8, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.iR0], [1;
this.rR0], [8;
this.oR0]]
    }
    OnStart()
    {
        this.Proxy = this.ExtraParams;
        this.Of0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4); this.Nf0);
        var i = this.Proxy.GetAnomalyInfo();
        this.AnomalyInfo = i;
        this.DataList = ModelManager_1.ModelManager.SheriffModel.GetClueListByAnomalyId(i.AnomalyId);
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow()
    {
        this.UiViewSequence?.PlayOrReplaySequenceByName("Start");
        this.CurIndex = this.Proxy.CurrentClickedClueIndex;
        var e = [];
        for (let i = 0; i < this.DataList.length; i++) e.push(i === this.CurIndex);
        this.Of0.RefreshByData(e);
        this.RefreshClueDetail()
    }
    RefreshClueDetail()
    {
        var i = 0 < this.CurIndex;
        e = this.CurIndex < this.DataList.length - 1;
        e = (this.GetButton(0)?.RootUIComp.SetUIActive(e); this.GetButton(1)?.RootUIComp.SetUIActive(i); this.LevelSequencePlayer.PlayOrReplaySequenceByName("Switch"); this.AnomalyInfo.ClueIds.includes(this.DataList[this.CurIndex]));
        i = (this.GetTexture(2).SetUIActive(e); this.GetText(3).SetUIActive(!e); this.GetText(6).changeColor);
        this.GetText(6).SetChangeColor(e, i), e ? (i = ConfigManager_1.ConfigManager.SheriffConfig.GetClueConfigById(this.DataList[this.CurIndex]); this.SetTextureByPath(i.Icon; this.GetTexture(2)); this.GetText(6).ShowTextNew(i.Name); this.GetText(7).ShowTextNew(i.Desc)) : (this.GetText(6).ShowTextNew("Inference_Desc_6"); this.GetText(7).ShowTextNew("Inference_Desc_7"))
    }
}
exports.SheriffMainClueDetailPanel = SheriffMainClueDetailPanel;
class SheriffMainCluePagePoint extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite]]
    }
    Refresh(i, e, t)
    {
        this.GetSprite(1).SetUIActive(i);
        this.GetSprite(0).SetUIActive(!i)
    }
}
exports.SheriffMainCluePagePoint = SheriffMainCluePagePoint;
//# sourceMappingURL=SheriffMainClueDetailPanel.js.map
