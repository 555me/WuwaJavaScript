"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Vector_1 = require("../../../Core/Utils/Math/Vector");
TsAnimNotifyStateBase_1 = require("../../AnimNotifyState/TsAnimNotifyStateBase");
TsBaseCharacter_1 = require("../../Character/TsBaseCharacter");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterUnifiedStateTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
BaseLockOnComponent_1 = require("../../NewWorld/Character/Common/Component/LockOn/BaseLockOnComponent");
ActorUtils_1 = require("../../Utils/ActorUtils");
CameraUtility_1 = require("../CameraUtility");
class CameraNofityStateFocusInput extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MinDistance = -0;
        this.MaxDistance = 1e3;
        this.LockOnPart = "";
        this.生效客户端类型 = 1;
        this.EnterLockDirection = !1;
        this.LockOnMap = new Map;
        this.OldLockStateMap = new Map
    }
    Constructor()
    {
        super.Constructor();
        this.LockOnMap = new Map;
        this.OldLockStateMap = new Map
    }
    K2_NotifyBegin(e, t, r)
    {
        e = e?.GetOwner();
        if (e instanceof TsBaseCharacter_1.default && !this.LockOnMap.has(e.EntityId))
        {
            var a = ActorUtils_1.ActorUtils.GetEntityByActor(e);
            if (CameraUtility_1.CameraUtility.CheckCameraEffectiveClientType(a; this.生效客户端类型))
            {
                var i = e.GetEntityNoBlueprint();
                if (i?.Valid)
                {
                    var s = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                    if (!s) return !1;
                    var i = i.GetComponent(1)?.ActorLocationProxy;
                    o = s.Entity.GetComponent(1)?.ActorLocationProxy;
                    i = Vector_1.Vector.Dist(i, o);
                    if (i < this.MinDistance || i > this.MaxDistance) return !1;
                    o = s?.Entity?.GetComponent(36);
                    o && ((i = new BaseLockOnComponent_1.LockOnInfo).EntityHandle = a; i.SocketName = "None" === this.LockOnPart ? "" : this.LockOnPart; this.LockOnMap.set(e.EntityId, i), o.ForceLookAt(i, !0); this.EnterLockDirection) && (a = s.Entity?.GetComponent(194); this.OldLockStateMap.set(e.EntityId, a?.DirectionState === CharacterUnifiedStateTypes_1.ECharDirectionState.LockDirection), o.EnterLockDirection())
                }
            }
        }
        return !1
    }
    K2_NotifyEnd(e, t)
    {
        var r, a;
        e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !(!(a = this.LockOnMap.get(e.EntityId)) || !e?.IsValid() || !(r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) || ((r = r.Entity?.GetComponent(36)) && (r.ForceLookAt(a, !1); a = this.OldLockStateMap.get(e.EntityId) ?? !1; this.EnterLockDirection) && !a && r.ExitLockDirection(); this.OldLockStateMap.delete(e.EntityId); this.LockOnMap.delete(e.EntityId), 0))
    }
    GetNotifyName()
    {
        return "强制锁定目标"
    }
}
exports.default = CameraNofityStateFocusInput;
//# sourceMappingURL=CameraNofityStateFocusInput.js.map
