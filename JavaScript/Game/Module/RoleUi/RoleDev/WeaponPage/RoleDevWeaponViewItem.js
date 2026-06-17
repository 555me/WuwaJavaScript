"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevWeaponViewItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    RoleDevWeaponDevItem_1 = require("./RoleDevWeaponDevItem"),
    RoleDevWeaponRecommendItem_1 = require("./RoleDevWeaponRecommendItem");
class RoleDevWeaponViewItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.UiViewSequence = void 0, this.gSd = void 0, this.CSd = void 0, this.Pe =
            void 0, this.SetType = e => {
                2 === (this.Pe.TabType = e) && ControllerHolder_1.ControllerHolder.RoleDevController
                    .LogRoleDevSubPageClick(this.Pe.RoleId, 2, 10), this.Refresh()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.gSd = new RoleDevWeaponDevItem_1.RoleDevWeaponDevItem, this.CSd = new RoleDevWeaponRecommendItem_1
            .RoleDevWeaponRecommendItem, await Promise.all([this.gSd.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.CSd.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())]), this.gSd.OnClickBtnSwitch = () => {
                this.SetType(2)
            }, this.CSd.OnClickBtnSwitch = () => {
                this.SetType(1)
            }
    }
    OnBeforeCreateImplement() {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiViewSequence)
    }
    RefreshByData(e) {
        this.Pe = e, this.Refresh()
    }
    Refresh() {
        var e = this.Pe.TabType;
        1 === e && (this.gSd.Refresh(this.Pe.DevItemData), this.GetItem(0)
            .SetUIActive(!0), this.GetItem(1)
            .SetUIActive(!1)), 2 === e && (this.CSd.Refresh(this.Pe.RecommendItemData), this.GetItem(0)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!0))
    }
}
exports.RoleDevWeaponViewItem = RoleDevWeaponViewItem;
//# sourceMappingURL=RoleDevWeaponViewItem.js.map
