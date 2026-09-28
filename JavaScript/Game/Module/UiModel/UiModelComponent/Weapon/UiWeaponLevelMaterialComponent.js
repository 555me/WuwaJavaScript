"use strict";
var __decorate = this && this.__decorate || function (e, t, i, o)
{
    var n;
    r = arguments.length;
    s = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, o);
    else
        for (var l = e.length - 1; 0 <= l; l--)(n = e[l]) && (s = (r < 3 ? n(s) : 3 < r ? n(t, i, s) : n(t, i)) || s);
    return 3 < r && s && Object.defineProperty(t, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiWeaponLevelMaterialComponent = void 0;
const ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
ModelUtil_1 = require("../../../../../Core/Utils/ModelUtil");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiWeaponLevelMaterialComponent = class UiWeaponLevelMaterialComponent extends UiModelComponentBase_1.UiModelComponentBase
{
    constructor()
    {
        super(...arguments);
        this.ywr = void 0;
        this.n$t = void 0;
        this.$Gg = void 0;
        this.rwv = 0;
        this.owv = !1;
        this.TryApply = () =>
        {
            var e, t;
            this.owv && 2 === this.ywr.GetModelLoadState() && (e = this.n$t?.MainMeshComponent) && (ModelManager_1.ModelManager.WeaponModel.SetWeaponBreachLevelForMesh(e; this.rwv); t = this.ywr.ModelConfigId; t = ModelUtil_1.ModelUtil.GetModelConfig(t)?.DA?.AssetPathName?.toString()) && !StringUtils_1.StringUtils.IsBlank(t) && (t = this.$Gg?.GetLoadedResource(t)) && ControllerHolder_1.ControllerHolder.WeaponController.ApplyWeaponLevelMaterial(e, t; this.rwv)
        }
    }
    OnInit()
    {
        this.ywr = this.Owner.CheckGetComponent(0);
        this.n$t = this.Owner.CheckGetComponent(1);
        this.$Gg = this.Owner.CheckGetComponent(2)
    }
    OnStart()
    {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete; this.TryApply), ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_CharacterRenderingFunctionLibrary_C", () =>
        {
            this.owv = !0;
            this.TryApply()
        }, "Ui.WeaponUi")
    }
    OnEnd()
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete; this.TryApply)
    }
    SetBreachLevel(e)
    {
        this.rwv = e
    }
};
UiWeaponLevelMaterialComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(27)], UiWeaponLevelMaterialComponent);
exports.UiWeaponLevelMaterialComponent = UiWeaponLevelMaterialComponent;
//# sourceMappingURL=UiWeaponLevelMaterialComponent.js.map
