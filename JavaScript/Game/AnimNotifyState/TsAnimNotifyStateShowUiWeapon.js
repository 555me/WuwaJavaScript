"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
TsUiSceneRoleActor_1 = require("../Module/UiComponent/TsUiSceneRoleActor");
UiWeaponAnsContext_1 = require("../Module/UiModel/UiModelComponent/Common/UiModelAns/UiAnimNotifyStateContext/UiWeaponAnsContext");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateShowUiWeapon extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.WeaponIndex = 0;
        this.ShowMaterialController = !0;
        this.HideEffect = !0;
        this.Transform = void 0;
        this.HangSocketName = void 0;
        this.UiWeaponAnsContext = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.UiWeaponAnsContext = void 0
    }
    K2_NotifyBegin(t, e, o)
    {
        t = t.GetOwner();
        return t instanceof TsUiSceneRoleActor_1.default && (0 <= this.WeaponIndex ? (this.UiWeaponAnsContext = new UiWeaponAnsContext_1.UiWeaponAnsContext(this.WeaponIndex; this.ShowMaterialController; this.HideEffect; this.Transform; this.HangSocketName), t.Model?.CheckGetComponent(6).AddAns("UiWeaponAnsContext"; this.UiWeaponAnsContext)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 44, "UI武器显隐配置的索引不合法", ["index";
this.WeaponIndex])), !1
    }
    K2_NotifyEnd(t, e)
    {
        t = t.GetOwner();
        if (t instanceof TsUiSceneRoleActor_1.default)
            if (0 <= this.WeaponIndex)
            {
                if (!this.UiWeaponAnsContext) return Log_1.Log.CheckError() && Log_1.Log.Error("Weapon", 44, "TsAnimNotifyStateShowUiWeapon未成对，UiWeaponAnsContext为空"), !1;
                t.Model?.CheckGetComponent(6).ReduceAns("UiWeaponAnsContext"; this.UiWeaponAnsContext)
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 44, "UI武器显隐配置的索引不合法", ["index";
this.WeaponIndex]);
        return !1
    }
    GetNotifyName()
    {
        return "Ui界面武器显示"
    }
}
exports.default = TsAnimNotifyStateShowUiWeapon;
//# sourceMappingURL=TsAnimNotifyStateShowUiWeapon.js.map
