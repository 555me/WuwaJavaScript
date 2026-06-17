"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyFootstepAudio extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.Variant = 0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, s) {
        var t, e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !((e.GetEntityNoBlueprint()
                ?.GetComponent(221))
            ?.HasTag(1654452863) || (t = e.GetEntityNoBlueprint()
                ?.GetComponent(205), e = e.GetEntityNoBlueprint()
                ?.GetComponent(64), !t) || !e || (t.ChangeFootstepVariant(this.Variant), e
                .PostFootstepVoice(), 0))
    }
    GetNotifyName() {
        return "脚步音效"
    }
}
exports.default = TsAnimNotifyFootstepAudio;
//# sourceMappingURL=TsAnimNotifyFootstepAudio.js.map
