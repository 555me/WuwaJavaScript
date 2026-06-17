"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaFieldItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer"),
    PhantomArenaSealItem_1 = require("./PhantomArenaSealItem");
class PhantomArenaFieldItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.FieldData = void 0, this.SealItem = void 0, this.InteractClickCallback =
            void 0, this.FinishSkillInteractClickCallback = void 0, this.PointerEnterCallback = void 0, this
            .PointerExitCallback = void 0, this.Sequence = void 0, this.IsLastInSkillCd = !1, this
            .IsLastCanInteract = !1, this.LastEffectCount = 0, this.Uzu = () => {
                this.InteractClickCallback?.(this.FieldData, this)
            }, this.ki1 = () => {
                this.PointerEnterCallback?.(this.FieldData, this.GetItem(16))
            }, this.sHm = () => {
                this.PointerExitCallback?.()
            }, this.$xt = t => {
                "CdClose" === t ? this.GetSprite(7)
                    ?.SetUIActive(!1) : "CdStart" === t && this.GetTexture(3)
                    .SetUIActive(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UITexture],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UITexture],
            [12, UE.UITexture],
            [13, UE.UINiagara],
            [14, UE.UINiagara],
            [15, UE.UINiagara],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Uzu]
        ]
    }
    async OnBeforeStartAsync() {
        this.SealItem = new PhantomArenaSealItem_1.PhantomArenaSealItem, await this.SealItem.CreateByActorAsync(
            this.GetItem(10)
            .GetOwner())
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Sequence
            .BindOnEndSequenceEvent(this.$xt), this.zBf(!1);
        var t = this.GetButton(0);
        t.OnPointEnterCallBack.Bind(this.ki1), t.OnPointExitCallBack.Bind(this.sHm)
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    d7s() {
        this.FieldData.HasCountSkill ? (this.GetItem(8)
                .SetUIActive(!0), this.GetText(9)
                .SetText(this.FieldData.CurEffectCount + "/" + this.FieldData.MaxEffectCount), this.FieldData
                .CurEffectCount === this.FieldData.MaxEffectCount ? this.Sequence.PlaySequencePurely(
                    "BuffNumFull") : this.LastEffectCount < this.FieldData.CurEffectCount && this.Sequence
                .PlaySequencePurely("BuffNumAdd"), this.LastEffectCount = this.FieldData.CurEffectCount) : this
            .GetItem(8)
            .SetUIActive(!1)
    }
    iEc() {
        this.IsLastInSkillCd && !this.FieldData.IsInSkillCd ? (this.GetSprite(3)
                ?.SetUIActive(!0), this.Sequence.PlaySequence("CdClose")) : !this.IsLastInSkillCd && this
            .FieldData.IsInSkillCd && (this.GetSprite(7)
                ?.SetUIActive(!0), this.Sequence.PlaySequence("CdStart")), this.IsLastInSkillCd = this.FieldData
            .IsInSkillCd
    }
    M$m() {
        !this.IsLastCanInteract && this.FieldData.IsCanInteractive ? (this.Sequence.PlaySequence("Activate"),
                this.zBf(!0)) : this.IsLastCanInteract && !this.FieldData.IsCanInteractive && this.zBf(!1), this
            .IsLastCanInteract = this.FieldData.IsCanInteractive
    }
    Duf() {
        var t;
        this.FieldData.CardData && !StringUtils_1.StringUtils.IsBlank(this.FieldData.FieldButtonColor) && (t =
            UE.Color.FromHex(this.FieldData.FieldButtonColor), this.GetTexture(11)
            .SetColor(t), this.GetTexture(12)
            .SetColor(t))
    }
    Puf() {
        var t, i;
        this.FieldData.CardData && (StringUtils_1.StringUtils.IsBlank(this.FieldData.FieldNorColor) || (t = this
            .GetUiNiagara(13), i = new UE.LinearColor(UE.Color.FromHex(this.FieldData.FieldNorColor)), t
            .SetNiagaraVarLinearColor("Base_Color", i)), StringUtils_1.StringUtils.IsBlank(this
            .FieldData.FieldActivateColor) || (t = this.GetUiNiagara(15), i = UE.Color.FromHex(this
            .FieldData.FieldActivateColor), t.SetColor(i)))
    }
    async Kbe() {
        var t, i, s, e;
        this.FieldData.CardData && (t = this.GetTexture(3), i = this.GetTexture(6), s = this.GetTexture(2), e =
            this.GetTexture(5), await Promise.all([this.SetTextureAsync(this.FieldData.FieldIcon, t), this
                .SetTextureAsync(this.FieldData.FieldActivateIcon, i), this.SetTextureAsync(this
                    .FieldData.FieldRing, s), this.SetTextureAsync(this.FieldData.FieldActivateRing, e)
            ]))
    }
    async Uuf() {
        var t;
        this.FieldData.CardData && (t = this.GetUiNiagara(14), await this.SetNiagaraSystemByPathAsync(this
            .FieldData.FieldActivateElementNiagara, t))
    }
    async wke() {
        this.FieldData.IsInSeal ? await this.SealItem.ShowSeal(this.FieldData.SealRemainRound) : await this
            .SealItem.HideSeal()
    }
    zBf(t) {
        this.GetItem(4)
            .SetUIActive(t), this.GetItem(1)
            .SetUIActive(!t)
    }
    async Refresh(t) {
        this.FieldData = t, await this.RefreshSelf()
    }
    async RefreshSelf() {
        this.d7s(), this.iEc(), this.M$m(), this.Duf(), this.Puf(), await Promise.all([this.Uuf(), this.wke(),
            this.Kbe()
        ])
    }
    UseSkill() {
        this.Sequence.PlaySequence("Use")
    }
    ResetSkill() {
        this.Sequence.PlaySequencePurely("UnUse")
    }
    SetInteractClickCallback(t) {
        this.InteractClickCallback = t
    }
    SetFinishSkillInteractCallback(t) {
        this.FinishSkillInteractClickCallback = t
    }
    SetPointerEnterCallback(t) {
        this.PointerEnterCallback = t
    }
    SetPointerExitCallback(t) {
        this.PointerExitCallback = t
    }
    GetFieldDesc() {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.FieldData
                .CardConfigId)
            .FieldTriggerDesc
    }
    SetFieldItemActive(t) {
        this.FieldData.CardData && t ? this.SetActive(!0) : this.SetActive(!1)
    }
    CheckCanvasSortOrder(t, i) {
        return !!t.includes(3) && i.DataId === this.FieldData.CardConfigId
    }
    HandleSortOrder() {
        this.RootItem.GetRenderCanvas()
            .SetSortOrderNew(2)
    }
    CancelSortOrder() {
        this.RootItem.GetRenderCanvas()
            .SetSortOrderNew(0)
    }
    GetData() {
        return ModelManager_1.ModelManager.PhantomArenaBattleModel.BuffEffectData.CardSkillTriggerInfo
    }
    FinishSkillInteract() {
        this.FinishSkillInteractClickCallback?.(this.FieldData)
    }
    CancelSkillInteract() {
        this.Sequence.PlaySequencePurely("UnUse")
    }
}
exports.PhantomArenaFieldItem = PhantomArenaFieldItem;
//# sourceMappingURL=PhantomArenaFieldItem.js.map
