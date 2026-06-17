"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleGainView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballRoleGainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.hJt = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.SpineSkeletonAnimationComponent],
            [1, UE.SpineSkeletonAnimationComponent],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.hJt]
        ]
    }
    async OnBeforeStartAsync() {
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(this.OpenParam.RoleId);
        i ? (await this.SetSpineAssetByPath(i.SpineAtlasPath, i.SpineSkeletonDataPath, this.GetSpine(0)),
            await this.SetSpineAssetByPath(i.SpineAtlasPath, i.SpineSkeletonDataPath, this.GetSpine(1)),
            this.GetSpine(1)
            ?.SetAnimation(0, "Idle_Fight", !0), this.GetSpine(0)
            ?.SetAnimation(0, "Idle_Fight", !0)) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "PinballBattle", 87, "星弹奇游角色配置不存在", ["RoleId", this.OpenParam.RoleId])
    }
    OnStart() {
        var i, e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(this.OpenParam.RoleId);
        e ? (i = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(e.RoleId)) ? (i = MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew(i.Name), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this
                    .GetText(2), "Pinball_Character_unlock", i)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "PinballBattle", 87, "角色表角色配置不存在", ["RoleId", e.RoleId]) : Log_1.Log.CheckError() && Log_1.Log
            .Error("PinballBattle", 87, "星弹奇游角色配置不存在", ["RoleId", this.OpenParam.RoleId])
    }
}
exports.PinballRoleGainView = PinballRoleGainView;
//# sourceMappingURL=PinballRoleGainView.js.map
