"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryViewBase = void 0;
const CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BattleVisibleChildView_1 = require("../BattleChildView/BattleVisibleChildView"),
    BattleUiTweenAnimPlayer_1 = require("../BattleUiTweenAnimPlayer"),
    attributeId = 13,
    ROOT_TRANSLUCENT_ALPHA = .2;
class HonamiStoryViewBase extends BattleVisibleChildView_1.BattleVisibleChildView {
    constructor() {
        super(...arguments), this.DangerPercent = 0, this.NormalPercent = 0, this.Aim = 0, this.HpTextType = 0,
            this.InTweenType = 0, this.OutTweenType = 0, this.DangerPercentConfigId = "", this
            .ShowFunctionType = void 0, this.HideFunctionType = void 0, this.$pt = void 0, this.Oml = void 0,
            this.wto = (t, e) => {
                "PlotViewHUD" === t && (e ? (this.Oml.StopTweenAnim(this.InTweenType), this.Oml.PlayTweenAnim(
                    this.OutTweenType)) : (this.Oml.StopTweenAnim(this.OutTweenType), this.Oml
                    .PlayTweenAnim(this.InTweenType)))
            }, this._yo = (t, e, i) => {
                this.fvt()
            }, this.RQe = (t, e) => {
                var i;
                t !== this.ShowFunctionType && t !== this.HideFunctionType || (t = !this.ShowFunctionType ||
                    ModelManager_1.ModelManager.FunctionModel.IsOpen(this.ShowFunctionType), i = !this
                    .HideFunctionType || ModelManager_1.ModelManager.FunctionModel.IsOpen(this
                        .HideFunctionType), t = !t || this.HideFunctionType && i, this.SetVisible(1, !t))
            }
    }
    OnStart() {
        this.OnInitData(), this.InitChildType(46), this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this
            .RootItem), this.DangerPercent = CommonParamById_1.configCommonParamById.GetFloatConfig(this
            .DangerPercentConfigId) ?? 0, this.NormalPercent = 1 - this.DangerPercent;
        var t = this.GetText(this.HpTextType),
            t = (t.SetRichText(!0), t.SetGameRichText(!0), this.Oml = new BattleUiTweenAnimPlayer_1
                .BattleUiTweenAnimPlayer, this.Oml.InitTweenAnim(this.InTweenType, this.GetItem(this
                    .InTweenType)), this.Oml.InitTweenAnim(this.OutTweenType, this.GetItem(this.OutTweenType)),
                !this.ShowFunctionType || ModelManager_1.ModelManager.FunctionModel.IsOpen(this
                    .ShowFunctionType)),
            e = !this.HideFunctionType || ModelManager_1.ModelManager.FunctionModel.IsOpen(this
                .HideFunctionType);
        (!t || this.HideFunctionType && e) && this.SetVisible(1, !1), t && e || (EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnFunctionOpenSet, this.RQe), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe))
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0, this.Oml?.Clear(), this.Oml = void 0, EventSystem_1.EventSystem
            .Has(EventDefine_1.EEventName.OnFunctionOpenSet, this.RQe) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnFunctionOpenSet, this.RQe), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe)
    }
    OnBeforeShow() {
        this.RootItem.SetAlpha(UiManager_1.UiManager.GetViewByName("PlotViewHUD")
                ?.IsShow ? ROOT_TRANSLUCENT_ALPHA : 1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .PlotViewChange, this.wto), ControllerHolder_1.ControllerHolder.FormationAttributeController
            .AddValueListener(attributeId, this._yo), ControllerHolder_1.ControllerHolder
            .FormationAttributeController.AddMaxListener(attributeId, this._yo), this.fvt(!0)
    }
    OnAfterHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotViewChange, this.wto), ControllerHolder_1
            .ControllerHolder.FormationAttributeController.RemoveValueListener(attributeId, this._yo),
            ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveMaxListener(attributeId, this
                ._yo)
    }
    fvt(e = !1) {
        var t = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetValue(attributeId),
            i = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetMax(attributeId),
            s = t / i;
        let r = 0;
        if (0 == s ? r = 2 : s <= this.DangerPercent && (r = 1), e || r !== this.Aim) {
            this.OnRefreshState(r);
            let t = "Start";
            switch (r) {
                case 0:
                    t = e ? "Start" : "Recover";
                    break;
                case 1:
                    t = "Red";
                    break;
                case 2:
                    t = "Ovr"
            }
            this.lwr(t)
        }
        this.Aim = r, this.OnRefreshAttribute(s, r), this.GetText(this.HpTextType)
            .SetText(this.Dim(r, t, i))
    }
    Dim(t, e, i) {
        switch (t) {
            case 1:
                return `<color=#ec5a7aff>${Math.ceil(e)}</color><color=#ffffff>/${Math.ceil(i)}</color>`;
            case 2:
                return `<color=#ec5a7aff>${Math.ceil(e)}/${Math.ceil(i)}</color>`;
            default:
                return `<color=#ffffff>${Math.ceil(e)}/${Math.ceil(i)}</color>`
        }
    }
    lwr(t) {
        this.$pt.StopPrevSequence(!1, !0), this.$pt.PlaySequencePurely(t)
    }
    OnInitData() {}
    OnRefreshState(t) {}
    OnRefreshAttribute(t, e) {}
}
exports.HonamiStoryViewBase = HonamiStoryViewBase;
//# sourceMappingURL=HonamiStroyViewBase.js.map
