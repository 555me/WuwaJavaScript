"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleGenderChangeView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    Global_1 = require("../../../Global"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    LoginDefine_1 = require("../../Login/Data/LoginDefine"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MainRoleController_1 = require("../MainRoleController"),
    MALE_CONFIGID = 1501,
    FEMALE_CONFIGID = 1502;
class RoleGenderChangeView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Ylo = () => {
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("GenderTransferSuccess"), this
                .CloseMe()
        }, this.OnClickCancel = () => {
            this.CloseMe()
        }, this.OnClickConfirm = () => {
            var e;
            Global_1.Global.BaseCharacter?.CharacterActorComponent.Entity.GetComponent(221)
                ?.HasTag(1996802261) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(
                        ConfigManager_1.ConfigManager.TextConfig.GetTextById("CanNotTransferInFight")), this
                    .CloseMe()) : ModelManager_1.ModelManager.RoleModel.HasAnyTrialRole() ? (
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        "Text_CanNotChangeSexWhenTrail_Text"), this.CloseMe()) : ((e =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(240))
                    .FunctionMap.set(2, () => {
                        this.Tkl()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIInteractionGroup]
        ], this.BtnBindInfo = [
            [2, this.OnClickCancel],
            [3, this.OnClickConfirm]
        ]
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId();
        if (e) {
            var n = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e),
                o = ModelManager_1.ModelManager.WorldLevelModel.Sex,
                t = n.ElementId,
                o = o === LoginDefine_1.ELoginSex.Boy ? LoginDefine_1.ELoginSex.Girl : LoginDefine_1.ELoginSex
                .Boy,
                a = ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleByGender(o),
                l = a.length;
            let r = void 0,
                i = void 0;
            for (let e = 0; e < l; e++) {
                var _ = a[e],
                    s = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(_.Id);
                if (t === s.ElementId) {
                    i = _.Id, r = s;
                    break
                }
            }
            r && (o = this.PSg(n, r), this.SetRoleIcon(o.FromPath, this.GetTexture(0), e), this.SetRoleIcon(o
                    .TargetPath, this.GetTexture(1), i), n = ModelManager_1.ModelManager.MainRoleModel
                .CanChangeSex(), this.GetInteractionGroup(7)
                ?.SetInteractable(n), e = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "ChangeSexCd"), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(4), "GenderTransfer", Math
                    .round(e / TimeUtil_1.TimeUtil.Hour)), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(5),
                    "Cancel"), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(6), "Confirm"))
        }
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo)
    }
    Tkl() {
        var e = ModelManager_1.ModelManager.WorldLevelModel.Sex === LoginDefine_1.ELoginSex.Boy ? LoginDefine_1
            .ELoginSex.Girl : LoginDefine_1.ELoginSex.Boy;
        MainRoleController_1.MainRoleController.SendRoleSexChangeRequest(e)
    }
    PSg(e, r) {
        var i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e.Id);
        if (!i) return {
            FromPath: e.RoleHeadIconBig,
            TargetPath: r.RoleHeadIconBig
        };
        var i = i.GetRoleSkinId(),
            i = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(i),
            n = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
            o = ConfigManager_1.ConfigManager.SkinConfig.GetSkinGroupList(i.GetRoleSkinConfig()
                .GroupId);
        if (!o) return {
            FromPath: e.RoleHeadIconBig,
            TargetPath: r.RoleHeadIconBig
        };
        let t = void 0;
        for (const a of o) n ? a.RoleId === MALE_CONFIGID && (t = a.RoleHeadIconBig) : a.RoleId ===
            FEMALE_CONFIGID && (t = a.RoleHeadIconBig);
        return {
            FromPath: i.GetRoleSkinConfig()
                .RoleHeadIconBig,
            TargetPath: t
        }
    }
}
exports.RoleGenderChangeView = RoleGenderChangeView;
//# sourceMappingURL=RoleGenderChangeView.js.map
