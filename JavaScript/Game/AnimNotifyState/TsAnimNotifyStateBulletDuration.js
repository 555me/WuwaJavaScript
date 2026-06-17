"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    BulletUtil_1 = require("../NewWorld/Bullet/BulletUtil"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyStateBulletDuration extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.BulletIds = void 0, this.LocationOffsets = void 0, this.RotatorOffsets =
            void 0, this.DestroyEffectImmediately = !1, this.BulletEntityIdsMap = void 0, this.UeTransform =
            void 0, this.ArrayPreviewActor = void 0, this.PreviewActor = void 0
    }
    Constructor() {
        this.BulletEntityIdsMap = void 0, this.UeTransform = void 0, this.ArrayPreviewActor = void 0, this
            .PreviewActor = void 0
    }
    K2_NotifyBegin(s, e, t) {
        this.Initialize();
        const r = s.GetOwner();
        if (r instanceof TsBaseCharacter_1.default || r instanceof TsBaseVehicle_1.default) {
            var o = r.GetEntityNoBlueprint();
            if (o?.Valid) {
                var h = o.GetComponent(226)
                    ?.CreateAnimNotifyContent(e.GetName(), this.exportIndex),
                    e = o.GetComponent(44),
                    a = e ? e.GetCurrentMontageCorrespondingSkillId() : 0,
                    l = this.BulletIds.Num(),
                    n = this.LocationOffsets.Num(),
                    u = [];
                for (let i = 0; i < l; i++) {
                    let e = void 0,
                        t = (n > i && (e = this.LocationOffsets.Get(i)), void 0);
                    n > i && (t = this.RotatorOffsets.Get(i)), u.push(BulletUtil_1.BulletUtil
                        .CreateBulletFromAN(o, this.BulletIds.Get(i), this.UeTransform, a, !1, h, void 0, e,
                            t))
                }
                this.BulletEntityIdsMap.set(s, u)
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Bullet", 57, "No Entity for TsBaseCharacter", [
                "Name", r.GetName()
            ], ["location", r.D_K2_GetActorLocation()])
        }
        const c = this.BulletIds,
            _ = c.Num();
        return _ <= 0 || (2 !== (e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(r.GetWorld())) &&
            4 !== e || ResourceSystem_1.ResourceSystem.LoadTypeAsync("BPL_BulletPreview_C", () => {
                var e = UE.KismetSystemLibrary.GetOuterObject(this),
                    t = UE.KismetSystemLibrary.GetPathName(e),
                    i = (this.ArrayPreviewActor = new Array(_), (0, puerts_1.$ref)(this.PreviewActor));
                for (let e = 0; e < _; e++) UE.BPL_BulletPreview_C.ShowBulletPreview(t, new UE.FName(c
                        .Get(e)), r, s, r.GetWorld(), i), this.PreviewActor = (0, puerts_1.$unref)(i),
                    this.ArrayPreviewActor[e] = this.PreviewActor, this.PreviewActor = void 0
            })), !1
    }
    K2_NotifyEnd(e, t) {
        var i = e.GetOwner();
        if ((i instanceof TsBaseCharacter_1.default || i instanceof TsBaseVehicle_1.default) && (i
                .GetEntityNoBlueprint()
                ?.Valid ? ((this.BulletEntityIdsMap.get(e) ?? [])
                    .forEach(e => {
                        ControllerHolder_1.ControllerHolder.BulletController.DestroyBullet(e, !1, 0, this
                            .DestroyEffectImmediately)
                    }), this.BulletEntityIdsMap.delete(e)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6,
                    "No Entity for TsBaseCharacter", ["Name", i.GetName()], ["location", i
                        .D_K2_GetActorLocation()
                    ])), this.ArrayPreviewActor) {
            for (const s of this.ArrayPreviewActor) s.K2_DestroyActor();
            this.ArrayPreviewActor = void 0
        }
        return !1
    }
    Initialize() {
        this.BulletEntityIdsMap || (this.BulletEntityIdsMap = new Map), this.UeTransform || (this.UeTransform =
            new UE.TransformDouble)
    }
    GetNotifyName() {
        return "创建子弹"
    }
}
exports.default = TsAnimNotifyStateBulletDuration;
//# sourceMappingURL=TsAnimNotifyStateBulletDuration.js.map
