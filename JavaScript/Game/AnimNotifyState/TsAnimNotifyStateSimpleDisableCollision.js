"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ModelManager_1 = require("../Manager/ModelManager"),
    collisionDisableHandleMap = new Map;
class TsAnimNotifyStateSimpleDisableCollision extends UE.KuroAnimNotifyState {
    Constructor() {}
    GetActorComponent(e) {
        return e.CharacterActorComponent || e.SimpleNpcActorComponent
    }
    K2_NotifyBegin(a, i, e) {
        var o = a.GetOwner();
        if (o instanceof TsBaseCharacter_1.default) {
            var r = this.GetActorComponent(o);
            if (!r?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "禁用Actor碰撞ANS开始", [
                "蒙太奇路径", UE.KismetSystemLibrary.GetPathName(i)
            ], ["蓝图名称", o?.GetName()], ["实体ID", o?.GetEntityIdNoBlueprint() ?? ""]), !0;
            let e = collisionDisableHandleMap.get(a);
            if (e || (e = new Map, collisionDisableHandleMap.set(a, e)), e.has(this)) return !1;
            i = r.DisableCollision("TsAnimNotifyStateSimpleDisableCollision.K2_NotifyBegin");
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "创建碰撞禁用HandleMap", ["MeshComp", a.GetName()], [
                "owner", o.GetName()
            ], ["handle", i]), e.set(this, i)
        }
        return !0
    }
    K2_NotifyEnd(e, a) {
        var i = e.GetOwner();
        if (i instanceof TsBaseCharacter_1.default) {
            var o = collisionDisableHandleMap.get(e);
            if (o) {
                var r = o.get(this);
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "创建碰撞禁用HandleMap NotifyEnd3", [
                        "handle", r
                    ]), !r) return !0;
                ModelManager_1.ModelManager.CharacterModel.GetHandle(i.EntityId)
                    ?.Valid && this.GetActorComponent(i)
                    ?.EnableCollision(r), o.delete(this), o.size || collisionDisableHandleMap.delete(e)
            }
        }
        return !0
    }
    GetNotifyName() {
        return "禁用Actor碰撞"
    }
}
exports.default = TsAnimNotifyStateSimpleDisableCollision;
//# sourceMappingURL=TsAnimNotifyStateSimpleDisableCollision.js.map
