"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTemplateSelectPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    WheelTowerRoleGridItem_1 = require("./WheelTowerRoleGridItem");
class WheelTowerTemplateSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnTemplateSelect = void 0, this.xqe = void 0, this.adi = void 0, this.ECf = 0, this.Rtf = () => {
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
                s = [];
            for (const h of e) {
                var a, n = ModelManager_1.ModelManager.WheelTowerModel.GetTemplateRoleId(h.GetRoleId());
                0 === n || t.includes(n) || (a = o.GetRoleEnergy(h.GetRoleId())) < 0 || (0 === a ? s : t).push(n)
            }
            t.push(...s);
            e = 0 < t.length;
            this.xqe?.ContentItem?.SetUIActive(e), e && (this.ECf = t[0], this.xqe.RefreshByData(t))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this.Rtf);
        var e = this.GetItem(1);
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(e, this.Hlo)
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleIdList().map(e => ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e));
        this.adi?.UpdateData(5, e)
    }
    GetFirstRoleId() {
        return this.ECf
    }
    OnlyRefreshScroll() {
        this.xqe.GetGenericLayout()?.RefreshWithoutDataSync()
    }
}
exports.WheelTowerTemplateSelectPanel = WheelTowerTemplateSelectPanel;
//# sourceMappingURL=WheelTowerTemplateSelectPanel.js.map