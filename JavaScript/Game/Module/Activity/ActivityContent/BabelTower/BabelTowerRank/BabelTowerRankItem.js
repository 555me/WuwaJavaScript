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
BabelTowerController_1 = require("../BabelTowerController");
BabelTowerDefine_1 = require("../BabelTowerDefine");
MAX_ROLE_COUNT = 3;
class RoleGridProxy extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.pAd = void 0
    }
    async OnBeforeStartAsync()
    {
        var e = this.GetRootActor();
        e && (this.pAd = new SmallItemGrid_1.SmallItemGrid, await this.pAd.CreateThenShowByActorAsync(e))
    }
    Refresh(e, i, t)
    {
        var r, s;
        this.pAd && (0 < e.RoleId ? (r = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(e.RoleId); s = (ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e.RoleId))?.GetRoleSkinId() ?? r?.SkinId ?? 0; s = {
            Data: void 0,
            Type: 2,
            ItemConfigId: e.RoleId,
            SkinId: s,
            ElementId: r?.ElementId ?? 0,
            BottomTextId: "Text_LevelShow_Text",
            BottomTextParameter: [e.RoleLevel]
        }; this.pAd.ApplyCharacterSmallItemGrid(s); this.pAd.GetItemGridExtendToggle()?.SetActive(!1)) : this.pAd.ApplyEmptyWithoutAddSmallItemGrid(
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
        this.ShowAnonymous = !1;
        this.ShowRoleList = !0;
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
    async OnBeforeStartAsync()
    {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8), () => new RoleGridProxy; this.GetItem(9)?.GetOwner());
        var i = [];
        for (let e = 0; e < MAX_ROLE_COUNT; e++) i.push(
        {
            RoleId: 0,
            RoleLevel: 0
        });
        await this.tFe.RefreshByDataAsync(i);
        this.gLt = new PlayerTitleItem_1.PlayerTitleItem, await this.gLt.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())
    }
    Refresh(e, i, t)
    {
        (this.$8i = e).HasData ? (this.ksp(t + 1); this.qsp(e); this.HLu(e), e.IsMyRank ? this.GetButton(12)?.SetSelfInteractive(!1) : this.GetButton(12)?.SetSelfInteractive(!0)) : this.ShowLockState()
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
        e.HasData && ((i = this.GetText(6))?.SetUIActive(!0); e.ShowName || e.IsMyRank ? i?.SetText(e.Name) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, "BabelRanking_Anonymous"), e.IsMyRank ? (i = BabelTowerController_1.BabelTowerController.GetBabelTowerData(); this._Ht(i.GetSelfHeadId()); i = i.GetSelfTitleInfo(); this.bAv(i.TitleId, i.TitleStarLevel)) : (this._Ht(e.HeadId); this.mGe(e)); this.GetText(10)?.SetText(e.PassStar.toString()); i = TimeUtil_1.TimeUtil.GetTimeDataFormatWithHour(e.PassTime); this.GetText(11)?.SetText(i))
    }
    mGe(e)
    {
        var i;
        this.gLt && (0 < e.TitleId ? (i = ModelManager_1.ModelManager.PersonalModel?.GetSex(); this.gLt.Refresh(e.TitleId, e.TitleStarLevel, i)) : this.gLt.SetUiActive(!1))
    }
    bAv(e, i)
    {
        var t;
        this.gLt && (0 < e ? (t = ModelManager_1.ModelManager.PersonalModel?.GetSex(); this.gLt.Refresh(e, i, t)) : this.gLt.SetUiActive(!1))
    }
    _Ht(e)
    {
        const i = this.GetTexture(5);
        var t;
        i && (0 < e ? (t = ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(e, !1)) ? (i.SetUIActive(!1); this.SetTextureByPath(t.GetRoleHeadIconCircle(), i, void 0, () =>
        {
            i.SetUIActive(!0)
        })) : (t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleHeadIcon(e)) ? (i.SetUIActive(!1); this.SetTextureByPath(t, i, void 0, () =>
        {
            i.SetUIActive(!0)
        })) : i.SetUIActive(!1) : i.SetUIActive(!1))
    }
    HLu(e)
    {
        if (this.ShowRoleList)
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
            this.tFe && this.tFe.RefreshByDataDirectlySync(r)
        }
        else this.tFe?.SetActive(!1)
    }
}
exports.BabelTowerRankItem = BabelTowerRankItem;
//# sourceMappingURL=BabelTowerRankItem.js.map
