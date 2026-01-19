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
        var r = a.GetOwner();
        if (r instanceof TsBaseCharacter_1.default) {
            var t = this.GetActorComponent(r);
            if (!t?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "禁用Actor碰撞ANS开始", ["蒙太奇路径", UE.KismetSystemLibrary.GetPathName(i)], ["蓝图名称", r?.GetName()], ["实体ID", r?.GetEntityIdNoBlueprint() ?? ""]), !0;
            i = t.DisableCollision("TsAnimNotifyStateSimpleDisableCollision.K2_NotifyBegin");
            let e = collisionDisableHandleMap.get(a);
            e || (e = new Map, collisionDisableHandleMap.set(a, e)), e.set(this, i)
        }
        return !0
    }
    K2_NotifyEnd(e, a) {
        var i = e.GetOwner();
        if (i instanceof TsBaseCharacter_1.default) {
            var r = collisionDisableHandleMap.get(e);
            if (r) {
                var t = r.get(this);
                if (!t) return !0;
                ModelManager_1.ModelManager.CharacterModel.GetHandle(i.EntityId)?.Valid && this.GetActorComponent(i)?.EnableCollision(t), r.delete(this), r.size || collisionDisableHandleMap.delete(e)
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