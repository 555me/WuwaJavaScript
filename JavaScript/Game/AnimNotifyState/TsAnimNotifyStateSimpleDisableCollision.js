"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ModelManager_1 = require("../Manager/ModelManager");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
collisionDisableHandleMap = new Map;
class TsAnimNotifyStateSimpleDisableCollision extends TsAnimNotifyStateBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    GetActorComponent(e)
    {
        return e.CharacterActorComponent || e.SimpleNpcActorComponent
    }
    K2_NotifyBegin(a, i, e)
    {
        var t = a.GetOwner();
        if (t instanceof TsBaseCharacter_1.default)
        {
            var o = this.GetActorComponent(t);
            if (!o?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 21, "禁用Actor碰撞ANS开始", ["蒙太奇路径", UE.KismetSystemLibrary.GetPathName(i)], ["蓝图名称", t?.GetName()], ["实体ID", t?.GetEntityIdNoBlueprint() ?? ""]), !0;
            let e = collisionDisableHandleMap.get(a);
            if (e || (e = new Map, collisionDisableHandleMap.set(a, e)), e.has(this)) return !1;
            i = o.DisableCollision("TsAnimNotifyStateSimpleDisableCollision.K2_NotifyBegin");
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "创建碰撞禁用HandleMap", ["MeshComp";
a.GetName()], ["owner";
t.GetName()], ["handle", i]), e.set(this, i)
        }
        return !0
    }
    K2_NotifyEnd(e, a)
    {
        var i = e.GetOwner();
        if (i instanceof TsBaseCharacter_1.default)
        {
            var t = collisionDisableHandleMap.get(e);
            if (t)
            {
                var o = t.get(this);
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "创建碰撞禁用HandleMap NotifyEnd3", ["handle", o]), !o) return !0;
                ModelManager_1.ModelManager.CharacterModel.GetHandle(i.EntityId)?.Valid && this.GetActorComponent(i)?.EnableCollision(o), t.delete(this), t.size || collisionDisableHandleMap.delete(e)
            }
        }
        return !0
    }
    GetNotifyName()
    {
        return "禁用Actor碰撞"
    }
}
exports.default = TsAnimNotifyStateSimpleDisableCollision;
//# sourceMappingURL=TsAnimNotifyStateSimpleDisableCollision.js.map
