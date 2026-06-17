"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MenuScrollSettingButtonItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine"),
    GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender"),
    GlobalData_1 = require("../../../GlobalData"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ChannelController_1 = require("../../Channel/ChannelController"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MenuController_1 = require("../MenuController"),
    MenuDefine_1 = require("../MenuDefine"),
    MenuScrollSettingBaseItem_1 = require("./MenuScrollSettingBaseItem");
class MenuScrollSettingButtonItem extends MenuScrollSettingBaseItem_1.MenuScrollSettingBaseItem {
    constructor() {
        super(...arguments), this.HBi = "{0}x{1}", this.jBi = "Account,", this.p4e = void 0, this.KBi = () => {
            var t, e;
            this.GetItemClickLimit(this.p4e.GetBtn()) || ((t = this.Data.ButtonViewName)
                .includes(this.jBi) ? void 0 !== (e = Number(t.substring(this.jBi.length))) &&
                ChannelController_1.ChannelController.ProcessAccountSetting(e) : (e = MenuController_1
                    .MenuController.OpenViewFuncMap.get(t)) ? e() : UiManager_1.UiManager.OpenView(t, [
                    this.Data, this.QBi
                ]))
        }, this.QBi = (t, e) => {
            void 0 !== this.Data && t === this.Data.FunctionId && (t === GameSettingsDefine_1.EFunction
                .RESOLUTION ? this.XBi(e, !0) : t === GameSettingsDefine_1.EFunction.BRIGHTNESS ? this
                .FireSaveMenuChange(e) : this.SetButtonText(this.Data.OptionsNameList[e], e, !0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UIExtendToggleSpriteTransition]
        ]
    }
    OnStart() {
        this.p4e = new ButtonItem_1.ButtonItem(this.GetItem(1)), this.p4e.GetBtn()
            .SetCanClickWhenDisable(!0), this.p4e.SetFunction(this.KBi)
    }
    OnBeforeDestroy() {
        this.Data && (this.Data = void 0)
    }
    Update(t) {
        this.Data = t, this.RefreshTitle(), this.ZGe(), this.sxi(), this.cHa(), this.RefreshDetailSprite(), this
            .SetInteractionActive(t.GetEnable()), this.Data.OnRefresh(), this.BNe()
    }
    RefreshTitle() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), this.Data.FunctionName, ...this.Data
            .CustomTitleArgs ?? [])
    }
    ZGe() {
        if (this.GetRootItem()
            .SetUIActive(!0), !this.Data.GetEnable()) {
            var t = this.Data.GetDisableOverrideText();
            if (void 0 !== t) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 95, "按钮使用禁用覆写文本", [
                    "functionId", this.Data.FunctionId
                ], ["overrideText", t]), void this.GetText(2)
                .ShowTextNew(t)
        }
        t = MenuController_1.MenuController.GetTargetConfig(this.Data.FunctionId);
        this.Data.FunctionId === GameSettingsDefine_1.EFunction.RESOLUTION ? this.XBi(t) : this.SetButtonText(
            this.Data.OptionsNameList[t], t)
    }
    sxi() {
        var t, e;
        this.Data && this.Data.HasDetailText() && (t = this.GetText(4), e = this.Data.GetDetailTextId(),
            LguiUtil_1.LguiUtil.SetLocalTextNew(t, e))
    }
    cHa() {
        this.Data && this.GetSprite(5)
            ?.SetUIActive(this.Data.ShowHelpBtn())
    }
    async RefreshDetailSprite() {
        this.Data && await this.SetToggleSprite(...this.Data.GetDetailSpritePath(), 6, 5)
    }
    XBi(t, e = !1) {
        let i = "";
        var s = MenuController_1.MenuController.GetTargetConfig(GameSettingsDefine_1.EFunction.DISPLAYMODE);
        i = 0 === s ? (s = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World), StringUtils_1
                .StringUtils.FormatStaticBuilder(this.HBi, s.X, s.Y)) : (s = GameSettingsDeviceRender_1
                .GameSettingsDeviceRender.GetResolutionByList(t), StringUtils_1.StringUtils.FormatStaticBuilder(
                    this.HBi, s.X, s.Y)), this.GetText(2)
            .SetText(i), e && this.FireSaveMenuChange(t)
    }
    SetButtonText(t, e, i = !1) {
        var s = this.Data.ButtonTextId,
            r = this.GetText(2);
        s ? r.ShowTextNew(s) : r.ShowTextNew(t ?? ""), i && this.FireSaveMenuChange(e)
    }
    SetInteractionActive(t) {
        this.p4e.SetEnableClick(t && this.Data.GetButtonEnable())
    }
    OnSetDetailVisible(t) {
        this.GetItem(3)
            ?.SetUIActive(t), this.Data && this.Data.CanClickWhenDisable && !this.Data.GetEnable() && (t = t ?
                UE.Color.FromHex(MenuDefine_1.DETAIL_SPRITE_VISIBLE_COLOR_SRGB) : UE.Color.FromHex("FFFFFFFF"),
                this.GetSprite(5)
                .SetColor(t), this.GetUiExtendToggleSpriteTransition(6)
                .TransitionState.UnDetermineUnHoverState.Color = t, this.GetUiExtendToggleSpriteTransition(6)
                .TransitionState.UnDetermineHoverState.Color = t, this.GetUiExtendToggleSpriteTransition(6)
                .TransitionState.UnDeterminePressedState.Color = t)
    }
    BNe() {
        this.p4e?.SetRedDotVisible(this.Data.EnableRedDot)
    }
}
exports.MenuScrollSettingButtonItem = MenuScrollSettingButtonItem;
//# sourceMappingURL=MenuScrollSettingButtonItem.js.map
