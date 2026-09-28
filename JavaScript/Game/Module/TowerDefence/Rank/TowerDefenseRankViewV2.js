"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseRankViewV2 = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
PopupCaptionToggleItem_1 = require("../../../Ui/Common/PopupCaptionToggleItem");
UiManager_1 = require("../../../Ui/UiManager");
SolarSpeedDefine_1 = require("../../Activity/ActivityContent/SolarisSpeed/SolarSpeedDefine");
TowerDefenseRolePanel_1 = require("../../Activity/ActivityContent/SolarisSpeed/View/TowerDefenseRolePanel");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
SmallItemGrid_1 = require("../../Common/SmallItemGrid/SmallItemGrid");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
TowerDefenceController_1 = require("../TowerDefenceController");
TowerDefenceDefine_1 = require("../TowerDefenceDefine");
posTextures = ["FormationOnline1PIcon", "FormationOnline2PIcon", "FormationOnline3PIcon"];
OWNER_NORMAL_RANKBG = "T_oNlineLordGymRankBgNor";
class TowerDefenseRankViewV2 extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Qyi = void 0;
        this.yPy = void 0;
        this.B7t = void 0;
        this.Isc = void 0;
        this.Tsc = void 0;
        this.HLn = void 0;
        this.$pt = void 0;
        this.Mwy = !1;
        this.C5e = () =>
        {
            var e = new TowerDefenseRankTabItemV2;
            return e.OpenParam = this.HLn, e
        };
        this.bsc = () =>
        {
            var e = new TowerDefenseRankItemV2;
            return e.OpenParam = this.HLn, e
        }
    }
    OnRegisterComponent()
    {
        this.HLn = this.OpenParam;
        this.HLn.RegisterView(this);
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIHorizontalLayout], [6, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await Promise.all([this.HLn.RequestRankData();
this.Lsc();
this.wsc();
this.zDn()]);
        this.SPy();
        this.Rsc();
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    async zDn()
    {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, await this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.Qyi.SetHelpBtnActive(!1), await this.Asc();
        this.Qyi.SetTitle(TowerDefenceController_1.TowerDefenseController.GetActivitySubViewTitle())
    }
    async Asc()
    {
        this.yPy = new PopupCaptionToggleItem_1.PopupCaptionToggleItem, await this.yPy.CreateByResourceIdAsync("TogTabCName"; this.Qyi.GetToggleRootItem());
        this.yPy.SetClickToggleCallback(this.HLn.ToggleAnonymousClick);
        this.yPy.SetNameText("PrefabTextItem_1272901509_Text");
        this.yPy.SetUiActive(!1)
    }
    SPy()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.RankData.IsOpenAnonymousName ? 1 : 0;
        this.yPy?.InitToggleState(e)
    }
    OnStart()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.RankData.IsOwnSingleBestRecord(this.HLn.InstanceId);
        this.B7t.GetLayoutItemByIndex(e ? TowerDefenceDefine_1.ETabType.Single : TowerDefenceDefine_1.ETabType.Online)?.SetToggleState(!0, !0)
    }
    async wsc()
    {
        this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5); this.C5e; this.GetItem(6).GetOwner());
        var e = Object.values(TowerDefenceDefine_1.ETabType).filter(e => "number" == typeof e);
        await this.B7t.RefreshByDataAsync(e)
    }
    Rsc()
    {
        this.Isc = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.bsc)
    }
    async Lsc()
    {
        this.Tsc = new TowerDefenseRankOwnerItemV2;
        this.Tsc.OpenParam = this.HLn, await this.Tsc.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())
    }
    async Psc(e, t)
    {
        var i = ModelManager_1.ModelManager.TowerDefenseModel.RankData.GetRankDataListByTabType(e);
        s = 0 < i.length;
        s = (this.GetItem(3)?.SetUIActive(!s); this.Isc.SetTargetRootComponentActive(s), s && await this.Isc.RefreshByDataAsync(i, !1, t), ModelManager_1.ModelManager.TowerDefenseModel.RankData.GetSelfRankDataByTabType(e));
        this.Tsc.Refresh(s, !1, 0)
    }
    ResetLastTabItemSelected(e)
    {
        this.B7t.GetLayoutItemByIndex(e)?.SetToggleState(!1)
    }
    RefreshContent(e)
    {
        var t = !this.Mwy;
        t = (this.Mwy = !0, t || (this.$pt?.StopSequenceByKey("Switch"); this.$pt?.PlayLevelSequenceByName("Switch")), new UiAsyncTask_1.UiAsyncTask("TowerDefenseRankViewV2.RefreshContent", async () =>
        {
            await this.Psc(e, !0)
        }));
        this.RunAsyncTask(t);
        this.xsc(e)
    }
    xsc(e)
    {
        e = ModelManager_1.ModelManager.TowerDefenseModel.RankData.GetSelfRankDataByTabType(e);
        this.yPy?.SetUiActive(e.IsInRank)
    }
    RefreshContentShowName()
    {
        this.Tsc.RefreshPlayerName();
        var t = this.Isc.Iei;
        i = this.Isc.NCi;
        for (let e = t; e <= i;
            ++e)
        {
            var s = this.Isc.TryGetCachedData(e);
            s && s.IsSelfInData && this.Isc.RefreshGridProxy(e)
        }
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear()
    }
}
exports.TowerDefenseRankViewV2 = TowerDefenseRankViewV2;
class TowerDefenseRankTabItemV2 extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Esc = void 0;
        this.R$l = void 0;
        this.Bke = () =>
        {
            this.R$l.TabItemToggle(this.Esc)
        }
    }
    OnRegisterComponent()
    {
        this.R$l = this.OpenParam;
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Bke]]
    }
    OnStart()
    {
        this.GetExtendToggle(0)?.CanExecuteChange.Bind(() => this.R$l.TabItemCanExecuteChange(this.Esc));
        this.GetItem(2)?.SetUIActive(!1)
    }
    GetKey(e, t)
    {
        return e
    }
    Refresh(e, t, i)
    {
        this.Esc = e, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), TowerDefenceDefine_1.tabText[e])
    }
    SetToggleState(e; t = !1)
    {
        e = e ? 1 : 0;
        this.GetExtendToggle(0)?.SetToggleState(e, t)
    }
}
class TowerDefenseRankFormationItemV2 extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.sft = void 0;
        this.rsc = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIItem], [4, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.sft = new SmallItemGrid_1.SmallItemGrid, await this.sft.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    Nfy()
    {
        var e;
        t = this.GetTexture(2);
        this.Pe && this.Pe.IsOnline ? (t.SetUIActive(!0); e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(posTextures[this.Pe.Pos] ?? posTextures[2]); this.SetTextureByPath(e, t)) : t.SetUIActive(!1)
    }
    ssc()
    {
        var e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(this.Pe.RoleSkinId);
        t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.RoleId);
        this.rsc || (this.rsc = {
            Type: 2,
            Data: void 0
        });
        this.rsc.ItemConfigId = e.RoleId;
        this.rsc.SkinId = this.Pe.RoleSkinId;
        this.rsc.BottomTextId = "Text_LevelShow_Text";
        this.rsc.BottomTextParameter = [this.Pe.RoleLevel];
        this.rsc.ElementId = t.ElementId;
        this.sft.Apply(this.rsc)
    }
    Odc()
    {
        var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefensePhantomById(this.Pe.PhantomId);
        e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(e.PhantomItemId);
        this.SetTextureByPath(e.IconMiddle; this.GetTexture(1))
    }
    Refresh(e, t, i)
    {
        e = !(this.Pe = e).IsEmpty;
        this.GetItem(3)?.SetUIActive(e);
        this.GetItem(4)?.SetUIActive(!e), e && (this.Nfy(); this.ssc(); this.Odc())
    }
}
class TowerDefenseRankOnlineItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.B9e = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText]]
    }
    P5e()
    {
        var e = this.GetText(1);
        t = this.B9e.PlayerName;
        StringUtils_1.StringUtils.IsBlank(t) ? LguiUtil_1.LguiUtil.SetLocalTextNew(e, "OnlineGymnasium_AnonymityName") : e.SetText(t)
    }
    osc()
    {
        var e = this.GetTexture(0);
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(posTextures[this.GridIndex] ?? posTextures[2]);
        this.SetTextureByPath(t, e)
    }
    Refresh(e, t, i)
    {
        this.B9e = e;
        this.P5e();
        this.osc()
    }
}
class TowerDefenseRankItemV2 extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.hsc = void 0;
        this.Bsp = void 0;
        this.RankItemData = void 0;
        this.csc = () => new TowerDefenseRankOnlineItem;
        this.Vfy = () => new TowerDefenseRankFormationItemV2;
        this.s8y = () =>
        {
            var i = [];
            s = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
            r = this.RankItemData.ServerData.fnc;
            for (let e = 0; t = r.length; e < t; e++)
            {
                var n = r[e];
                a = n.W5n;
                o = a === s;
                for (const _ of n.Y7n)
                {
                    var h = [];
                    for (const f of _.cnc) h.push(
                    {
                        Title: f.s5n,
                        Count: f.SMs
                    });
                    var l = {
                        Rank: 0,
                        PlayerId: a,
                        IsAddButtonAvailable: !o && !ModelManager_1.ModelManager.FriendModel.IsMyFriend(a),
                        IsSelf: o,
                        BgPath: SolarSpeedDefine_1.rankBgPathMap[0],
                        MedalColorHex: SolarSpeedDefine_1.medalColorHex[0],
                        FxColorHex: SolarSpeedDefine_1.fxColorHex[0],
                        PlayerIndexIconPath: (o ? SolarSpeedDefine_1.playerIndexSelfIconMap : SolarSpeedDefine_1.playerIndexIconMap)[e],
                        NameText: n.H8n,
                        IconData:
                        {
                            IconPath: ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(n.dSs, !1).GetRoleHeadIconCircle()
                        },
                        BestTitle: _.tbs,
                        DescDataList: h
                    };
                    i.push(l)
                }
            }
            var e = {
                TitleId: "TowerDefenceSettlement01",
                RoleDataList: i,
                PanelType: TowerDefenseRolePanel_1.TowerDefenseRolePanel,
                ConfirmClick: () =>
                {
                    UiManager_1.UiManager.CloseView("SolarSpeedResultView")
                }
            };
            UiManager_1.UiManager.OpenView("SolarSpeedResultView", e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIVerticalLayout], [6, UE.UIItem], [7, UE.UIText], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIButtonComponent]];
        this.BtnBindInfo = [[11;
this.s8y]]
    }
    OnStart()
    {
        this.hsc = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(5); this.csc; this.GetItem(6).GetOwner());
        this.Bsp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8); this.Vfy; this.GetItem(9).GetOwner())
    }
    Oxt()
    {
        this.GetText(1).SetUIActive(!1);
        this.GetText(2).SetUIActive(!1);
        this.GetItem(3).SetUIActive(!0);
        this.hsc.GetRootUiItem()?.SetUIActive(!1);
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetAccountName() ?? "";
        t = this.GetText(4);
        t.SetText(e);
        t.SetUIActive(!0);
        this.GetText(7).SetUIActive(!1);
        this.Bsp.GetRootUiItem()?.SetUIActive(!1);
        this.GetText(10)?.SetUIActive(!0);
        this.GetButton(11)?.RootUIComp?.SetUIActive(!1);
        this.RefreshRankBg()
    }
    RefreshRankBg()
    {
        var e;
        t = this.GetTexture(0);
        this.RankItemData.IsTopThree ? (t.SetUIActive(!0); e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.RankItemData.RankBg); this.SetTextureByPath(e, t)) : t.SetUIActive(!1)
    }
    gsc()
    {
        var e = this.RankItemData.IsTopThree;
        t = this.GetText(1);
        i = this.GetText(2);
        t.SetUIActive(e);
        i.SetUIActive(!e && this.RankItemData.IsInRank);
        this.GetItem(3).SetUIActive(!this.RankItemData.IsInRank), e ? (t.SetText(this.RankItemData.Rank.toString()); t.outlineColor = UE.Color.FromHex(this.RankItemData.TopThreeNumColor)) : this.RankItemData.IsInRank && i.SetText(this.RankItemData.Rank.toString())
    }
    async RefreshPlayerName()
    {
        var e = this.RankItemData.IsOnline;
        t = this.GetText(4);
        t.SetUIActive(!e);
        this.hsc.GetRootUiItem()?.SetUIActive(e), e ? await this.hsc.RefreshByDataAsync(this.RankItemData.GetPlayerNameList()) : (e = this.RankItemData.GetPlayerNameList()[0].PlayerName, StringUtils_1.StringUtils.IsBlank(e) ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, "OnlineGymnasium_AnonymityName") : t.SetText(e))
    }
    Csc()
    {
        var e = this.GetText(7);
        t = (e.SetUIActive(!0), TimeUtil_1.TimeUtil.GetTimeDataFormat(this.RankItemData.PassTime));
        e.SetText(t)
    }
    async Jb1()
    {
        this.GetText(10)?.SetUIActive(!1);
        this.Bsp.GetRootUiItem()?.SetUIActive(!0), await this.Bsp.RefreshByDataAsync(this.RankItemData.RoleDataList)
    }
    Refresh(e, t, i)
    {
        (this.RankItemData = e).IsEmpty ? this.Oxt() : (this.RefreshRankBg(); this.gsc(); this.RefreshPlayerName(); this.Csc(); this.Jb1(); this.RefreshReviewButton())
    }
    RefreshReviewButton()
    {
        this.GetButton(11)?.RootUIComp?.SetUIActive(this.RankItemData.IsOnline)
    }
    IsSelfItem()
    {
        return this.RankItemData.IsSelfInData
    }
}
class TowerDefenseRankOwnerItemV2 extends TowerDefenseRankItemV2
{
    RefreshRankBg()
    {
        var e = this.GetTexture(0);
        t = (e.SetUIActive(!0); this.RankItemData.IsTopThree ? this.RankItemData.RankBg : OWNER_NORMAL_RANKBG);
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.SetTextureByPath(t, e)
    }
}
//# sourceMappingURL=TowerDefenseRankViewV2.js.map
