"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRoleSelectPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance"),
    RoleDefine_1 = require("../../../../../RoleUi/RoleDefine"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    WheelTowerRoleGridItem_1 = require("./WheelTowerRoleGridItem");
class WheelTowerRoleSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnRoleSelect = void 0, this.Urf = void 0, this.adi = void 0, this.Syf = 0,
            this.xrf = () => {
                var e = new WheelTowerRoleGridItem_1.WheelTowerRoleGridItem;
                return e.SetToggleClickCallback(this.N8e), e
            }, this.N8e = e => {
                this.OnRoleSelect?.(e), this.OnlyRefreshScroll()
            }, this.Hlo = (e, r) => {
                var i = new Array,
                    t = ModelManager_1.ModelManager.WheelTowerModel.TmpSelectedRoleMap;
                for (let e = 0; e < ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); e++) {
                    var o = t.get(e);
                    o && i.push(o)
                }
                var l, s = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo,
                    a = [];
                for (const n of e) i.includes(n.GetRoleId()) || (l = s.GetRoleEnergy(n.GetRoleId())) < 0 || (
                        0 === l ? a : i)
                    .push(n.GetRoleId());
                i.push(...a);
                var e = 0 < i.length;
                this.Urf?.ContentItem?.SetUIActive(e), e && (e = i.map(e => new RoleDefine_1.RoleDataWithBranch(
                    e, ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(
                        e))), this.Syf = e[0].RoleId, this.Urf.RefreshByData(e))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.Urf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this
        .xrf);
        var e = this.GetItem(1);
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(e, this.Hlo)
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleIdList()
            .map(e => ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e));
        this.adi?.UpdateData(5, e)
    }
    GetFirstRoleId() {
        return this.Syf
    }
    OnBeforeDestroy() {
        this.adi?.Destroy(), this.adi = void 0
    }
    OnlyRefreshScroll() {
        this.Urf.GetGenericLayout()
            ?.RefreshWithoutDataSync()
    }
    RefreshRoleSkillBranch(r) {
        var e, i, t = this.Urf?.GetGenericLayout()
            ?.GetDatas();
        !t || (e = t.findIndex(e => e.RoleId === r)) < 0 || (t = t[e], i = ModelManager_1.ModelManager.RoleModel
            .GetRoleSkillBranchIdInCurrentGamePlay(t.RoleId), t.SkillBranchId = i, t.SkillBranchIndex = 0 <
            t.RoleId && 0 < i ? ModelManager_1.ModelManager.RoleModel.GetRoleBranchIndexById(t.RoleId, i) :
            -1, this.Urf?.GetScrollItemByIndex(e)
            ?.Refresh(t, !1, e))
    }
}
exports.WheelTowerRoleSelectPanel = WheelTowerRoleSelectPanel;
//# sourceMappingURL=WheelTowerRoleSelectPanel.js.map
