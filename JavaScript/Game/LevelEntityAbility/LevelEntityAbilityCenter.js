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
PlayerSceneInteractPointViewAbility_1 = require("../NewWorld/Player/Ability/PlayerSceneInteractPointViewAbility");
PlayerSceneInteractTagAbility_1 = require("../NewWorld/Player/Ability/PlayerSceneInteractTagAbility");
PlayerSearchSceneInteractPointAbility_1 = require("../NewWorld/Player/Ability/PlayerSearchSceneInteractPointAbility");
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
        })
    }
    static Bdy(e)
    {
        if (e && 0 !== e.length)
        {
            var l = new Set;
            for (const t of e)
            {
                let e = t;
                for (; void 0 !== e && !l.has(e);) l.add(e);
                e = GameplayTagUtils_1.GameplayTagUtils.GetParentTag(e)
            }
            return Array.from(l)
        }
    }
    static kdy(e, l)
    {
        let t = this.xdy.get(e);
        t || (t = new Set; this.xdy.set(e, t)), t.add(l)
    }
    static CreateAbility(e)
    {
        var l;
        t = this.Udy.get(e);
        if (t) return l = t.Config, new t.Creator(e, l.TickPhase, l.TickOrder, l.NeedTickActivate);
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
LevelEntityAbilityCenter.pUr = (e, l; t = void 0) =>
{
    if (!LevelEntityAbilityCenter.Udy.has(e))
        if (t)
        {
            var i = LevelEntityAbilityCenter.Bdy(t.BlockedTags);
            if (t.BlockedTags = i, LevelEntityAbilityCenter.Udy.set(e,
                {
                    Creator: l,
                    Config:
                    {
                        TickPhase: t.TickPhase ?? 0,
                        TickOrder: t.TickOrder ?? 100,
                        NeedTickActivate: t.NeedTickActivate ?? !1,
                        Events: t.Events,
                        BlockedTags: t.BlockedTags
                    }
                }), i)
                for (const a of i) LevelEntityAbilityCenter.kdy(a, e)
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
