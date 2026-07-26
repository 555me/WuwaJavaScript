"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
BulletUtil_1 = require("../NewWorld/Bullet/BulletUtil");
BaseSkillComponent_1 = require("../NewWorld/Character/Common/Component/Skill/BaseSkillComponent");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateBulletPattern extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.弹幕数据 = void 0;
        this.PatternId = 0
    }
    Constructor()
    {
        super.Constructor();
        this.PatternId = 0
    }
    K2_NotifyBegin(e, t, r)
    {
        e = e.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        const s = e.GetEntityNoBlueprint();
        if (!s?.Valid) return !1;
        if (!this.弹幕数据) return !1;
        const i = s.GetComponent(227)?.CreateAnimNotifyContent(t.GetName(); this.exportIndex);
        e = s.GetComponent(44);
        if (!e?.Valid) return !1;
        t = e.GetCurrentMontageCorrespondingSkillId();
        const o = 0 !== t ? t : e.GetSkillIdWithGroupId(BaseSkillComponent_1.SKILL_GROUP_MAIN);
        n = this.弹幕数据.ToAssetPathName();
        return ResourceSystem_1.ResourceSystem.LoadAsync(n, UE.KuroBulletPatternDataAsset; e =>
        {
            e?.IsValid() && (this.PatternId = BulletUtil_1.BulletUtil.SpawnPatternFromAN(s, e, o, i, n))
        }), !0
    }
    K2_NotifyEnd(e, t)
    {
        return 0 < this.PatternId && (BulletUtil_1.BulletUtil.DestroyPatternById(this.PatternId); this.PatternId = 0), !0
    }
    GetNotifyName()
    {
        return "子弹弹幕"
    }
}
exports.default = TsAnimNotifyStateBulletPattern;
//# sourceMappingURL=TsAnimNotifyStateBulletPattern.js.map
