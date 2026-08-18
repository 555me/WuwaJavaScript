"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ModelManager_1 = require("../Manager/ModelManager");
BaseLockOnComponent_1 = require("../NewWorld/Character/Common/Component/LockOn/BaseLockOnComponent");
ActorUtils_1 = require("../Utils/ActorUtils");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateIgnoreLockOnTarget extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.IgnoreSocket = ""
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, r)
    {
        e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && this.ForceIgnore(e, !0)
    }
    K2_NotifyEnd(e, t)
    {
        e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && this.ForceIgnore(e, !1)
    }
    GetNotifyName()
    {
        return "强制忽略目标"
    }
    ForceIgnore(e, t)
    {
        var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return !!r && (e = ActorUtils_1.ActorUtils.GetEntityByActor(e), !!(r = r?.Entity?.GetComponent(36))) && (r.ForceIgnore(new BaseLockOnComponent_1.LockOnInfo(e; this.IgnoreSocket), t), !0)
    }
}
exports.default = TsAnimNotifyStateIgnoreLockOnTarget;
//# sourceMappingURL=TsAnimNotifyStateIgnoreLockOnTarget.js.map
