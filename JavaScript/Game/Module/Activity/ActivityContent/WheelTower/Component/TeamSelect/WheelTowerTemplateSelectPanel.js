"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTemplateSelectPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance"),
    RoleDefine_1 = require("../../../../../RoleUi/RoleDefine"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    WheelTowerRoleGridItem_1 = require("./WheelTowerRoleGridItem");
class WheelTowerTemplateSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnTemplateSelect = void 0, this.xqe = void 0, this.adi = void 0, this.Syf = 0,
            this.xrf = () => {
                var e = new WheelTowerRoleGridItem_1.WheelTowerRoleGridItem;
                return e.SetToggleClickCallback(this.N8e), e
            }, this.N8e = e => {
                this.OnTemplateSelect?.(e), this.OnlyRefreshScroll()
            }, this.Hlo = (e, r) => {
                var t = new Array,
                    i = ModelManager_1.ModelManager.WheelTowerModel.TmpSelectedRoleMap;
                for (let e = 0; e < ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); e++) {
                    var l = i.get(e);
                    l && t.push(l)
                }
                var o = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo,
                    a = [];
                for (const h of e) {
                    var n, s = ModelManager_1.ModelManager.WheelTowerModel.GetTemplateRoleId(h.GetRoleId());
                    0 === s || t.includes(s) || (n = o.GetRoleEnergy(h.GetRoleId())) < 0 || (0 === n ? a : t)
                        .push(s)
                }
                t.push(...a);
                var e = 0 < t.length;
                this.xqe?.ContentItem?.SetUIActive(e), e && (e = t.map(e => new RoleDefine_1.RoleDataWithBranch(
                    e, ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(
                        e))), this.Syf = e[0].RoleId, this.xqe.RefreshByData(e))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this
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
    OnlyRefreshScroll() {
        this.xqe.GetGenericLayout()
            ?.RefreshWithoutDataSync()
    }
    RefreshRoleSkillBranch(r) {
        var e, t, i;
        r <= 0 || !(t = this.xqe?.GetGenericLayout()
            ?.GetDatas()) || (e = t.findIndex(e => e.RoleId === r)) < 0 || (t = t[e], i = ModelManager_1
            .ModelManager.RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(r), t.SkillBranchId = i, t
            .SkillBranchIndex = 0 < t.RoleId && 0 < i ? ModelManager_1.ModelManager.RoleModel
            .GetRoleBranchIndexById(r, i) : -1, this.xqe?.GetScrollItemByIndex(e)
            ?.Refresh(t, !1, e))
    }
}
exports.WheelTowerTemplateSelectPanel = WheelTowerTemplateSelectPanel;
//# sourceMappingURL=WheelTowerTemplateSelectPanel.js.map
