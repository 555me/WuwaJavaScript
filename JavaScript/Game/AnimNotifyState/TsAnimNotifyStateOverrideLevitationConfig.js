"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateOverrideLevitationConfig extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.OverrideConfig = void 0;
        this.OverrideConfigId = 1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, s)
    {
        var i, r;
        return t && this.OverrideConfig && !(this.OverrideConfigId <= 0) && (i = t.GetAnimInstance()) instanceof UE.ABP_MonsterLevitationCommon_C ? ((r = t.GetOwner()) instanceof TsBaseCharacter_1.default && (r.CharacterActorComponent?.Entity?.GetComponent(229))?.TagContainer.UpdateExactTag(4, -670273120, 1); i.SetOverrideLevitationConfig(this.OverrideConfig; this.OverrideConfigId), !0) : this.SetConditionFail(t)
    }
    K2_NotifyEnd(t, e)
    {
        var s;
        return !(!t || this.OverrideConfigId <= 0) && ((s = t.GetOwner()) instanceof TsBaseCharacter_1.default && (s.CharacterActorComponent?.Entity?.GetComponent(229))?.TagContainer.UpdateExactTag(4, -670273120, -1), (s = t.GetAnimInstance()) instanceof UE.ABP_MonsterLevitationCommon_C) && (s.RemoveOverrideLevitationConfig(this.OverrideConfigId), !0)
    }
    GetNotifyName()
    {
        return `覆盖浮空配置 [${this.OverrideConfigId}]`
    }
}
exports.default = TsAnimNotifyStateOverrideLevitationConfig;
//# sourceMappingURL=TsAnimNotifyStateOverrideLevitationConfig.js.map
