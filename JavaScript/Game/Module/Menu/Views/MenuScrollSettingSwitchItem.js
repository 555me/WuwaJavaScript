"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MenuScrollSettingSwitchItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MenuDefine_1 = require("../MenuDefine"),
    MenuScrollSettingBaseItem_1 = require("./MenuScrollSettingBaseItem");
class MenuScrollSettingSwitchItem extends MenuScrollSettingBaseItem_1.MenuScrollSettingBaseItem {
    constructor() {
        super(...arguments), this.pbi = () => {
            this.GetItemClickLimit(this.GetButton(2)) || this.vbi(-1)
        }, this.Mbi = () => {
            this.GetItemClickLimit(this.GetButton(3)) || this.vbi(1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIText],
            [7, UE.UISprite],
            [6, UE.UISprite],
            [8, UE.UIExtendToggleSpriteTransition]
        ]
    }
    OnStart() {
        this.GetButton(3)
            .SetCanClickWhenDisable(!0), this.GetButton(2)
            .SetCanClickWhenDisable(!0), this.ybi()
    }
    OnClear() {
        this.Data && (this.Data = void 0), this.GetButton(2)
            .OnClickCallBack.Unbind(), this.GetButton(3)
            .OnClickCallBack.Unbind()
    }
    Update(t) {
        this.Data = t, this.mGe(), this.Ibi(), this.sxi(), this.cHa(), this.RefreshDetailSprite()
    }
    mGe() {
        this.GetText(0)
            .ShowTextNew(this.Data.FunctionName ?? "")
    }
    Ibi() {
        this.GetRootItem()
            .SetUIActive(!0);
        var t = this.GetIndex();
        this.Sbi(t), this.RefreshInteractionGroup(t)
    }
    ybi() {
        this.GetButton(2)
            .OnClickCallBack.Bind(this.pbi), this.GetButton(3)
            .OnClickCallBack.Bind(this.Mbi)
    }
    SetInteractionActive(t) {
        var i = this.GetIndex();
        this.RefreshInteractionGroup(i, t)
    }
    Sbi(t) {
        if (!this.Data.GetEnable()) {
            var i = this.Data.GetDisableOverrideText();
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 95, "选项被禁用", ["functionId", this.Data
                    .FunctionId
                ], ["overrideText", i]), void 0 !== i) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu",
                    95, "选项使用禁用覆写文本", ["functionId", this.Data.FunctionId], ["overrideText", i]), void this
                .GetText(1)
                .ShowTextNew(i)
        }
        let e = this.Data.OptionsNameList[t];
        this.Sac() && (e = MenuDefine_1.CUSTOM_TEXT_ID), this.GetText(1)
            .ShowTextNew(e), this.GetSprite(7)
            .SetUIActive(this.Data.IsRecommendIndex(t))
    }
    RefreshInteractionGroup(t, i = !0) {
        i ? (this.GetButton(3)
            .SetSelfInteractive(this.Sac() || t !== this.Data.OptionsNameList.length - 1), this.GetButton(2)
            .SetSelfInteractive(this.Sac() || 0 !== t)) : (this.GetButton(3)
            .SetSelfInteractive(!1), this.GetButton(2)
            .SetSelfInteractive(!1))
    }
    vbi(t) {
        var i = this.GetIndex();
        let e = Math.floor(i + t);
        this.Sac() && (e = 0 < t ? 0 : this.Data.OptionsNameList.length - 1), this.FireSaveMenuChange(this.Data
            .OptionsValueList[e])
    }
    Sac() {
        return this.Data.FunctionId === GameSettingsDefine_1.EFunction.IMAGEQUALITY && ModelManager_1
            .ModelManager.MenuModel.IsImageQualityCustom
    }
    GetIndex() {
        var t = ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(this.Data.FunctionId),
            i = this.Data.OptionsValueList;
        let e = i.indexOf(t);
        return e < 0 && (t = this.Data.OptionsDefault, (i = i.indexOf(t)) < 0 && Log_1.Log.CheckError() && Log_1
            .Log.Error("Menu", 64, "默认值不存在于可选值列表中，请策划策划策划检查配置", ["functionId", this.Data.FunctionId], [
                "Default Value", t
            ]), e = i), e
    }
    OnSetDetailVisible(t) {
        this.GetItem(4)
            ?.SetUIActive(t), this.Data && this.Data.CanClickWhenDisable && !this.Data.GetEnable() && (t = t ?
                UE.Color.FromHex(MenuDefine_1.DETAIL_SPRITE_VISIBLE_COLOR_SRGB) : UE.Color.FromHex("FFFFFFFF"),
                this.GetSprite(6)
                .SetColor(t), this.GetUiExtendToggleSpriteTransition(8)
                .TransitionState.UnDetermineUnHoverState.Color = t, this.GetUiExtendToggleSpriteTransition(8)
                .TransitionState.UnDetermineHoverState.Color = t, this.GetUiExtendToggleSpriteTransition(8)
                .TransitionState.UnDeterminePressedState.Color = t)
    }
    sxi() {
        var t, i;
        this.Data && this.Data.HasDetailText() && (t = this.GetText(5), i = this.Data.GetDetailTextId(),
            LguiUtil_1.LguiUtil.SetLocalTextNew(t, i))
    }
    cHa() {
        this.Data && this.GetSprite(6)
            ?.SetUIActive(this.Data.ShowHelpBtn())
    }
    async RefreshDetailSprite() {
        this.Data && await this.SetToggleSprite(...this.Data.GetDetailSpritePath(), 8, 6)
    }
}
exports.MenuScrollSettingSwitchItem = MenuScrollSettingSwitchItem;
//# sourceMappingURL=MenuScrollSettingSwitchItem.js.map
