"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerRoleSelectPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    FilterSortEntrance_1 = require("../../../../Common/FilterSort/FilterSortEntrance"),
    MediumItemGrid_1 = require("../../../../Common/MediumItemGrid/MediumItemGrid"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    SyncGridProxyAbstract_1 = require("../../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../../../Util/ScrollView/MultiTemplateScrollView"),
    MAX_SELECT_ROLE_COUNT = 3;
class RoleListItemData {
    constructor() {
        this.RoleData = void 0, this.OwnerPanel = void 0
    }
}
class BabelTowerRoleSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnRoleSelect = void 0, this.OnMaxSelectReached = void 0, this.Ytv = void 0,
            this.adi = void 0, this.Vlo = [], this.Gua = (e, t, i) => {
                t && (this.Vlo = e, this.kDt())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIMultiTemplateScrollViewComponent],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.Ytv = new MultiTemplateScrollView_1.MultiTemplateScrollView(this
            .GetMultiTemplateScrollViewComponent(0));
        var e = this.GetItem(1);
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(e, this.Gua)
    }
    OnBeforeDestroy() {
        this.adi?.Destroy(), this.adi = void 0
    }
    Refresh(e) {
        this.Vlo = e, this.adi?.UpdateData(38, this.Vlo), this.kDt()
    }
    RefreshWithSelectedState(e) {
        this.Vlo = e, this.adi?.UpdateData(38, this.Vlo), this.kDt()
    }
    kDt() {
        var e = this.Jtv(),
            e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(e);
        e.ScrollToGridIndex = 0, this.Ytv?.RefreshByData(e)
    }
    OnlyRefreshScroll() {
        this.Ytv?.RefreshByData(new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Jtv()))
    }
    GetTrialRoleList() {
        return this.Vlo.filter(e => e.IsTrialRole())
    }
    Jtv() {
        var e = [],
            t = this.Vlo.filter(e => e.IsTrialRole()),
            i = this.Vlo.filter(e => !e.IsTrialRole());
        if (0 < t.length) {
            var r = new RoleGroupTitleData;
            r.Data = {
                TitleTextId: "Morale_32_Role_TempRole_Title",
                TitleParam: t.length.toString(),
                IsEmpty: !1
            }, e.push(r);
            for (const o of t) {
                var l = new RoleListData;
                l.Data = {
                    RoleData: o,
                    OwnerPanel: this
                }, e.push(l)
            }
        }
        if (0 < i.length) {
            r = new RoleGroupTitleData;
            r.Data = {
                TitleTextId: "Morale_32_Role_MyRole_Title",
                TitleParam: i.length.toString(),
                IsEmpty: !1
            }, e.push(r);
            for (const a of i) {
                var s = new RoleListData;
                s.Data = {
                    RoleData: a,
                    OwnerPanel: this
                }, e.push(s)
            }
        }
        return e
    }
    RefreshRole(t) {
        this.Vlo.findIndex(e => e.GetDataId() === t) < 0 || this.OnlyRefreshScroll()
    }
}
exports.BabelTowerRoleSelectPanel = BabelTowerRoleSelectPanel;
class RoleGroupTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [3, UE.UIItem]
        ]
    }
    Refresh(e) {
        e.IsEmpty ? (this.GetText(0)
            ?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!0)) : (this.GetText(0)
            ?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.TitleTextId, e
                .TitleParam), this.GetItem(3)
            ?.SetUIActive(!1))
    }
}
class RoleGroupTitleData {
    constructor() {
        this.Data = void 0
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        return new RoleGroupTitleItem
    }
}
class RoleListItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.pAd = new MediumItemGrid_1.MediumItemGrid, this.Ztv =
        e => {
            var t = this.Data.OwnerPanel;
            if (t) {
                var i, e = 1 === e.State;
                const r = this.Data.RoleData.GetDataId(),
                    l = this.Data.RoleData.GetRoleId(),
                    s = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
                e ? s.size >= MAX_SELECT_ROLE_COUNT && !s.has(r) ? (this.pAd.GetItemGridExtendToggle()
                    .SetToggleStateForce(0, !1), ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsById("EditBattleTeamRoleFull"), t.OnMaxSelectReached?.()) : (e =
                    ModelManager_1.ModelManager.RoleModel.GetRoleList(), i = t.GetTrialRoleList(), [...
                        e, ...i
                    ].filter(e => s.has(e.GetDataId()))
                    .some(e => e.GetRoleId() === l && e.GetDataId() !== r) ? (this.pAd
                        .GetItemGridExtendToggle()
                        .SetToggleStateForce(0, !1), ScrollingTipsController_1.ScrollingTipsController
                        .ShowTipsById("EditBattleTeamSameRole")) : s.has(r) || (s.add(r), t.OnRoleSelect
                        ?.(this.Data.RoleData, !0))) : s.has(r) && (s.delete(r), t.OnRoleSelect?.(this
                    .Data.RoleData, !1))
            }
        }
    }
    OnStart() {
        this.pAd.Initialize(this.RootActor), this.pAd.SetToggleInteractive(!0), this.pAd
            .BindOnExtendToggleStateChanged(this.Ztv)
    }
    Refresh(e) {
        var e = (this.Data = e)
            .RoleData,
            t = e.GetDataId(),
            i = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(t),
            r = e.GetLevelData(),
            l = e.GetRoleId(),
            l = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(l),
            t = {
                Type: 2,
                ItemConfigId: t,
                SkinId: e.GetRoleSkinId(),
                IsTrialRoleVisible: e.IsTrialRole(),
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [r.GetLevel()],
                ElementId: e.GetRoleConfig()
                    .ElementId,
                Data: e,
                SkillBranchIndex: -1 < l ? l : void 0
            };
        this.pAd.Apply(t), this.pAd.GetItemGridExtendToggle()
            .SetToggleStateForce(i ? 1 : 0, !1)
    }
}
class RoleListData {
    constructor() {
        this.Data = void 0
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        return new RoleListItem
    }
}
//# sourceMappingURL=BabelTowerRoleSelectPanel.js.map
