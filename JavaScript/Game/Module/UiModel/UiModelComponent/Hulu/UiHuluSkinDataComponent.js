"use strict";
var __decorate = this && this.__decorate || function (e, a, t, i) {
    var n, r = arguments.length,
        o = r < 3 ? a : null === i ? i = Object.getOwnPropertyDescriptor(a, t) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, a, t, i);
    else
        for (var s = e.length - 1; 0 <= s; s--)(n = e[s]) && (o = (r < 3 ? n(o) : 3 < r ? n(a, t, o) : n(a, t)) ||
            o);
    return 3 < r && o && Object.defineProperty(a, t, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiHuluSkinDataComponent = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CharacterUtils_1 = require("../../../../NewWorld/Character/CharacterUtils"),
    EffectUtil_1 = require("../../../../Utils/EffectUtil"),
    CalabashSkinDefine_1 = require("../../../Skin/Tab/Calabash/CalabashSkinDefine"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiHuluSkinDataComponent = class UiHuluSkinDataComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.ModelIdInternal = 0, this.SkinIdInternal = CalabashSkinDefine_1
            .CALABASH_SKIN_DEFAULT_ID
    }
    RefreshCurrentSkinData(e) {
        ModelManager_1.ModelManager.RoleModel.IsMainRole(e) ? this.SetSkinId(e, ModelManager_1.ModelManager
            .CalabashSkinModel.GetCurrentEquipSkinId()) : this.SetSkinId(e, CalabashSkinDefine_1
            .CALABASH_SKIN_DEFAULT_ID)
    }
    SetSkinId(e, a) {
        this.SkinIdInternal = a, this.SkinIdInternal !== CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID ? (a =
            ConfigManager_1.ConfigManager.SkinConfig.GetCalabashSkinConfig(this.SkinIdInternal), this
            .ModelIdInternal = a.ModelId) : (a = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e),
            this.ModelIdInternal = CharacterUtils_1.CharacterUtils.GetHuluModelId(a.PartyId))
    }
    get ModelId() {
        return this.ModelIdInternal
    }
    get TransformId() {
        return this.SkinIdInternal !== CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID ? ConfigManager_1
            .ConfigManager.SkinConfig.GetCalabashSkinConfig(this.SkinIdInternal)
            .TransformId : this.ModelIdInternal
    }
    get EffectPath() {
        return this.SkinIdInternal !== CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID ? ConfigManager_1
            .ConfigManager.SkinConfig.GetCalabashSkinConfig(this.SkinIdInternal)
            .SwitchEffect : EffectUtil_1.EffectUtil.GetEffectPath(CalabashSkinDefine_1
                .CALABASH_SWITCH_EFFECT_ID)
    }
};
UiHuluSkinDataComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(35)],
    UiHuluSkinDataComponent), exports.UiHuluSkinDataComponent = UiHuluSkinDataComponent;
//# sourceMappingURL=UiHuluSkinDataComponent.js.map
