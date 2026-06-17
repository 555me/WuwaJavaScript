"use strict";
var __decorate = this && this.__decorate || function (e, t, o, n) {
    var i, r = arguments.length,
        s = r < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, n);
    else
        for (var a = e.length - 1; 0 <= a; a--)(i = e[a]) && (s = (r < 3 ? i(s) : 3 < r ? i(t, o, s) : i(t, o)) ||
            s);
    return 3 < r && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiWeaponBreachDaComponent = void 0;
const ModelUtil_1 = require("../../../../../Core/Utils/ModelUtil"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiWeaponBreachDaComponent = class UiWeaponBreachDaComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.ywr = void 0, this.n$t = void 0, this.UBr = void 0, this.KY = () => {
            var e = this.UBr?.WeaponData?.GetBreachLevel() ?? 0,
                t = this.UBr?.WeaponData?.GetRoleId() ?? 0;
            this.RefreshWeaponBreachDa(e, t)
        }
    }
    OnInit() {
        this.ywr = this.Owner.CheckGetComponent(0), this.n$t = this.Owner.CheckGetComponent(1), this.UBr = this
            .Owner.CheckGetComponent(26)
    }
    OnStart() {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete, this
            .KY)
    }
    OnEnd() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete,
            this.KY)
    }
    RefreshWeaponBreachDa(o, e) {
        ModelManager_1.ModelManager.WeaponModel.BlueprintWeaponBreachLevel = o, ModelManager_1.ModelManager
            .WeaponModel.BlueprintWeaponEquippedRoleId = e;
        const n = this.ywr.ModelConfigId;
        e = ModelUtil_1.ModelUtil.GetModelConfig(n)
            ?.DA?.AssetPathName.toString();
        if (e && !StringUtils_1.StringUtils.IsBlank(e)) {
            const i = ControllerHolder_1.ControllerHolder.WeaponController;
            Promise.all([i.LoadCharacterRenderingFunctionLibraryAsync(), i.LoadWeaponLevelMaterialDataAsync(e)])
                .then(([, e]) => {
                    var t;
                    e && n === this.ywr.ModelConfigId && (t = this.n$t?.MainMeshComponent) && i
                        .ApplyWeaponLevelMaterial(t, e, o)
                })
        }
    }
};
UiWeaponBreachDaComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(27)],
    UiWeaponBreachDaComponent), exports.UiWeaponBreachDaComponent = UiWeaponBreachDaComponent;
//# sourceMappingURL=UiWeaponBreachDaComponent.js.map
