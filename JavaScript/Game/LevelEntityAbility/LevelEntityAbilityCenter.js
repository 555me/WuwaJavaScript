"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEntityAbilityCenter = void 0;
const Log_1 = require("../../Core/Common/Log");
GameplayTagUtils_1 = require("../../Core/Utils/GameplayTagUtils");
PlayerElementalCoreDrawAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalCore/Ability/PlayerElementalCoreDrawAbility");
PlayerElementalCoreEffectAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalCore/Ability/PlayerElementalCoreEffectAbility");
PlayerElementalCoreHoldAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalCore/Ability/PlayerElementalCoreHoldAbility");
PlayerElementalCoreMatchAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalCore/Ability/PlayerElementalCoreMatchAbility");
PlayerElementalCoreMismatchAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalCore/Ability/PlayerElementalCoreMismatchAbility");
PlayerElementalCoreResetAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalCore/Ability/PlayerElementalCoreResetAbility");
PlayerElementalCoreReturnAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalCore/Ability/PlayerElementalCoreReturnAbility");
PlayerElementalDetectableAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalField/Ability/PlayerElementalDetectableAbility");
PlayerElementalFieldAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalField/Ability/PlayerElementalFieldAbility");
PlayerElementalFieldBlockAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalField/Ability/PlayerElementalFieldBlockAbility");
PlayerElementalFieldEffectAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalField/Ability/PlayerElementalFieldEffectAbility");
PlayerElementalFieldRenderMaskAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalField/Ability/PlayerElementalFieldRenderMaskAbility");
PlayerElementalFieldToggleAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalField/Ability/PlayerElementalFieldToggleAbility");
PlayerElementalReactionAbility_1 = require("../LevelGamePlay/ElementalCasket/ElementalField/Ability/PlayerElementalReactionAbility");
PathEffectAbility_1 = require("../LevelGamePlay/PathEffect/PathEffectAbility");
JellyfishBarrierRippleAbility_1 = require("../NewWorld/Character/Common/Component/Abilities/Follow/Jellyfish/JellyfishBarrierRippleAbility");
JellyfishChangeVisionBtnViewAbility_1 = require("../NewWorld/Character/Common/Component/Abilities/Follow/Jellyfish/JellyfishChangeVisionBtnViewAbility");
JellyfishLightEmittingAbility_1 = require("../NewWorld/Character/Common/Component/Abilities/Follow/Jellyfish/JellyfishLightEmittingAbility");
JellyfishSenseDistanceBackAbility_1 = require("../NewWorld/Character/Common/Component/Abilities/Follow/Jellyfish/JellyfishSenseDistanceBackAbility");
PlayerConditionalPerceptionAbility_1 = require("../NewWorld/Player/Ability/PlayerConditionalPerceptionAbility");
PlayerSceneInteractPointViewAbility_1 = require("../NewWorld/Player/Ability/PlayerSceneInteractPointViewAbility");
PlayerSceneInteractTagAbility_1 = require("../NewWorld/Player/Ability/PlayerSceneInteractTagAbility");
PlayerSearchSceneInteractPointAbility_1 = require("../NewWorld/Player/Ability/PlayerSearchSceneInteractPointAbility");
SmartObjectAiAlertNotifyAbility_1 = require("../NewWorld/SceneItem/Common/Component/AiAlert/SmartObjectAiAlertNotifyAbility");
class LevelEntityAbilityCenter
{
    static Init()
    {
        this.Ady()
    }
    static Clear()
    {
        this.Udy.clear();
        this.xdy.clear()
    }
    static Ady()
    {
        var e = LevelEntityAbilityCenter.pUr;
        e(0, PlayerElementalFieldAbility_1.PlayerElementalFieldAbility,
        {
            NeedTickActivate: !0
        }), e(1, PlayerElementalFieldEffectAbility_1.PlayerElementalFieldEffectAbility,
        {
            NeedTickActivate: !0
        }), e(2, PlayerElementalFieldToggleAbility_1.PlayerElementalFieldToggleAbility,
        {
            NeedTickActivate: !0
        }), e(3, PlayerElementalDetectableAbility_1.PlayerElementalDetectableAbility,
        {
            NeedTickActivate: !0
        }), e(4, PlayerElementalReactionAbility_1.PlayerElementalReactionAbility,
        {
            NeedTickActivate: !0
        }), e(5, PlayerElementalFieldBlockAbility_1.PlayerElementalFieldBlockAbility), e(6, PlayerElementalFieldRenderMaskAbility_1.PlayerElementalFieldRenderMaskAbility,
        {
            NeedTickActivate: !0
        }), e(7, PlayerElementalCoreDrawAbility_1.PlayerElementalCoreDrawAbility,
        {
            NeedTickActivate: !0,
            TickPhase: 1
        }), e(8, PlayerElementalCoreHoldAbility_1.PlayerElementalCoreHoldAbility,
        {
            NeedTickActivate: !0,
            TickPhase: 1
        }), e(9, PlayerElementalCoreReturnAbility_1.PlayerElementalCoreReturnAbility,
        {
            NeedTickActivate: !0,
            TickPhase: 1
        }), e(10, PlayerElementalCoreResetAbility_1.PlayerElementalCoreResetAbility,
        {
            NeedTickActivate: !0,
            TickPhase: 1
        }), e(11, PlayerElementalCoreMatchAbility_1.PlayerElementalCoreMatchAbility,
        {
            NeedTickActivate: !0,
            TickPhase: 1
        }), e(12, PlayerElementalCoreMismatchAbility_1.PlayerElementalCoreMismatchAbility,
        {
            NeedTickActivate: !0,
            TickPhase: 1
        }), e(13, PlayerElementalCoreEffectAbility_1.PlayerElementalCoreEffectAbility,
        {
            NeedTickActivate: !0,
            TickPhase: 1
        }), e(14, PlayerSearchSceneInteractPointAbility_1.PlayerSearchSceneInteractPointAbility,
        {
            NeedTickActivate: !0
        }), e(15, PlayerSceneInteractPointViewAbility_1.PlayerSceneInteractPointViewAbility,
        {
            NeedTickActivate: !0
        }), e(16, PlayerSceneInteractTagAbility_1.PlayerSceneInteractTagAbility,
        {
            NeedTickActivate: !0
        }), e(22, PlayerConditionalPerceptionAbility_1.PlayerConditionalPerceptionAbility,
        {
            NeedTickActivate: !0
        }), e(17, JellyfishChangeVisionBtnViewAbility_1.JellyfishChangeVisionBtnViewAbility,
        {
            NeedTickActivate: !0
        }), e(18, JellyfishSenseDistanceBackAbility_1.JellyfishSenseDistanceBackAbility,
        {
            NeedTickActivate: !0
        }), e(19, JellyfishLightEmittingAbility_1.JellyfishLightEmittingAbility), e(20, JellyfishBarrierRippleAbility_1.JellyfishBarrierRippleAbility,
        {
            NeedTickActivate: !0
        }), e(21, PathEffectAbility_1.PathEffectAbility), e(23, SmartObjectAiAlertNotifyAbility_1.SmartObjectAiAlertNotifyAbility,
        {
            NeedTickActivate: !0
        })
    }
    static Bdy(e)
    {
        if (e && 0 !== e.length)
        {
            var l = new Set;
            for (const i of e)
            {
                let e = i;
                for (; void 0 !== e && !l.has(e);) l.add(e);
                e = GameplayTagUtils_1.GameplayTagUtils.GetParentTag(e)
            }
            return Array.from(l)
        }
    }
    static kdy(e, l)
    {
        let i = this.xdy.get(e);
        i || (i = new Set; this.xdy.set(e, i)), i.add(l)
    }
    static CreateAbility(e)
    {
        var l;
        i = this.Udy.get(e);
        if (i) return l = i.Config, new i.Creator(e, l.TickPhase, l.TickOrder, l.NeedTickActivate);
        Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 49, "LevelEntityAbility 未注册，无法创建", ["type", e])
    }
    static GetConfig(e)
    {
        return this.Udy.get(e)?.Config
    }
    static GetAbilitiesByBlockTag(e)
    {
        return this.xdy.get(e)
    }
}(exports.LevelEntityAbilityCenter = LevelEntityAbilityCenter).Udy = new Map;
LevelEntityAbilityCenter.xdy = new Map;
LevelEntityAbilityCenter.pUr = (e, l; i = void 0) =>
{
    if (!LevelEntityAbilityCenter.Udy.has(e))
        if (i)
        {
            var t = LevelEntityAbilityCenter.Bdy(i.BlockedTags);
            if (i.BlockedTags = t, LevelEntityAbilityCenter.Udy.set(e,
                {
                    Creator: l,
                    Config:
                    {
                        TickPhase: i.TickPhase ?? 0,
                        TickOrder: i.TickOrder ?? 100,
                        NeedTickActivate: i.NeedTickActivate ?? !1,
                        Events: i.Events,
                        BlockedTags: i.BlockedTags
                    }
                }), t)
                for (const a of t) LevelEntityAbilityCenter.kdy(a, e)
        }
    else LevelEntityAbilityCenter.Udy.set(e,
    {
        Creator: l,
        Config:
        {
            TickPhase: 0,
            TickOrder: 100,
            NeedTickActivate: !1,
            Events: void 0,
            BlockedTags: void 0
        }
    })
};
//# sourceMappingURL=LevelEntityAbilityCenter.js.map
