"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DetectStateSphere = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class DetectStateSphere {
    constructor(e) {
        this.SphereElement = e, this.Offset = Vector_1.Vector.Create(), this.CurrentPosition = Vector_1.Vector
            .Create(), this.LastFramePosition = Vector_1.Vector.Create()
    }
}
exports.DetectStateSphere = DetectStateSphere;
const detectStateMap = new Map;
class TsAnimNotifyStateDetectSphere extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.Radius = 0, this.OffsetX = 10, this.OffsetY = 0, this.OffsetZ = 0, this
            .ObjectTypes = void 0, this.TagOnHit = void 0, this.SendGamePlayEvent = !0, this.DebugDraw = !1
    }
    Constructor() {}
    K2_NotifyBegin(t, e, r) {
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default && t.CharacterActorComponent) {
            var i = t.GetEntityIdNoBlueprint();
            let e = detectStateMap.get(i);
            e || (e = new DetectStateSphere(new UE.TraceSphereElement), detectStateMap.set(i, e)), e
                .LastFramePosition.FromUeVector(t.CharacterActorComponent.ActorLocationProxy), e.SphereElement
                .WorldContextObject = t.GetWorld(), e.SphereElement.SetObjectTypesQuery((0, puerts_1.$ref)(this
                    .ObjectTypes)), e.SphereElement.Radius = this.Radius, e.SphereElement.bIsSingle = !0, this
                .DebugDraw && (e.SphereElement.SetDrawDebugTrace(2), e.SphereElement.DrawTime = 1), e.Offset
                .Set(this.OffsetX, this.OffsetY, this.OffsetZ)
        }
        return !0
    }
    K2_NotifyTick(e, t, r) {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default && e.CharacterActorComponent) {
            var i = detectStateMap.get(e.GetEntityIdNoBlueprint()),
                e = e.CharacterActorComponent;
            if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 20, "获取不到状态", ["Owner", e
                .Owner?.GetName()
            ], ["蒙太奇路径", UE.KismetSystemLibrary.GetPathName(t)]), !1;
            if (i.SphereElement.SetStartLocation(i.LastFramePosition.X, i.LastFramePosition.Y, i
                    .LastFramePosition.Z), MathUtils_1.MathUtils.TransformPosition(e.ActorLocationProxy, e
                    .ActorRotationProxy, e.ActorScaleProxy, i.Offset, i.CurrentPosition), i.SphereElement
                .SetEndLocation(i.CurrentPosition.X, i.CurrentPosition.Y, i.CurrentPosition.Z), i
                .LastFramePosition.FromUeVector(i.CurrentPosition), TraceElementCommon_1.TraceElementCommon
                .SphereTrace(i.SphereElement, "ANS_DetectSphere"))
                if (this.SendGamePlayEvent) {
                    i = e.Entity.GetComponent(19);
                    if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 20,
                        "使用DetectSphereANS的角色没有AbilityComponent", ["Owner", e.Owner?.GetName()], [
                            "蒙太奇路径", UE.KismetSystemLibrary.GetPathName(t)
                        ]), !1;
                    i.SendGameplayEventToActor(this.TagOnHit)
                } else {
                    i = e.Entity.GetComponent(221);
                    if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 20,
                        "使用DetectSphereANS的角色没有BaseTagComponent", ["Owner", e.Owner?.GetName()], [
                            "蒙太奇路径", UE.KismetSystemLibrary.GetPathName(t)
                        ]), !1;
                    i.AddTag(this.TagOnHit?.TagId)
                }
        }
        return !0
    }
    K2_NotifyEnd(e, t) {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default && e.CharacterActorComponent) {
            var r = e.GetEntityIdNoBlueprint(),
                i = detectStateMap.get(r),
                e = e.CharacterActorComponent;
            if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 20, "获取不到状态", ["Owner", e
                .Owner?.GetName()
            ], ["蒙太奇路径", UE.KismetSystemLibrary.GetPathName(t)]), !1;
            if (i.SphereElement.Dispose(), detectStateMap.delete(r), e && !this.SendGamePlayEvent) {
                i = e.Entity.GetComponent(221);
                if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 20,
                    "使用DetectSphereANS的角色没有BaseTagComponent", ["Owner", e.Owner?.GetName()], ["蒙太奇路径",
                        UE.KismetSystemLibrary.GetPathName(t)
                    ]), !1;
                i.RemoveTag(this.TagOnHit?.TagId)
            }
        }
        return !0
    }
    GetNotifyName() {
        return "球形检测碰撞"
    }
}
exports.default = TsAnimNotifyStateDetectSphere;
//# sourceMappingURL=TsAnimNotifyStateDetectSphere.js.map
