"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaRoleItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer"),
    PhantomArenaHeadItem_1 = require("./PhantomArenaHeadItem");
class PhantomArenaRoleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.RoleHead = void 0, this.ViewProxy = void 0, this.Sequence = void 0, this
            .ShieldSequence = void 0, this.LastLifeNum = 0, this.LastShieldNum = 0, this.IsOwn = !1, this.$xt =
            t => {
                "ShiedBreak" === t && this.GetItem(7)
                    .SetUIActive(!1)
            }, this.vG1 = () => {
                this.ViewProxy.InCantDragState() || this.ViewProxy.SwitchFourCostTips(this.IsOwn, this.GetItem(
                    5))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.vG1]
        ]
    }
    async RZ1() {
        this.RoleHead = new PhantomArenaHeadItem_1.PhantomArenaHeadItem, this.RoleHead.IsOwn = this.IsOwn, this
            .RoleHead.NeedAddHpEffect = !0, await this.RoleHead.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.IsOwn ? this.ViewProxy.DialogManager.SetOwnDialogItem(this.RoleHead
                .DialogItem) : this.ViewProxy.DialogManager.SetOpponentDialogItem(this.RoleHead.DialogItem)
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.RZ1()])
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.ShieldSequence =
            new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(7)), this.ShieldSequence
            .BindOnEndSequenceEvent(this.$xt), this.ViewProxy.BanButtonClickModule.RegisterButton(this
                .GetButton(4)), this.GetItem(7)
            .SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.Sequence.Clear(), this.ShieldSequence.Clear()
    }
    RefreshLifeNum(t, i) {
        this.LastLifeNum = t, this.GetText(2)
            .SetText(t + "/" + i), this.RoleHead.RefreshLifeBar(t / i)
    }
    RefreshLifeNumTween(t, i) {
        this.LastLifeNum = t, this.GetText(2)
            .SetText(Math.floor(t) + "/" + i), this.RoleHead.RefreshDamageBar(t / i)
    }
    RefreshLifeNumTweenStart(t, i) {
        this.RoleHead.RefreshLifeBar(t / i)
    }
    SetBarActive(t) {
        this.RoleHead.SetBarActive(t)
    }
    SetPhantomBtnActive(t) {
        this.GetButton(4)
            .RootUIComp.SetUIActive(t)
    }
    ShowPhantomBtn() {
        this.SetPhantomBtnActive(!0), this.Sequence.PlaySequencePurely("4cShow")
    }
    RefreshHeadIcon(t) {
        this.RoleHead.RefreshRoleIcon(t)
    }
    RefreshMonsterIcon(t) {
        this.SetTextureByPath(t, this.GetTexture(6))
    }
    RegisterViewProxy(t) {
        this.ViewProxy = t
    }
    PlayHpEffect(t) {
        t -= this.LastLifeNum;
        0 < t ? this.RoleHead.PlayAddHpEffect(t) : t < 0 && this.RoleHead.PlayReduceHpEffect(t)
    }
    PlayHitAnim() {
        this.Sequence.PlaySequencePurely("Hit")
    }
    RefreshShieldNum(t) {
        var i;
        t > this.LastShieldNum && 0 === this.LastShieldNum ? (this.GetText(8)
                .SetText(t.toString()), this.ShieldSequence.PlaySequencePurely("ShieldStart"), this.GetItem(7)
                .SetUIActive(!0)) : t >= this.LastShieldNum ? this.GetText(8)
            .SetText(t.toString()) : 0 === t ? this.ShieldSequence.PlaySequencePurely("ShiedBreak") : (i = t -
                this.LastShieldNum, this.GetText(8)
                .SetText(t.toString()), this.GetText(9)
                .SetText(i.toString()), this.ShieldSequence.PlaySequencePurely("ShieldHit")), this
            .LastShieldNum = t
    }
    async PlayBeHitEffect(t) {
        await this.RoleHead.PlayReduceHpEffect(t)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        return t && 0 !== t.length && "Task" === t[0] ? this.ViewProxy?.DetailsTipsItem
            ?.GetGuideUiItemAndUiItemForShowEx(t) : void 0
    }
}
exports.PhantomArenaRoleItem = PhantomArenaRoleItem;
//# sourceMappingURL=PhantomArenaRoleItem.js.map
