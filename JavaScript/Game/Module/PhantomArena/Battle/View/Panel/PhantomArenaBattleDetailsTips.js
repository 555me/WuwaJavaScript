"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleDetailsTips = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    Transform_1 = require("../../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer"),
    LguiEventSystemManager_1 = require("../../../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    DynamicMaskButton_1 = require("../../../../DynamicMask/DynamicMaskButton"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    CardDetailEntryDescLayoutItem_1 = require("../../../Common/CardDetail/CardDetailEntryDescLayoutItem"),
    CardDetailFactorDescItem_1 = require("../../../Common/CardDetail/CardDetailFactorDescItem"),
    CardDetailItem_1 = require("../../../Common/CardDetail/CardDetailItem");
class PhantomArenaBattleDetailsTips extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.DetailItem = void 0, this.EntryDescLayoutItem = void 0, this.Sequence =
            void 0, this.MaskButton = void 0, this.MaskAttach = void 0, this.IsEntryShow = !1, this
            .ShowTipsType = 0, this.IsInActive = !1, this.ShowType = 0, this.BtnBottomCb = void 0, this
            .TempWorldPos = Vector_1.Vector.Create(), this.ItemWorldTrans = Transform_1.Transform.Create(), this
            .TimerHandle = void 0, this.Nno = t => {
                "Close" === t && this.SetActive(!1)
            }, this.cgu = () => {
                this.ShowEntry(), this.MLt()
            }, this.XTt = () => {
                this.HideEntry(), this.TLt()
            }, this.d2u = () => {
                this.BtnBottomCb && this.BtnBottomCb()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UILayoutBase],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.cgu],
            [6, this.d2u]
        ]
    }
    async InitDetailsItem() {
        this.DetailItem = new CardDetailItem_1.CardDetailItem, await this.DetailItem.CreateThenShowByActorAsync(
            this.GetItem(2)
            .GetOwner())
    }
    async InitMaskButton() {
        this.MaskButton = new DynamicMaskButton_1.DynamicMaskButton, this.MaskButton.SetButtonFunction(this
            .XTt), await this.MaskButton.Init(this.MaskAttach), this.MaskButton.GetRootItem()
            .SetAsFirstHierarchy()
    }
    async OnBeforeStartAsync() {
        this.MaskButton = new DynamicMaskButton_1.DynamicMaskButton, this.MaskButton.SetButtonFunction(this
            .XTt), await Promise.all([this.InitDetailsItem(), this.InitMaskButton()]), this.IsEntryShow = !1,
            this.RefreshEntryShowState()
    }
    OnStart() {
        this.GetButton(6)
            ?.RootUIComp.SetUIActive(!1), this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this
            .RootItem), this.Sequence.BindOnEndSequenceEvent(this.Nno), this.EntryDescLayoutItem =
            new CardDetailEntryDescLayoutItem_1.CardDetailEntryDescLayoutItem(this.GetLayoutBase(3), this
                .GetItem(4))
    }
    OnBeforeDestroy() {
        this.Sequence.Clear(), this.MaskButton?.Destroy(), this.FBd()
    }
    RefreshByTaskData(t) {
        var i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t.TaskCardConfigId),
            e = i.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility),
            a = i.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility),
            s = [];
        for (const o of i.CardFactorId) {
            var r = new CardDetailFactorDescItem_1.CardDetailFactorDescItemData;
            r.FactorConfigId = o, r.IsActive = !1, s.push(r)
        }
        var h = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomArenaFourTask(t.TaskCardConfigId),
            t = t.GetConditionDescCurrentProgress(h.TaskDescConditionId),
            h = {
                Desc: h.TaskDesc,
                CurrentProgress: t
            },
            t = {
                Cost: i.Cost,
                Attack: e,
                Life: a
            },
            e = {
                Description: i.CardEffectDescription,
                DescriptionParams: i.CardEffectDescriptionParams
            },
            a = {
                Name: i.Name,
                AttributeData: t,
                CardDescriptionData: e,
                FactorDataList: s,
                TaskData: h
            };
        this.DetailItem.Refresh(a), this.EntryDescLayoutItem.RefreshByCardConfig(i)
    }
    F4m(t) {
        if (t.IsTool) return [];
        var i = [];
        for (const s of t.ExtraFactors) {
            var e = new CardDetailFactorDescItem_1.CardDetailFactorDescItemData;
            e.FactorConfigId = s, e.IsActive = !0, i.push(e)
        }
        for (const r of t.UnActiveFactors) {
            var a = new CardDetailFactorDescItem_1.CardDetailFactorDescItemData;
            a.FactorConfigId = r, a.IsActive = !1, i.push(a)
        }
        return i
    }
    ikm(t) {
        var i, e;
        if (!t.IsTool) return i = t.GetFightValueByAttr(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility), e = t
            .GetFightValueByAttr(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility), {
                Cost: t.GetFightValueByAttr(Protocol_1.Aki.Protocol.GC1.Proto_CostAbility),
                Attack: i,
                Life: e
            }
    }
    N4m(t) {
        if (!t.IsTool) return {
            Description: (t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t
                    .ConfigId))
                .CardEffectDescription,
            DescriptionParams: t.CardEffectDescriptionParams
        }
    }
    V4m(t) {
        if (t.HasDurability) return {
            DurationDesc: t.Durable + "/" + t.DurableMax
        }
    }
    j4m(t) {
        if (t.HasClickActiveSkill) return {
            Desc: (t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t
                    .ConfigId))
                .DurableSkillDescription,
            Params: t.DurableSkillDescriptionParams
        }
    }
    H4m(t) {
        var i, e, a;
        if (t.IsField) return i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t
                .ConfigId), e = (t.IsNpcCard ? ModelManager_1.ModelManager.PhantomArenaBattleModel
                .OpponentData : ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData)
            .IsFieldActive ? "PhantomBattle_1144" : "PhantomBattle_1143", e = {
                TextArg: new LguiUtil_1.TableTextArgNew(e)
            }, a = t.HasCountSkill ? {
                CurrentEffectCount: t.CurEffectCount,
                TotalEffectCount: t.MaxEffectCount
            } : void 0, {
                Desc: t.HasCountSkill ? i.CountSkillDescription : i.CardEffectDescription,
                Params: t.HasCountSkill ? i.CountSkillDescriptionParams : i.CardEffectDescriptionParams,
                FieldData: {
                    InData: e
                },
                EffectCountData: a
            }
    }
    $4m(t) {
        var i;
        if (t.HasCountSkill) return i = ConfigManager_1.ConfigManager.PhantomArenaConfig
            .GetPhantomBattleCardConfig(t.ConfigId), t = {
                CurrentEffectCount: t.CurEffectCount,
                TotalEffectCount: t.MaxEffectCount
            }, {
                Desc: i.CountSkillDescription,
                Params: i.CountSkillDescriptionParams,
                EffectCountData: t
            }
    }
    tYm(t) {
        if (t.IsCopy) return {
            RemainRound: 1
        }
    }
    gjm(t) {
        var i = this.F4m(t),
            e = this.ikm(t),
            a = this.N4m(t),
            s = this.V4m(t),
            r = this.j4m(t),
            h = this.$4m(t),
            o = this.tYm(t),
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t.ConfigId),
            e = {
                Name: t.Name,
                AttributeData: e,
                CardDescriptionData: a,
                FactorDataList: i,
                DurationData: s,
                ActiveSkillData: r,
                PassiveSkillData: h,
                RemainRoundData: o
            };
        this.DetailItem.Refresh(e), this.EntryDescLayoutItem.RefreshByCardConfig(t)
    }
    Cjm(t) {
        var i = this.j4m(t),
            e = this.H4m(t),
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t.ConfigId),
            i = {
                Name: t.Name,
                ActiveSkillData: i,
                PassiveSkillData: e
            };
        this.DetailItem.Refresh(i), this.EntryDescLayoutItem.RefreshByCardConfig(t)
    }
    NKm(t) {
        t && (this.TempWorldPos.FromUeVector(t.D_K2_GetComponentLocation()), this.ItemWorldTrans
            .FromUeTransform(this.ParentUiItem.K2_GetComponentToWorld()), this.ItemWorldTrans
            .InverseTransformPosition(this.TempWorldPos, this.TempWorldPos), this.GetOriginalItem()
            ?.SetUIRelativeLocation(this.TempWorldPos.ToUeVectorOld()))
    }
    VKm(t) {
        this.ShowType = t.ShowType, 0 === t.PositionType ? (this.GetItem(0)
            .SetHierarchyIndex(0), this.SetPivotAndResetOffset(0, 1)) : 1 === t.PositionType ? (this
            .GetItem(1)
            .SetHierarchyIndex(0), this.SetPivotAndResetOffset(1, 1)) : 2 === t.PositionType ? (this
            .GetItem(0)
            .SetHierarchyIndex(0), this.SetPivotAndResetOffset(0, 0)) : (this.GetItem(1)
            .SetHierarchyIndex(0), this.SetPivotAndResetOffset(1, 0))
    }
    R6f() {
        this.FBd(), this.TimerHandle = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.Bgf()
        }, 100)
    }
    FBd() {
        this.TimerHandle && (TimerSystem_1.GameplayTimerSystem.Remove(this.TimerHandle), this.TimerHandle =
            void 0)
    }
    jt_() {
        this.FBd(), this.SetActive(!0), this.Sequence.StopPrevSequence(!1, !0), this.Sequence.PlaySequence(
            "Start")
    }
    dbu() {
        this.FBd(), this.Sequence.StopPrevSequence(!1, !0), this.Sequence.PlaySequence("Close"), this.ShowType =
            0
    }
    Bgf() {
        this.RootItem ? LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0, !0)
            .enterComponentStack.Contains(this.RootItem) || this.dbu() : this.FBd()
    }
    RefreshByCardData(t) {
        t.IsField ? this.Cjm(t) : this.gjm(t)
    }
    SetTipsPositionByAttachItem(t) {
        this.GetOriginalItem()
            ?.SetUIParent(t.AttachItem), this.VKm(t)
    }
    SetTipsPositionByTriggerItem(t) {
        this.VKm(t), this.NKm(t.TriggerItem)
    }
    SetTipsActive(t) {
        var i = 2 === t || 3 === t;
        this.IsInActive !== i && (this.IsInActive = i, i = this.ShowTipsType, this.ShowTipsType = t, this
            .IsInActive ? this.jt_() : 2 === i ? this.dbu() : 3 === i && this.R6f())
    }
    SetPivotAndResetOffset(t, i) {
        this.GetOriginalItem()
            ?.SetPivot(new UE.Vector2D(t, i)), this.GetOriginalItem()
            ?.SetAnchorOffset(new UE.Vector2D(0, 0))
    }
    MLt() {
        this.MaskButton.SetActive(!0)
    }
    TLt() {
        this.MaskButton.SetActive(!1)
    }
    SetMaskAttach(t) {
        this.MaskAttach = t
    }
    ShowEntry() {
        this.IsEntryShow || (this.IsEntryShow = !0, this.RefreshEntryShowState())
    }
    HideEntry() {
        this.IsEntryShow && (this.IsEntryShow = !1, this.RefreshEntryShowState())
    }
    RefreshEntryShowState() {
        this.GetItem(1)
            .SetUIActive(this.IsEntryShow)
    }
    SetBtnMaskCallback(t) {
        this.BtnBottomCb = t, this.GetButton(6)
            ?.RootUIComp.SetUIActive(!0)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var i;
        if (t && !(t.length <= 0)) return "CardEffect" === (i = t[0]) || "CardAttr" === i || "Task" === i ? this
            .DetailItem?.GetGuideUiItemAndUiItemForShowEx(t) : "CardFullInfo" === i && (t = this.GetItem(
            0)) ? [t, t] : void 0
    }
}
exports.PhantomArenaBattleDetailsTips = PhantomArenaBattleDetailsTips;
//# sourceMappingURL=PhantomArenaBattleDetailsTips.js.map
