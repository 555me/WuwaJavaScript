"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteAssemblyTabItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class RouletteAssemblyTabItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SelectedTypeId = -1, this.ToggleCallBack = void 0, this.eGe = void 0, this
            .Hwn = () => {
                var t = new RouletteAssemblyTab;
                return t.ToggleCallBack = this.kqe, t
            }, this.kqe = (t, e) => {
                e && this.SelectedTypeId !== t && (-1 !== this.SelectedTypeId && this.eGe.GetLayoutItemByKey(
                        this.SelectedTypeId)
                    .SetToggleState(!1, !1), this.SelectedTypeId = t, this.ToggleCallBack?.(t))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.Hwn)
    }
    async Refresh(t) {
        await this.eGe.RefreshByDataAsync(t)
    }
    SelectTab(t) {
        this.eGe.GetLayoutItemByKey(t)
            .SetToggleState(!0, !0)
    }
}
exports.RouletteAssemblyTabItem = RouletteAssemblyTabItem;
class RouletteAssemblyTab extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.q8e = 0, this.ToggleCallBack = void 0, this.kqe = t => {
            this.ToggleCallBack?.(this.q8e, t)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t, e, i) {
        this.q8e = t;
        t = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreRouletteTypeById(t);
        this.SetTextureShowUntilLoaded(t.TabIcon, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(2), t.TabName), this.SetToggleState(e, !1)
    }
    SetToggleState(t, e) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(t, e)
    }
    GetKey(t, e) {
        return t
    }
}
//# sourceMappingURL=RouletteAssemblyTabItem.js.map
