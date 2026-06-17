"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KeySettingItemProxy = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    InputSettings_1 = require("../../InputSettings/InputSettings"),
    LevelSequencePlayer_1 = require("../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    KeySettingViewModel_1 = require("./KeySettingViewModel");
class KeySettingItemProxy {
    constructor(t) {
        this.HOi = t, this.uPi = void 0, this.oxi = 0, this.c2n = void 0, this.rxi = t => {
            1 === t && this.uPi && KeySettingViewModel_1.KeySettingViewModel.WaitKeySetting(this.uPi, this.HOi)
        }, this.gPi = () => {
            !this.uPi || this.uPi.IsBothAction() || 0 === this.uPi.OpenViewType && (Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("InputSettings", 10, "按下清空按键按钮，清空此输入按键", ["ActionOrAxisName", this.uPi
                    .GetActionOrAxisName()
                ]), this.uPi.DisableKey(this.oxi), this.nxi(), InputSettings_1.InputSettings
                .SaveKeyMappings())
        }, this.PYu = t => {
            this.uPi && this.HOi.GetSelectSprite && (t = this.uPi === t, this.HOi.GetSelectSprite()
                .SetUIActive(t), this.HOi.GetKeySetToggle()
                .SetToggleState(t ? 1 : 0, !1), this.HOi.GetKeyNameUiText()
                .SetUIActive(!t), this.HOi.GetCursorItem()
                .SetUIActive(t), t ? this.c2n?.PlayLevelSequenceByName("Loop") : this.c2n
                ?.StopCurrentSequence())
        }, this.xYu = t => {
            t === this.uPi && this.Refresh(t, KeySettingViewModel_1.KeySettingViewModel.InputControllerType)
        }
    }
    OnStart() {
        this.HOi.GetKeySetToggle()
            .OnStateChange.Add(this.rxi), this.HOi.GetCancelButton && this.HOi.GetCancelButton()
            .OnClickCallBack.Bind(this.gPi), this.c2n = new LevelSequencePlayer_1.LevelSequencePlayer(this.HOi
                .GetCursorItem()), KeySettingViewModel_1.KeySettingViewModel.AddOnKeySelectedDelegate(this.PYu),
            KeySettingViewModel_1.KeySettingViewModel.AddOnKeyChangeDelegate(this.xYu)
    }
    OnBeforeDestroy() {
        this.HOi.GetKeySetToggle()
            .OnStateChange.Remove(this.rxi), this.HOi.GetCancelButton && this.HOi.GetCancelButton()
            .OnClickCallBack.Unbind(), KeySettingViewModel_1.KeySettingViewModel.RemoveOnKeySelectedDelegate(this
                .PYu), KeySettingViewModel_1.KeySettingViewModel.RemoveOnKeyChangeDelegate(this.xYu), this.c2n
            ?.Clear()
    }
    SetDetailItemVisible(t) {
        var i, s;
        this.HOi.GetDetailUiItem && (i = this.HOi.GetDetailUiItem(), !this.uPi || (s = this.uPi.DetailTextId,
            StringUtils_1.StringUtils.IsEmpty(s)) ? i.SetUIActive(!1) : (i.SetUIActive(t), this.uPi
            .IsExpandDetail = t))
    }
    Refresh(t, i) {
        this.uPi = t, this.oxi = i, this.Nft(), this.nxi(), this.sxi(), this.Rxt(), this.MOt()
    }
    Nft() {
        var t = this.HOi.GetTitleUiText(),
            i = this.uPi.GetSettingName();
        StringUtils_1.StringUtils.IsEmpty(i) ? t.SetText(this.uPi.GetActionOrAxisName()) : LguiUtil_1.LguiUtil
            .SetLocalTextNew(t, i)
    }
    nxi() {
        var i = this.uPi.ButtonTextId;
        if (i && !StringUtils_1.StringUtils.IsBlank(i)) LguiUtil_1.LguiUtil.SetLocalTextNew(this.HOi
            .GetKeyNameUiText(), i);
        else {
            let t = "+";
            var s, e, h, n, r, i = this.uPi.BothActionName,
                i = (i && 1 < i.length && (t = "/"), this.uPi.GetCurrentKeyNameRichText(this.oxi, t));
            i.length <= 0 ? (r = this.uPi.FindCombinationActionBinding(), s = this.uPi.CombinationAxisBinding, e =
                    this.uPi.ActionBinding, h = this.uPi.AxisBinding, e?.GetKeyNameListByBindingType(e = [], this
                        .uPi.BindingType), h?.GetKeyNameListByBindingType(h = [], this.uPi.BindingType), n =
                    new Map, r?.GetKeyMapByBindingType(n, this.uPi.BindingType), r = new Map, s?.GetKeyMap(r, this
                        .uPi.BindingType), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10,
                        "刷新按键设置项时，按键名称为空", ["ActionOrAxisName", this.uPi.GetActionOrAxisName()], ["IsActionOrAxis",
                            this.uPi.IsActionOrAxis
                        ], ["ActionBindingKeys", e], ["AxisBindingKeys", h], ["combinationActionBindingKeyMap", n],
                        ["combinationAxisBindingKeyMap", n]), LguiUtil_1.LguiUtil.SetLocalTextNew(this.HOi
                        .GetKeyNameUiText(), "NoneText")) : this.HOi.GetKeyNameUiText()
                .SetText(i)
        }
    }
    sxi() {
        var t;
        this.HOi.GetDetailUiItem && this.HOi.GetDetailUiText && this.HOi.GetDetailSprite && (this.uPi.CanDisable ||
            (t = this.uPi.DetailTextId, StringUtils_1.StringUtils.IsEmpty(t)) ? this.HOi.GetDetailSprite()
            .SetUIActive(!1) : (this.HOi.GetDetailSprite()
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.HOi.GetDetailUiText(), t)))
    }
    Rxt() {
        var t;
        this.HOi.GetLockSprite && (t = this.uPi.IsLock, this.HOi.GetLockSprite()
            .SetUIActive(t), this.HOi.GetKeySetToggle()
            .SetSelfInteractive(!t))
    }
    MOt() {
        var t;
        this.uPi && this.HOi.GetCancelButton && (t = this.HOi.GetCancelButton()
            .GetOwner()
            ?.GetUIItem()) && (!this.uPi.CanDisable || this.uPi.IsLock || this.uPi.IsBothAction() || 0 !== this
            .uPi.OpenViewType ? t.SetUIActive(!1) : t.SetUIActive(!0))
    }
}
exports.KeySettingItemProxy = KeySettingItemProxy;
//# sourceMappingURL=KeySettingItemProxy.js.map
