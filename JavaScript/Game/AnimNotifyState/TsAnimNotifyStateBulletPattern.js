"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder");
class TsAnimNotifyStateBulletPattern extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.弹幕数据 = void 0, this.PatternId = 0
    }
    Constructor() {
        this.PatternId = 0
    }
    K2_NotifyBegin(e, t, r) {
        e = e.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        const s = e.GetEntityNoBlueprint();
        return !!s?.Valid && !!this.弹幕数据 && (ResourceSystem_1.ResourceSystem.LoadAsync(this.弹幕数据.ToAssetPathName(), UE.KuroBulletPatternDataAsset, e => {
            e?.IsValid() && (this.PatternId = ControllerHolder_1.ControllerHolder.BulletController.SpawnPattern(s, e))
        }), !0)
    }
    K2_NotifyEnd(e, t) {
        return 0 < this.PatternId && (ControllerHolder_1.ControllerHolder.BulletController.DestroyPatternById(this.PatternId), this.PatternId = 0), !0
    }
    GetNotifyName() {
        return "子弹弹幕"
    }
}
exports.default = TsAnimNotifyStateBulletPattern;
//# sourceMappingURL=TsAnimNotifyStateBulletPattern.js.map