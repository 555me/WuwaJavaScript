"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRoleSelectPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    WheelTowerRoleGridItem_1 = require("./WheelTowerRoleGridItem");
class WheelTowerRoleSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnRoleSelect = void 0, this.Urf = void 0, this.adi = void 0, this.syf = 0, this.xrf = () => {
            var e = new WheelTowerRoleGridItem_1.WheelTowerRoleGridItem;
            return e.SetToggleClickCallback(this.N8e), e
        }, this.N8e = e => {
            this.OnRoleSelect?.(e), this.OnlyRefreshScroll()
        }, this.Hlo = (e, r) => {
            var t = new Array,
                i = ModelManager_1.ModelManager.WheelTowerModel.TmpSelectedRoleMap;
            for (let e = 0; e < ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); e++) {
                var o = i.get(e);
                o && t.push(o)
            }
            var s, l = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo,
                n = [];
            for (const a of e) t.includes(a.GetRoleId()) || (s = l.GetRoleEnergy(a.GetRoleId())) < 0 || (0 === s ? n : t).push(a.GetRoleId());
            t.push(...n);
            e = 0 < t.length;
            this.Urf?.ContentItem?.SetUIActive(e), e && (this.syf = t[0], this.Urf.RefreshByData(t))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.Urf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this.xrf);
        var e = this.GetItem(1);
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(e, this.Hlo)
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleIdList().map(e => ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e));
        this.adi?.UpdateData(5, e)
    }
    GetFirstRoleId() {
        return this.syf
    }
    OnBeforeDestroy() {
        this.adi?.Destroy(), this.adi = void 0
    }
    OnlyRefreshScroll() {
        this.Urf.GetGenericLayout()?.RefreshWithoutDataSync()
    }
}
exports.WheelTowerRoleSelectPanel = WheelTowerRoleSelectPanel;
//# sourceMappingURL=WheelTowerRoleSelectPanel.js.map