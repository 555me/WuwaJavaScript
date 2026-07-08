"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerRankItem = void 0;
const UE = require("ue");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../Ui/UiManager");
PlayerTitleItem_1 = require("../../../../Common/PlayerTitleItem");
SmallItemGrid_1 = require("../../../../Common/SmallItemGrid/SmallItemGrid");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
BabelTowerDefine_1 = require("../BabelTowerDefine");
MAX_ROLE_COUNT = 3;
class RoleGridProxy extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.pAd = void 0
    }
    OnStart()
    {
        var e = this.GetRootActor();
        e && (this.pAd = new SmallItemGrid_1.SmallItemGrid; this.pAd.CreateThenShowByActor(e))
    }
    Refresh(e, i, t)
    {
        var r;
        this.pAd && (0 < e.RoleId ? (r = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(e.RoleId); r = {
            Data: void 0,
            Type: 2,
            ItemConfigId: e.RoleId,
            SkinId: 0,
            ElementId: r?.ElementId ?? 0,
            BottomTextId: "Text_LevelShow_Text",
            BottomTextParameter: [e.RoleLevel]
        }; this.pAd.ApplyCharacterSmallItemGrid(r); this.pAd.GetItemGridExtendToggle()?.SetActive(!1)) : this.pAd.ApplyEmptyWithoutAddSmallItemGrid(
        {
            Type: 1
        }); this.pAd.SetExtendToggleEnable(!1))
    }
    GetKey(e, i)
    {
        return i
    }
}
class BabelTowerRankItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.tFe = void 0;
        this.gLt = void 0;
        this.$8i = void 0;
        this.cIv = () =>
        {
            var e;
            !this.$8i?.ShowName || this.$8i.PlayerId <= 0 || (e = ModelManager_1.ModelManager.FriendModel).IsMyFriend(this.$8i.PlayerId) && (e.SelectedPlayerId = this.$8i.PlayerId; e.ShowingView = "FriendView"; e.FilterState = 1, UiManager_1.UiManager.OpenView("FriendProcessView"))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UITexture], [4, UE.UIText], [5, UE.UITexture], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIText], [12, UE.UIButtonComponent]];
        this.BtnBindInfo = [[12;
this.cIv]]
    }
    OnStart()
    {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8), () => new RoleGridProxy; this.GetItem(9)?.GetOwner());
        this.gLt = new PlayerTitleItem_1.PlayerTitleItem;
        this.gLt.CreateThenShowByActor(this.GetItem(7).GetOwner())
    }
    Refresh(e, i, t)
    {
        (this.$8i = e).HasData ? (this.ksp(t + 1); this.qsp(e); this.HLu(e); t = !e.IsMyRank && e.ShowName; this.GetButton(12)?.SetSelfInteractive(t)) : this.ShowLockState()
    }
    ShowLockState()
    {
        this.GetItem(0)?.SetUIActive(!1);
        this.GetItem(1)?.SetUIActive(!0)
    }
    ksp(e)
    {
        var i = this.GetTexture(2);
        t = this.GetTexture(3);
        r = this.GetText(4);
        e <= MAX_ROLE_COUNT ? (i?.SetUIActive(!0), t?.SetUIActive(!1), r?.SetUIActive(!0), r?.SetText(e.toString()); this.Dav(r, e); this.GetItem(0)?.SetUIActive(!0); this.GetItem(1)?.SetUIActive(!1); this.xav(e, i)) : (i?.SetUIActive(!1), t?.SetUIActive(!1), r?.SetUIActive(!0), r?.SetText(e.toString()); this.GetItem(0)?.SetUIActive(!0); this.GetItem(1)?.SetUIActive(!1); this.Dav(r, e))
    }
    Dav(e, i)
    {
        e && (i = "Rank" + i; i = BabelTowerDefine_1.babelTowerRankOutlineColors[i] ?? BabelTowerDefine_1.babelTowerRankOutlineColors.RankDefault; e.SetFontOutlineColor(UE.Color.FromHex(i)))
    }
    xav(e, i)
    {
        if (i)
        {
            e = BabelTowerDefine_1.babelTowerRankDecoPath[e];
            if (e)
            {
                e = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e);
                if (e) return void this.SetTextureByPath(e, i)
            }
            i.SetUIActive(!1)
        }
    }
    qsp(e)
    {
        var i;
        e.HasData && ((i = this.GetText(6))?.SetUIActive(!0); e.ShowName ? i?.SetText(e.Name) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, "BabelRanking_Anonymous"); this._Ht(e.HeadId; e.ShowName); this.mGe(e); this.GetText(10)?.SetText(e.PassStar.toString()); i = TimeUtil_1.TimeUtil.GetTimeDataFormatWithHour(e.PassTime); this.GetText(11)?.SetText(i))
    }
    mGe(e)
    {
        var i;
        this.gLt && (e.ShowName && 0 < e.TitleId ? (i = ModelManager_1.ModelManager.PersonalModel?.GetSex(); this.gLt.Refresh(e.TitleId, e.TitleStarLevel, i)) : this.gLt.SetUiActive(!1))
    }
    _Ht(e; i = !0)
    {
        const t = this.GetTexture(5);
        t && (i ? 0 < e ? (i = ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(e, !1)) && (t.SetUIActive(!1); this.SetTextureByPath(i.GetRoleHeadIconCircle(), t, void 0, () =>
        {
            t.SetUIActive(!0)
        })) : t.SetUIActive(!1) : (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_IconRoleHeadCircle256_2031_UI"); this.SetTextureShowUntilLoaded(e, t, void 0)))
    }
    HLu(e)
    {
        if (e.ShowRoleList)
        {
            this.tFe?.SetActive(!0);
            var i = e.RoleIdList ?? [];
            t = e.RoleLevelList ?? [];
            r = [];
            for (let e = 0; e < MAX_ROLE_COUNT; e++) e < i.length ? r.push(
            {
                RoleId: i[e],
                RoleLevel: t[e] ?? 0
            }) : r.push(
            {
                RoleId: 0,
                RoleLevel: 0
            });
            this.tFe && this.tFe.RefreshByData(r)
        }
        else this.tFe?.SetActive(!1)
    }
}
exports.BabelTowerRankItem = BabelTowerRankItem;
//# sourceMappingURL=BabelTowerRankItem.js.map
