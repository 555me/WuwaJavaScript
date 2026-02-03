"use strict";
var __decorate = this && this.__decorate || function(e, t, i, o) {
    var n, r = arguments.length,
        s = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, o);
    else
        for (var a = e.length - 1; 0 <= a; a--)(n = e[a]) && (s = (r < 3 ? n(s) : 3 < r ? n(t, i, s) : n(t, i)) || s);
    return 3 < r && s && Object.defineProperty(t, i, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiMotorStickerComponent = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    LoadAsyncPromise_1 = require("../../../UiComponent/LoadAsyncPromise"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiMotorStickerComponent = class UiMotorStickerComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.uGg = new Map, this.cGg = void 0, this.dGg = void 0
    }
    OnInit() {
        this.cGg = this.Owner.CheckGetComponent(2), this.dGg = this.Owner.CheckGetComponent(5)
    }
    RemoveStickerMaterial(e) {
        var t = this.uGg.get(e);
        void 0 !== t && this.dGg && (this.dGg.RemoveRenderingMaterial(t), this.uGg.delete(e))
    }
    AddStickerMaterial(e) {
        var t, i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e);
        i && ((t = this.cGg.GetLoadedResource(i.MaterialDA)) ? (this.RemoveStickerMaterial(i.PartId), t = this.dGg.AddRenderingMaterialByData(t), this.uGg.set(i.PartId, t)) : this.AddStickerMaterialAsync(e))
    }
    async AddStickerMaterialAsync(e) {
        const t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e);
        t && await new LoadAsyncPromise_1.LoadAsyncPromise(t.MaterialDA, UE.PD_CharacterControllerData_C, 102).Promise.then(e => {
            e && (this.RemoveStickerMaterial(t.PartId), e = this.dGg.AddRenderingMaterialByData(e), this.uGg.set(t.PartId, e))
        })
    }
};
UiMotorStickerComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(36)], UiMotorStickerComponent), exports.UiMotorStickerComponent = UiMotorStickerComponent;
//# sourceMappingURL=UiMotorStickerComponent.js.map