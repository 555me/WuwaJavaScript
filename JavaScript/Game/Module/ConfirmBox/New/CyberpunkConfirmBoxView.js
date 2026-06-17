"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberpunkConfirmBoxView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ConfirmBoxButton_1 = require("./ConfirmBoxButton");
class CyberpunkConfirmBoxView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ButtonList = [], this.Config = void 0, this.ConfirmBoxData = void 0, this
            .SelectedIndex = -1, this.ButtonComponentList = new Array, this.OnClose = () => {
                this.SelectedIndex = -1, this.ConfirmBoxButtonClick()
            }, this.lyt = () => {
                this.CloseMe()
            }, this.eWf = () => {
                this.Config.NeedMaskClose && this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [3, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [0, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.lyt],
            [5, this.eWf]
        ]
    }
    async OnBeforeStartAsync() {
        this.ButtonComponentList.push(this.GetButton(1)), this.ButtonComponentList.push(this.GetButton(2));
        var i = this.OpenParam,
            i = (this.ConfirmBoxData = i, this.Config = ConfigManager_1.ConfigManager.ConfirmBoxConfig
                .GetConfirmBoxConfig(i.ConfigId), i.TextArgs || []);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), this.Config.Content, ...i), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(4), this.Config.Title), await this.InitButton()
    }
    OnBeforeShow() {
        this.ChildPopView?.SetBackBtnShowState(this.Config.NeedClose), this.ChildPopView?.PopItem
            .SetMaskResponsibleState(this.Config.NeedMaskClose), this.ChildPopView?.PopItem
            .OverrideBackBtnCallBack(this.OnClose)
    }
    OnAfterShow() {
        this.ConfirmBoxData.GetAfterShowFunction()
            ?.()
    }
    OnBeforeHide() {
        this.LastHide && this.ConfirmBoxData?.BeforePlayCloseFunction?.()
    }
    OnBeforeDestroy() {
        this.dbt(), this.vqt();
        var i = this.ConfirmBoxData?.FunctionMap.get(this.SelectedIndex);
        i && i(), this.ConfirmBoxData?.DestroyFunction?.()
    }
    ConfirmBoxButtonClick() {
        var i = this.ConfirmBoxData?.CanExecuteCloseFunc;
        i && !i(this.SelectedIndex) ? (i = this.ConfirmBoxData?.FunctionMap.get(this.SelectedIndex)) && i() :
            this.CloseMe(this.ConfirmBoxData.GetCloseFunction())
    }
    vqt() {
        -1 === this.SelectedIndex && (this.SelectedIndex = 0)
    }
    async InitButton() {
        if (0 < this.Config.ButtonText.length) {
            var s = [];
            for (let i = 0, t = this.ButtonComponentList.length; i < t; ++i) {
                var h = this.ButtonComponentList[i];
                s.push(this.i3e(h.RootUIComp, i, () => {
                    this.SelectedIndex = i + 1, this.ConfirmBoxButtonClick()
                }))
            }
            this.ButtonList = await Promise.all(s)
        }
    }
    async i3e(i, t, s) {
        var h = new ConfirmBoxButton_1.ConfirmBoxButton;
        return await h.CreateByActorAsync(i.GetOwner()), this.Config.ButtonText.length > t && (h
                .SetClickFunction(s), t + 1 === this.Config.DelayButtonIndex && 0 < this.Config.DelayTime ? h
                .SetTimer(this.Config.ButtonText[t], this.Config.DelayTime, this.ConfirmBoxData
                    .CanClickDuringTimer) : (i = this.ConfirmBoxData.GetBtnText(t), StringUtils_1.StringUtils
                    .IsBlank(i) ? h.SetTextById(this.Config.ButtonText[t]) : h.SetText(i))), this.ConfirmBoxData
            .InteractionMap.has(t) && (s = this.ConfirmBoxData.InteractionMap.get(t), h.SetBtnCanClick(s)), this
            .Config.ButtonText.length >= t + 1 && await h.ShowAsync(), h
    }
    dbt() {
        for (let i = 0, t = this.ButtonList.length; i < t; ++i) this.ButtonList[i].Destroy();
        this.ButtonList = []
    }
}
exports.CyberpunkConfirmBoxView = CyberpunkConfirmBoxView;
//# sourceMappingURL=CyberpunkConfirmBoxView.js.map
