"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder");
class TsAnimNotifyBulletPattern extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.弹幕数据 = void 0
    }
    Constructor() {}
    K2_Notify(e, r) {
        e = e.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        const t = e.GetEntityNoBlueprint();
        return !!t?.Valid && !!this.弹幕数据 && (ResourceSystem_1.ResourceSystem.LoadAsync(this.弹幕数据.ToAssetPathName(), UE.KuroBulletPatternDataAsset, e => {
            e?.IsValid() && ControllerHolder_1.ControllerHolder.BulletController.SpawnPattern(t, e)
        }), !0)
    }
    GetNotifyName() {
        return "子弹弹幕"
    }
}
exports.default = TsAnimNotifyBulletPattern;
//# sourceMappingURL=TsAnimNotifyBulletPattern.js.map