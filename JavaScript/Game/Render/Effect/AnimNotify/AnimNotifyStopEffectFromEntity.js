"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const cpp_1 = require("cpp"),
    UE = require("ue"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter");
class AnimNotifyStopEffectFromEntity extends UE.KuroEffectMakerAN {
    constructor() {
        super(...arguments), this.EffectDataAssetRef = void 0, this.Immediately = !1
    }
    Constructor() {}
    K2_Notify(t, e) {
        AnimNotifyStopEffectFromEntity.NotifyStat.Start();
        var t = t.GetOwner();
        let r = 0;
        return t instanceof TsBaseCharacter_1.default && t.CharacterActorComponent?.Entity ? r = t
            .CharacterActorComponent?.Entity.Id : t.IsA(UE.TsEffectActor_C.StaticClass()) ? r = t
            .OwnerEntityId : t.IsA(UE.EffectSystemActor.StaticClass()) && (r = t.GetOwnerEntityId()), 0 !== r &&
            (t = this.EffectDataAssetRef.ToAssetPathName()) && (cpp_1.FEffectSystem.StopEffectFromEntity(r, t,
                this.Immediately), AnimNotifyStopEffectFromEntity.NotifyStat.Stop()), !0
    }
}
AnimNotifyStopEffectFromEntity.NotifyStat = Stats_1.Stat.Create("AnimNotifyStopEffectFromEntity_K2_Notify"), exports
    .default = AnimNotifyStopEffectFromEntity;
//# sourceMappingURL=AnimNotifyStopEffectFromEntity.js.map
