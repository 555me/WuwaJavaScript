"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLangCustomLangFilter = void 0;
const UE = require("ue"),
    LanguageUpdateManager_1 = require("../../../../../Launcher/Update/LanguageUpdateManager"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    DynamicMaskButton_1 = require("../../../DynamicMask/DynamicMaskButton"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
class RoleLangCustomLangFilter extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ScrollView = void 0, this.OnToggleChange = void 0, this.CurrentSelectedId = -
            1, this.lLt = void 0, this.Bqe = () => {
                var t = new RoleLangCustomFilterTabItem;
                return t.OnClickedCallback = this.El0, t.CheckIsSelected = this.l70, t
            }, this.sui = t => {
                this.ScrollView.SetActive(1 === t), 1 === t ? this.MLt() : this.TLt()
            }, this.El0 = t => {
                this.Refresh(t), this.GetExtendToggle(0)
                    .SetToggleState(0, !0), this.OnToggleChange?.(t)
            }, this.l70 = t => t === this.CurrentSelectedId, this.sO1 = () => {
                this.GetExtendToggle(0)
                    .SetToggleState(0, !0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetButton(2)
            ?.RootUIComp.SetUIActive(!1), this.GetButton(3)
            ?.RootUIComp.SetUIActive(!1), this.ScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(4), this.Bqe);
        var t = this.GetRoleLangCustomInfo();
        this.ScrollView.RefreshByData(t), this.Refresh(-1), this.GetExtendToggle(0)
            .OnStateChange.Add(this.sui)
    }
    OnBeforeDestroy() {
        this.lLt?.Destroy(), this.GetExtendToggle(0)
            .CanExecuteChange.Unbind(), this.GetExtendToggle(0)
            .OnStateChange.Remove(this.sui)
    }
    Refresh(t) {
        (this.CurrentSelectedId = t) < 0 ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
            "Btn_VoiceDIY_Filter_All") : (t = ConfigManager_1.ConfigManager.MenuBaseConfig
            .GetRoleLangCustomConfigById(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Text));
        t = this.GetRoleLangCustomInfo();
        this.ScrollView.RefreshByData(t)
    }
    GetRoleLangCustomInfo() {
        var t = [-1],
            i = LanguageUpdateManager_1.LanguageUpdateManager.GetAllLanguageTypeForAudio();
        i.sort((t, i) => t - i);
        for (const s of i) t.push(s);
        return t
    }
    async MLt() {
        this.lLt || (this.lLt = new DynamicMaskButton_1.DynamicMaskButton, this.lLt.SetButtonFunction(this.sO1),
            await this.lLt.Init()), this.lLt.SetAttachChildItem(this.RootItem), this.lLt.SetActive(!0)
    }
    TLt() {
        this.lLt && (this.lLt.ResetItemParent(), this.lLt.SetActive(!1))
    }
}
exports.RoleLangCustomLangFilter = RoleLangCustomLangFilter;
class RoleLangCustomFilterTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CheckIsSelected = void 0, this.OnClickedCallback = void 0, this.ItemData =
            void 0, this.sui = t => {
                this.OnClickedCallback?.(this.ItemData)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UIButtonComponent]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .OnStateChange.Add(this.sui)
    }
    Refresh(t, i, s) {
        var e;
        (this.ItemData = t) < 0 ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "Btn_VoiceDIY_Filter_All") : (e = ConfigManager_1.ConfigManager.MenuBaseConfig
                .GetRoleLangCustomConfigById(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Text)),
            this.CheckIsSelected && (e = this.CheckIsSelected(t) ? 1 : 0, this.GetExtendToggle(0)
                ?.SetToggleState(e))
    }
}
//# sourceMappingURL=RoleLangCustomLangFilter.js.map
