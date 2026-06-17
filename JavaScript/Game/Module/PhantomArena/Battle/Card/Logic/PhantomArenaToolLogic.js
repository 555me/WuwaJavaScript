"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaToolLogic = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine"),
    PhantomArenaCardLogic_1 = require("./PhantomArenaCardLogic");
class PhantomArenaToolLogic extends PhantomArenaCardLogic_1.PhantomArenaCardLogic {
    CheckFunctionalSettingCondition(t) {
        return [!1, "PhantomBattle_1180"]
    }
    CheckMonsterSettingCondition(t) {
        if (this.Card.Data.Index === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX) {
            if (t) return [!1, ""];
            if (ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetBattleStatusValue(Protocol_1.Aki
                    .Protocol.qC1.Proto_PhantomBattleCostPoint) - this.Card.Data.UseCost < 0) return [!1,
                "PhantomBattle_1051"
            ]
        }
        return this.Card.Data.CanUse && (!t || ModelManager_1.ModelManager.PhantomArenaBattleModel
                .CanSetSlotIndex(t.Data.Index)) && ModelManager_1.ModelManager.PhantomArenaBattleModel
            .CanSetSlotIndex(this.Card.Data.Index) ? [!0, ""] : [!1, ""]
    }
    OnCheckRecycleSettingConditionFromHead() {
        return [!0, ""]
    }
    OnCheckRecycleSettingConditionFromFunctional() {
        return [!0, ""]
    }
    OnBeforeStart() {
        var t = this.Card.GetComponent(12);
        t && (t.SkillBtnClick = this.SkillBtnClick)
    }
    GetComponentsDataList() {
        var t = [];
        return this.Card.Data.HasClickActiveSkill && t.push([12, "UiItem_ActiveSkill", this.Card
            .GetPhantomArenaCardSpineRootItem()
        ]), this.Card.Data.HasCountSkill && t.push([13, "UiItem_CardCount", this.Card
            .GetPhantomArenaCardSpineRootItem()
        ]), t
    }
    OnRefresh() {
        var t = this.Card.Data.Index !== PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX,
            e = {
                SkillCd: this.Card.Data.SkillCd,
                InSelect: !1,
                InFight: t
            },
            e = (this.Card.GetComponent(12)
                ?.Refresh(e), {
                    EffectCount: this.Card.Data.CurEffectCount,
                    EffectCountMax: this.Card.Data.MaxEffectCount,
                    InFight: t
                });
        this.Card.GetComponent(13)
            ?.Refresh(e)
    }
    OnSetSelectedState(t) {
        t = {
            SkillCd: this.Card.Data.SkillCd,
            InSelect: t && !this.Card.Data.IsNpcCard,
            InFight: this.Card.Data.Index !== PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX
        };
        this.Card.GetComponent(12)
            ?.Refresh(t)
    }
    async OnRefreshEffect(t) {
        t = {
            EffectCount: t,
            EffectCountMax: this.Card.Data.MaxEffectCount,
            InFight: !0
        };
        await this.Card.GetComponent(13)
            ?.RefreshEffect(t)
    }
}
exports.PhantomArenaToolLogic = PhantomArenaToolLogic;
//# sourceMappingURL=PhantomArenaToolLogic.js.map
