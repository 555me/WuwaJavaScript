"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaAreaFunctionalProxy = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine"),
    PhantomArenaSkillInteractFactory_1 = require("../../SkillInteract/PhantomArenaSkillInteractFactory"),
    PhantomArenaAreaProxyBase_1 = require("./PhantomArenaAreaProxyBase");
class PhantomArenaAreaFunctionalProxy extends PhantomArenaAreaProxyBase_1.PhantomArenaAreaProxyBase {
    constructor() {
        super(...arguments), this.AreaItem = void 0, this.AreaType = 1, this.InSkillInteract = !1
    }
    uhu() {
        this.Card && (this.Card.MagicUse(), this.Card = void 0)
    }
    async OnHandleAreaBySetCard() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.BuffEffectData.CardSkillTriggerInfo;
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 10, "卡牌技能触发信息不存在"), !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行卡牌技能", ["卡牌配置id", this.Card.Data
            .ConfigId]);
        t = await PhantomArenaSkillInteractFactory_1.PhantomArenaSkillInteractFactory.GetSkillInteract(t
                .InteractType)
            .Execute(this.ParentArea.ParentArea.ViewProxy, this);
        return 0 === t ? (this.uhu(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshHandCardState), !0) : 1 !== t
    }
    ResetCardProxy() {
        var t;
        this.Card && (this.Card.Data.Index === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX ? (t = this
            .ParentArea.ParentArea.HandArea.GetCardProxy(this.Card.Data.CardId), this.Card.SetCardProxy(
                t)) : (t = this.ParentArea.ParentArea.FunctionalArea.GetCardProxyByIndex(this.Card.Data
            .Index), this.Card.SetCardProxy(t)), this.SetCard(void 0))
    }
    async OnHandleCardSetting(t) {
        return this.SetCardResetPosition(t), !!await ControllerHolder_1.ControllerHolder
            .PhantomArenaBattleController.RequestPhantomBattleCardTargetInfo(t.Data.CardId, t.Data
                .ActiveSkillId, t.Data.Index !== PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX, !1) && (
                await this.SetCard(t), await this.OnHandleAreaBySetCard() ? (this.ParentArea.ParentArea
                    .ViewProxy.GuideManager.FinishCurrentGuide(), !0) : (this.ResetCardProxy(), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.RefreshHandCardState), !1))
    }
    CheckGuideCondition(t) {
        var e;
        return t.Data.Index === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX ? (e = ModelManager_1.ModelManager
                .PhantomArenaBattleModel.OwnData.GetHandIndexByCardId(t.Data.CardId), this.ParentArea.ParentArea
                .ViewProxy.GuideManager.CheckCanExecuteAndShowFailTips("BvbChangeHandCard", e)) : this
            .ParentArea.ParentArea.ViewProxy.GuideManager.CheckCanExecuteAndShowFailTips("BvbChangeBoardCard", t
                .Data.Index)
    }
    CheckSettingCardCondition(t) {
        var [t, e] = t.CardLogic.CheckFunctionalSettingCondition(this.Card);
        return this.SettingFailReason = e, t
    }
    GetCardRootItem() {
        return this.AreaItem.GetCardRootItem()
    }
    CheckCanvasSortOrder() {
        return !!this.Card
    }
    HandleSortOrder() {
        this.Card && (this.Card.OverrideCanvasSortOrder(!0), this.AreaItem.GetCardRootItem()
            .GetRenderCanvas()
            ?.SetSortOrderNew(2), this.Card.PlayStateSequence("PointStart"), this.InSkillInteract = !0)
    }
    CancelSortOrder() {
        this.Card && (this.Card.OverrideCanvasSortOrder(!1), this.AreaItem.GetCardRootItem()
            .GetRenderCanvas()
            ?.SetSortOrderNew(0), this.Card.PlayStateSequence("PointClose"), this.InSkillInteract = !1)
    }
    async StartSkillInteract() {
        await this.AreaItem.SetIncreaseActive(!0)
    }
    CancelSkillInteract() {
        this.AreaItem.SetIncreaseActive(!1), this.Card && (this.Card.Data.Index !== PhantomArenaDefine_1
            .HAND_PHANTOMARENA_INDEX ? this.ParentArea.ParentArea.FunctionalArea.ResetFunctionalToMonster(
                this.Card, this.Card.Data.Index, this.Index) : this.ParentArea.ParentArea
            .ResetFunctionalToHand(this.Card, this.Index))
    }
    GetData() {
        return ModelManager_1.ModelManager.PhantomArenaBattleModel.BuffEffectData.CardSkillTriggerInfo
    }
    FinishSkillInteract() {
        this.AreaItem.SetIncreaseActive(!1), this.DestroyCard(), this.ParentArea.FinishBuffEffect(this.Index)
    }
}
exports.PhantomArenaAreaFunctionalProxy = PhantomArenaAreaFunctionalProxy;
//# sourceMappingURL=PhantomArenaAreaFunctionalProxy.js.map
