"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaNormalLogic = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine"),
    PhantomArenaCardLogic_1 = require("./PhantomArenaCardLogic");
class PhantomArenaNormalLogic extends PhantomArenaCardLogic_1.PhantomArenaCardLogic {
    CheckFunctionalSettingCondition(t) {
        if (t) return [!1, ""];
        if (this.Card.Data.Index === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX) {
            var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetBattleStatusValue(Protocol_1
                    .Aki.Protocol.qC1.Proto_PhantomBattleCostPoint),
                e = this.Card.Data.HasActiveSkill;
            if (e)
                if (t - ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleSkillConfig(this.Card
                        .Data.ActiveSkillId)
                    .CostConsume < 0) return [!1, "PhantomBattle_1051"]
        }
        return this.Card.Data.CanUse ? this.Card.Data.HasActiveSkill ? [!0, ""] : [!1, "PhantomBattle_1064"] : [
            !1, ""
        ]
    }
    cD1(t) {
        if (this.Card.Data.Index === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX) {
            if (ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.CanEvolveNum <= 0) return [!1,
                "PhantomBattle_1049"
            ];
            t = t.Data.IsOtherCardCanEvolve(this.Card.Data);
            if (!t[0]) return [!1, t[1]]
        }
        return [!0, ""]
    }
    dD1() {
        if (this.Card.Data.Index === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX) {
            if (ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.MonsterCardLength >=
                PhantomArenaDefine_1.LIMIT_BATTLE_CARD_NUM) return [!1, "PhantomBattle_1048"];
            if (this.Card.Data.ConfigCost === PhantomArenaDefine_1.COST_THREE) return [!1, "PhantomBattle_1066"]
        }
        return [!0, ""]
    }
    CheckMonsterSettingCondition(t) {
        if (this.Card.Data.Index === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX && ModelManager_1.ModelManager
            .PhantomArenaBattleModel.OwnData.GetBattleStatusValue(Protocol_1.Aki.Protocol.qC1
                .Proto_PhantomBattleCostPoint) - this.Card.Data.UseCost < 0) return [!1, "PhantomBattle_1051"];
        return this.Card.Data.CanUse ? t ? ModelManager_1.ModelManager.PhantomArenaBattleModel.CanSetSlotIndex(t
                .Data.Index) ? this.cD1(t) : [!1, ""] : ModelManager_1.ModelManager.PhantomArenaBattleModel
            .CanSetSlotIndex(this.Card.Data.Index) ? this.dD1() : [!1, ""] : [!1, ""]
    }
    OnCheckRecycleSettingConditionFromHead() {
        return 0 === this.Card.Data.UseCost ? [!1, "PhantomBattle_1047"] : [!0, ""]
    }
    OnCheckRecycleSettingConditionFromFunctional() {
        return 0 === this.Card.Data.UseCost ? [!1, "PhantomBattle_1047"] : [!0, ""]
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
        var t = {
                SkillCd: this.Card.Data.SkillCd,
                InSelect: !1,
                InFight: this.Card.Data.Index !== PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX
            },
            t = (this.Card.GetComponent(12)
                ?.Refresh(t), {
                    EffectCount: this.Card.Data.CurEffectCount,
                    EffectCountMax: this.Card.Data.MaxEffectCount,
                    InFight: this.Card.Data.Index !== PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX
                });
        this.Card.GetComponent(13)
            ?.Refresh(t)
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
exports.PhantomArenaNormalLogic = PhantomArenaNormalLogic;
//# sourceMappingURL=PhantomArenaNormalLogic.js.map
