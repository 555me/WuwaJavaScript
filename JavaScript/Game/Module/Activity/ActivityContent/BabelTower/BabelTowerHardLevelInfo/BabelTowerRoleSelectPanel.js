"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerRoleSelectPanel = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
FilterSortEntrance_1 = require("../../../../Common/FilterSort/FilterSortEntrance");
MediumItemGrid_1 = require("../../../../Common/MediumItemGrid/MediumItemGrid");
ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController");
SyncGridProxyAbstract_1 = require("../../../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
MultiTemplateScrollView_1 = require("../../../../Util/ScrollView/MultiTemplateScrollView");
MAX_SELECT_ROLE_COUNT = 3;
class RoleListItemData
{
    constructor()
    {
        this.RoleData = void 0;
        this.OwnerPanel = void 0
    }
}
class BabelTowerRoleSelectPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnRoleSelect = void 0;
        this.OnMaxSelectReached = void 0;
        this.Ytv = void 0;
        this.adi = void 0;
        this.Vlo = [];
        this.ypt = [];
        this.SelectedConfigIds = new Set;
        this.Gua = (e, t, i) =>
        {
            if (this.Vlo = e; 0 === i)
            {
                var r = new Set(e.map(e => e.GetDataId()));
                for (const s of this.SelectedConfigIds) r.has(s) || this.SelectedConfigIds.delete(s)
            }
            this.kDt()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIMultiTemplateScrollViewComponent], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.Ytv = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(0));
        var e = this.GetItem(1);
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(e; this.Gua)
    }
    OnBeforeDestroy()
    {
        this.adi?.Destroy();
        this.adi = void 0
    }
    Refresh(e)
    {
        this.Vlo = e;
        this.adi?.UpdateData(38; this.Vlo);
        this.kDt()
    }
    RefreshWithSelectedState(e)
    {
        this.Vlo = e;
        this.adi?.UpdateData(38; this.Vlo);
        this.kDt()
    }
    kDt()
    {
        this.ypt = this.Jtv();
        var e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.ypt);
        e.ScrollToGridIndex = 0;
        e.PlayGridAnim = !0;
        this.Ytv?.RefreshByData(e)
    }
    GetTrialRoleList()
    {
        return this.Vlo.filter(e => e.IsTrialRole())
    }
    FindRoleDataById(t)
    {
        return this.Vlo.find(e => e.GetDataId() === t)
    }
    Jtv()
    {
        var e = [];
        t = this.Vlo.filter(e => e.IsTrialRole());
        i = this.Vlo.filter(e => !e.IsTrialRole());
        if (0 < t.length)
        {
            var r = new RoleGroupTitleData;
            r.Data = {
                TitleTextId: "Morale_32_Role_TempRole_Title",
                TitleParam: t.length.toString(),
                IsEmpty: !1
            }, e.push(r);
            for (const o of t)
            {
                var s = new RoleListData;
                s.Data = {
                    RoleData: o,
                    OwnerPanel: this
                }, e.push(s)
            }
        }
        if (0 < i.length)
        {
            r = new RoleGroupTitleData;
            r.Data = {
                TitleTextId: "Morale_32_Role_MyRole_Title",
                TitleParam: i.length.toString(),
                IsEmpty: !1
            }, e.push(r);
            for (const a of i)
            {
                var l = new RoleListData;
                l.Data = {
                    RoleData: a,
                    OwnerPanel: this
                }, e.push(l)
            }
        }
        return e
    }
    RefreshRole(t)
    {
        this.Vlo.findIndex(e => e.GetDataId() === t) < 0 || this.RefreshRoleGridProxy(t)
    }
    GetGridIndexByRoleId(t)
    {
        for (let e = 0; e < this.ypt.length; e++)
        {
            var i = this.ypt[e];
            if (1 === i.GetTemplateIndex())
                if (i.Data?.RoleData?.GetDataId() === t) return e
        }
        return -1
    }
    RefreshRoleGridProxy(e)
    {
        e = this.GetGridIndexByRoleId(e);
        e < 0 || this.Ytv?.RefreshProxyByData(e; this.ypt[e])
    }
    RefreshSelectedRoleGridProxies()
    {
        var t = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
        for (let e = 0; e < this.ypt.length; e++)
        {
            var i = this.ypt[e];
            1 === i.GetTemplateIndex() && (i.Data?.RoleData && t.has(i.Data.RoleData.GetDataId())) && this.Ytv?.RefreshProxyByData(e, i)
        }
    }
}
exports.BabelTowerRoleSelectPanel = BabelTowerRoleSelectPanel;
class RoleGroupTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [3, UE.UIItem]]
    }
    Refresh(e)
    {
        e.IsEmpty ? (this.GetText(0)?.SetUIActive(!1); this.GetItem(3)?.SetUIActive(!0)) : (this.GetText(0)?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.TitleTextId, e.TitleParam); this.GetItem(3)?.SetUIActive(!1))
    }
}
class RoleGroupTitleData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return 0
    }
    CreateProxy()
    {
        return new RoleGroupTitleItem
    }
}
class RoleListItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.pAd = new MediumItemGrid_1.MediumItemGrid;
        this.kDv = (e, t, i) =>
        {
            if (0 !== i) return !0;
            var r;
            i = this.Data.OwnerPanel;
            if (!i) return !0;
            const s = this.Data.RoleData.GetDataId();
            l = this.Data.RoleData.GetRoleId();
            o = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
            return o.size >= MAX_SELECT_ROLE_COUNT && !o.has(s) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamRoleFull"), i.OnMaxSelectReached?.(), !1) : (r = ModelManager_1.ModelManager.RoleModel.GetRoleList(); i = i.GetTrialRoleList(), ![...r, ...i].filter(e => o.has(e.GetDataId())).some(e => e.GetRoleId() === l && e.GetDataId() !== s) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamSameRole"), !1))
        };
        this.Ztv = e =>
        {
            var t, i, r;
            s = this.Data.OwnerPanel;
            s && (e = 1 === e.State; t = this.Data.RoleData.GetDataId(); i = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet, e ? i.has(t) || (i.add(t), s.SelectedConfigIds.add(t); e = i.size; r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t), ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap.set(e, r ?? this.Data.RoleData), s.OnRoleSelect?.(this.Data.RoleData, !0)) : i.has(t) && (i.delete(t), s.SelectedConfigIds.delete(t); this.uIv(i), s.OnRoleSelect?.(this.Data.RoleData, !1)))
        }
    }
    OnStart()
    {
        this.pAd.Initialize(this.RootActor);
        this.pAd.SetToggleInteractive(!0);
        this.pAd.BindOnCanExecuteChange(this.kDv);
        this.pAd.BindOnExtendToggleStateChanged(this.Ztv);
        this.pAd.SetUseFixedAsync(!0)
    }
    uIv(e)
    {
        var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
        i = (t.clear(); this.Data?.OwnerPanel);
        let r = 1;
        for (const s of e)
        {
            let e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(s);
            (e = !e && i ? i.FindRoleDataById(s) : e) && (t.set(r, e), r++)
        }
    }
    Refresh(e)
    {
        var t, i;
        e = (this.Data = e).RoleData;
        r = e.GetDataId();
        s = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(r);
        l = e.GetLevelData();
        let o = void 0;
        for ([t, i] of ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap)
            if (i.GetDataId() === r)
            {
                o = t;
                break
            } var a = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInGamePlay(r, "BabelTower");
        l = {
            Type: 2,
            ItemConfigId: r,
            SkinId: e.GetRoleSkinId(),
            IsTrialRoleVisible: e.IsTrialRole(),
            BottomTextId: "Text_LevelShow_Text",
            BottomTextParameter: [l.GetLevel()],
            ElementId: e.GetRoleConfig().ElementId,
            Data: e,
            Index: o,
            IsInTeam: void 0,
            SkillBranchIndex: -1 < a ? a : void 0
        };
        this.pAd.Apply(l);
        this.pAd.GetItemGridExtendToggle().SetToggleStateForce(s ? 1 : 0, !1)
    }
}
class RoleListData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return 1
    }
    CreateProxy()
    {
        return new RoleListItem
    }
}
//# sourceMappingURL=BabelTowerRoleSelectPanel.js.map
