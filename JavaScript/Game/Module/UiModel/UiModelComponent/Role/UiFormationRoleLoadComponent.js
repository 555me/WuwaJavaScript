"use strict";
var __decorate = this && this.__decorate || function (e, o, t, a)
{
    var i;
    n = arguments.length;
    r = n < 3 ? o : null === a ? a = Object.getOwnPropertyDescriptor(o, t) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, o, t, a);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (r = (n < 3 ? i(r) : 3 < n ? i(o, t, r) : i(o, t)) || r);
    return 3 < n && r && Object.defineProperty(o, t, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiFormationRoleLoadComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
CharacterNameDefines_1 = require("../../../../NewWorld/Character/Common/CharacterNameDefines");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelLoadComponent_1 = require("../Common/UiModelLoadComponent");
let UiFormationRoleLoadComponent = class UiFormationRoleLoadComponent extends UiModelLoadComponent_1.UiModelLoadComponent
{
    constructor()
    {
        super(...arguments);
        this.pBr = void 0;
        this.VQC = void 0
    }
    OnInit()
    {
        super.OnInit();
        this.pBr = this.Owner.CheckGetComponent(13);
        this.VQC = this.Owner.CheckGetComponent(14)
    }
    OnEnd()
    {
        super.OnEnd()
    }
    LoadModelByRoleDataId(e, o; t = !1, a)
    {
        e === this.pBr.RoleDataId && o === this.pBr?.RoleSkinId ? (this.lxy(), a?.()) : ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e) ? (this.pBr.SetRoleDataId(e, o); this.LoadFinishCallBack = a; this.LoadModel(t)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 110, "LoadModelByRoleDataId 本机 RoleModel 查不到该角色,队友角色应走 LoadModelByRoleConfigId", ["roleDataId", e]), a?.())
    }
    LoadModelByRoleConfigId(e, o; t = !1, a)
    {
        o = 0 < o && !ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(o) ? 0 : o;
        e === this.pBr.RoleConfigId && o === this.pBr?.RoleSkinId ? (this.lxy(), a?.()) : (this.pBr.SetRoleConfigId(e, o); this.LoadFinishCallBack = a; this.LoadModel(t))
    }
    GetAnimClassPath()
    {
        return ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(this.pBr.RoleSkinId).UiTeamABP
    }
    FinishLoad()
    {
        this.lxy(), super.FinishLoad()
    }
    lxy()
    {
        var e = this.UiModelActorComponent?.MainMeshComponent;
        e && (e = this._xy(e)) && e.SetPosition(this.VQC.Position)
    }
    _xy(e)
    {
        var o = e.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE);
        return UE.KuroStaticLibrary.IsObjectClassByName(o, CharacterNameDefines_1.CharacterNameDefines.ABP_TEAM_ROLE_BASE) ? o : (e = e.GetAnimInstance(), UE.KuroStaticLibrary.IsObjectClassByName(e, CharacterNameDefines_1.CharacterNameDefines.ABP_TEAM_ROLE_BASE) ? e : void((o = o ?? e) && Log_1.Log.CheckError() && Log_1.Log.Error("Character", 110, "编队角色动画蓝图不是ABP_TeamRole_Base_C或其子类", ["AnimInstance";
o.GetName()])))
    }
};
UiFormationRoleLoadComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(16)], UiFormationRoleLoadComponent);
exports.UiFormationRoleLoadComponent = UiFormationRoleLoadComponent;
//# sourceMappingURL=UiFormationRoleLoadComponent.js.map
