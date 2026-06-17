"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
BulletUtil_1 = require("../NewWorld/Bullet/BulletUtil");
BaseSkillComponent_1 = require("../NewWorld/Character/Common/Component/Skill/BaseSkillComponent");
class TsAnimNotifyBulletPattern extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.弹幕数据 = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, t)
    {

        e = e.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        const r = e.GetEntityNoBlueprint();
        if (!r?.Valid) return !1;
        if (!this.弹幕数据) return !1;
        const s = r.GetComponent(225)?.CreateAnimNotifyContent(t.GetName(); this.exportIndex);
        e = r.GetComponent(44);
        if (!e?.Valid) return !1;
        t = e.GetCurrentMontageCorrespondingSkillId();
        const o = 0 !== t ? t : e.GetSkillIdWithGroupId(BaseSkillComponent_1.SKILL_GROUP_MAIN);
        i = this.弹幕数据.ToAssetPathName();
        return ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.KuroBulletPatternDataAsset; e =>
        {

            e?.IsValid() && BulletUtil_1.BulletUtil.SpawnPatternFromAN(r, e, o, s, i)
        }), !0
    }
    GetNotifyName()
    {

        return "子弹弹幕"
    }
}
exports.default = TsAnimNotifyBulletPattern;
//# sourceMappingURL=TsAnimNotifyBulletPattern.js.map
