"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchConfirmBoxContentPanel = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ItemDefines_1 = require("../../../Item/Data/ItemDefines"),
    PowerController_1 = require("../../../Power/PowerController"),
    PowerCurrencyItem_1 = require("../../../Power/SubViews/PowerCurrencyItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ConfirmBoxButton_1 = require("../ConfirmBoxButton");
class FloroRanchConfirmBoxContentPanel extends UiPanelBase_1.UiPanelBase {
    constructor(t, i) {
        super(), this.wbu = t, this.oPn = i, this.ButtonList = [], this.Config = void 0, this.SelectedIndex = -
            1, this.ButtonComponentList = new Array, this.NXs = void 0, this.fea = void 0, this.OnClose =
        () => {
                this.SelectedIndex = -1, this.ConfirmBoxButtonClick()
            }, this.ToggleFunction = void 0, this.Bke = t => {
                this.ToggleFunction && this.ToggleFunction(t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [1, UE.UIExtendToggle],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.Bke]
        ]
    }
    GetExtraPopFrameType(t) {
        if (t) return t.CustomPopType
    }
    ConfirmBoxButtonClick() {
        var t = this.wbu?.CanExecuteCloseFunc;
        t && !t(this.SelectedIndex) ? (t = this.wbu?.FunctionMap.get(this.SelectedIndex)) && t() : this.oPn(this
            .wbu.GetCloseFunction())
    }
    vqt() {
        -1 === this.SelectedIndex && (1 === this.Config.ButtonText.length || this.wbu.IsEscViewTriggerCallBack ?
            this.SelectedIndex = 1 : this.SelectedIndex = 0)
    }
    async OnBeforeStartAsync() {
        this.ButtonComponentList.push(this.GetButton(4)), this.ButtonComponentList.push(this.GetButton(5)), this
            .Config = ConfigManager_1.ConfigManager.ConfirmBoxConfig.GetConfirmBoxConfig(this.wbu.ConfigId);
        var t = this.wbu.TextArgs || [];
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), this.Config.Content, ...t), await this
        .InitButton(), this.Mqt(), this.wbu.ShowPowerItem && (this.fea = new PowerCurrencyItem_1
                .PowerCurrencyItem, await this.fea.CreateThenShowByResourceIdAsync("UIItem_CommonCurrencyItem"),
                this.fea.ShowWithoutText(ItemDefines_1.EItemId.OverPower), this.fea.RefreshAddButtonActive(),
                this.fea.SetActive(ModelManager_1.ModelManager.FunctionModel.IsOpen(10066)), this.NXs =
                new PowerCurrencyItem_1.PowerCurrencyItem, await this.NXs.CreateThenShowByResourceIdAsync(
                    "UIItem_CommonCurrencyItem"))
    }
    InitPowerItem(t) {
        this.wbu.ShowPowerItem && (this.fea?.GetOriginalItem()
            ?.SetUIParent(t?.PopItem?.GetCostParent()), this.NXs?.GetOriginalItem()
            ?.SetUIParent(t?.PopItem?.GetCostParent()), this.NXs.ShowWithoutText(ItemDefines_1.EItemId
                .Power), this.NXs?.SetButtonFunction(() => {
                PowerController_1.PowerController.OpenPowerView()
            }))
    }
    async InitButton() {
        var t = this.GetItem(3),
            i = this.Config.ButtonText.length;
        if (t.SetUIActive(0 < i), 0 !== i) {
            var e = [];
            for (let t = 0, i = this.ButtonComponentList.length; t < i; ++t) {
                var s = this.ButtonComponentList[t];
                e.push(this.i3e(s.RootUIComp, t, () => {
                    this.SelectedIndex = t + 1, this.ConfirmBoxButtonClick()
                }))
            }
            this.ButtonList = await Promise.all(e)
        }
    }
    async i3e(t, i, e) {
        var s = new ConfirmBoxButton_1.ConfirmBoxButton;
        return await s.CreateByActorAsync(t.GetOwner()), this.Config.ButtonText.length > i && (s
                .SetClickFunction(e), i + 1 === this.Config.DelayButtonIndex && 0 < this.Config.DelayTime ? s
                .SetTimer(this.Config.ButtonText[i], this.Config.DelayTime, this.wbu.CanClickDuringTimer) : (t =
                    this.wbu.GetBtnText(i), StringUtils_1.StringUtils.IsBlank(t) ? s.SetTextById(this.Config
                        .ButtonText[i]) : s.SetText(t))), this.wbu.InteractionMap.has(i) && (e = this.wbu
                .InteractionMap.get(i), s.SetBtnCanClick(e)), this.Config.ButtonText.length >= i + 1 && await s
            .ShowAsync(), s
    }
    dbt() {
        for (let t = 0, i = this.ButtonList.length; t < i; ++t) this.ButtonList[t].Destroy();
        this.ButtonList = []
    }
    Mqt() {
        var t = this.wbu,
            i = this.GetExtendToggle(1),
            e = this.GetText(2);
        i.RootUIComp.SetUIActive(t.HasToggle), this.ToggleFunction = void 0, t.HasToggle && e && (StringUtils_1
            .StringUtils.IsBlank(t.ToggleText) ? StringUtils_1.StringUtils.IsBlank(t.ToggleTextKey) ? i
            .RootUIComp.SetUIActive(!1) : LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.ToggleTextKey) : e
            .SetText(t.ToggleText), this.ToggleFunction = t.GetToggleFunction())
    }
    OnBeforeDestroy() {
        this.dbt(), this.vqt();
        var t = this.wbu?.FunctionMap.get(this.SelectedIndex);
        t && t(), this.wbu?.DestroyFunction?.(), this.NXs?.Destroy(), this.fea?.Destroy()
    }
}
exports.FloroRanchConfirmBoxContentPanel = FloroRanchConfirmBoxContentPanel;
//# sourceMappingURL=FloroRanchConfirmBoxContentPanel.js.map
