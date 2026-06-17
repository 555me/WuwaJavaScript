"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SettingGridBig = exports.SettingGridSmall = exports.SettingGridLayout = exports.SettingGridBase = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    InventoryDefine_1 = require("../InventoryDefine");
class SettingGridBase extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CallbackOnClicked = void 0
    }
    Refresh(t, i, e) {}
    GetKey(t, i) {
        return this.GridIndex
    }
}
exports.SettingGridBase = SettingGridBase;
class SettingGridLayout extends UiPanelBase_1.UiPanelBase {
    constructor(t, i) {
        super(), this.pDt = 0, this.Gqu = void 0, this.Tei = void 0, this.CallbackOnClicked = void 0, this.Oho =
            () => {
                let t = new SettingGridSmall;
                return (t = 1 !== this.Gqu ? new SettingGridBig : t)
                    .CallbackOnClicked = this.CallbackOnClicked, t
            }, this.pDt = t, this.Gqu = i
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIGridLayout],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        return this.Tei = new GenericLayout_1.GenericLayout(this.GetGridLayout(0), this.Oho), Promise.resolve()
    }
    async RefreshAsync(t) {
        await this.Tei.RefreshByDataAsync(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 75, "" +
            this.pDt)
    }
}
exports.SettingGridLayout = SettingGridLayout;
class SettingGridSmall extends SettingGridBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.Ewu = () => void 0 !== this.Pe && this.Pe.IsEditing, this.Fqu =
            t => {
                this.CallbackOnClicked && this.CallbackOnClicked(this.Pe, 1 === t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [1, this.Fqu]
        ]
    }
    OnStart() {
        this.GetExtendToggle(1)
            .CanExecuteChange.Bind(this.Ewu)
    }
    Refresh(t, i, e) {
        this.Pe = t, this.Nqu() ? (this.SetUiActive(!0), this.GetExtendToggle(1)
            .SetSelfInteractive(t.IsEditing), t.IsEmpty ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0),
                    InventoryDefine_1.EMPTY_RULE_TEXT_ID), this.GetExtendToggle(1)
                .SetToggleStateForce(2)) : this.Vqu()) : this.SetUiActive(!1)
    }
    Nqu() {
        var t = this.Pe;
        return t.IsFirst ? t.IsEmpty && !t.IsEditing : !(!t.IsEditing && !t.IsSelect)
    }
    Vqu() {
        var t = this.Pe,
            i = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t.RuleId)
            .FilterType,
            i = ModelManager_1.ModelManager.FilterModel.GetFilterDataFuncByFilterType(i)([t.Value])[0],
            e = t.IsSelect ? 1 : 0;
        this.GetExtendToggle(1)
            .SetToggleStateForce(t.IsEditing ? e : 2), this.GetText(0)
            .SetText(i.Content ?? "")
    }
}
exports.SettingGridSmall = SettingGridSmall;
class SettingGridBig extends SettingGridBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.Fqu = t => {
            this.CallbackOnClicked && this.Pe && this.CallbackOnClicked(this.Pe, this.Pe.IsAdd)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [4, this.Fqu]
        ]
    }
    Refresh(t, i, e) {
        this.Pe = t, this.Nqu() ? (this.SetUiActive(!0), t.IsEmpty ? this.U$l() : (this.GetButton(4)
            .SetSelfInteractive(t.IsEditing), t.IsAdd ? this.jqu() : this.Vqu())) : this.SetUiActive(!1)
    }
    Nqu() {
        var t = this.Pe;
        return t.IsFirst ? t.IsEditing || t.IsEmpty && !t.IsEditing : !!t.IsSelect
    }
    U$l() {
        this.GetTexture(2)
            .SetUIActive(!1), this.GetTexture(3)
            .SetUIActive(!1), this.GetTexture(0)
            .SetUIActive(!1), this.GetButton(4)
            .SetSelfInteractive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), InventoryDefine_1
                .EMPTY_RULE_TEXT_ID)
    }
    jqu() {
        this.GetTexture(2)
            .SetUIActive(!0), this.GetTexture(3)
            .SetUIActive(!1), this.GetTexture(0)
            .SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "PhantomProject_AddChose")
    }
    Vqu() {
        var t = this.Pe,
            i = (this.GetTexture(2)
                .SetUIActive(!1), this.GetTexture(3)
                .SetUIActive(t.IsEditing), ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t.RuleId)
                .FilterType),
            i = ModelManager_1.ModelManager.FilterModel.GetFilterDataFuncByFilterType(i)([t.Value])[0];
        this.GetText(1)
            .SetText(i.Content ?? ""), this.Ost(i)
    }
    Ost(t) {
        var i = t.GetIconPath(),
            e = this.GetTexture(0);
        StringUtils_1.StringUtils.IsBlank(i) ? e.SetUIActive(!1) : (e.SetUIActive(!0), this.SetTextureByPath(i, e),
            e.SetChangeColor(t.NeedChangeColor, e.changeColor))
    }
}
exports.SettingGridBig = SettingGridBig;
//# sourceMappingURL=PhantomManageSettingGrid.js.map
