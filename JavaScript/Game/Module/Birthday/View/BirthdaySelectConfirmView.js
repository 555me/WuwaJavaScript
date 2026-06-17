"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BirthdaySelectConfirmView = void 0;
const UE = require("ue"),
    BirthDayByYear_1 = require("../../../../Core/Define/ConfigQuery/BirthDayByYear"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    RoleInfoById_1 = require("../../../../Core/Define/ConfigQuery/RoleInfoById"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class BirthdaySelectConfirmView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.QI1 = void 0, this.AQ1 = !1, this.KI1 = () => {
            this.AQ1 || (this.CloseMe(), this.AQ1 = !0)
        }, this.WI1 = () => {
            this.AQ1 || (this.gL1(), UiManager_1.UiManager.CloseAndOpenView(this.Info.Name,
                "BirthdayLetterView", this.QI1, () => {
                    UiManager_1.UiManager.CloseView("BirthdayRoleSelectView")
                }), this.AQ1 = !0)
        }
    }
    GetExtraResourceId(e) {
        return e ? ModelManager_1.ModelManager.BirthdayModel.GetSelectConfirmViewResource(e.Year) : ""
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIText],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.KI1],
            [2, this.WI1]
        ]
    }
    OnBeforeShow() {
        this.QI1 = this.OpenParam;
        var e = this.QI1.RoleId;
        let i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)
            ?.GetRoleSkinId();
        i = i || RoleInfoById_1.configRoleInfoById.GetConfig(e)
            .SkinId;
        var r = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i)
            ?.FormationRoleCard,
            r = (r && this.SetTextureByPath(r, this.GetTexture(0)), ModelManager_1.ModelManager.BirthdayModel
                .GetBirthdayDate(this.QI1.Year)),
            r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "BirthdayConfirmText", this.QI1.Year, r
                .getMonth() + 1, r.getDate()), MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                RoleInfoById_1.configRoleInfoById.GetConfig(e)
                .Name));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "BirthdaySelected_GO", r)
    }
    gL1() {
        var e = this.QI1.RoleId,
            i = new LogReportDefine_1.BirthdaySelectRoleEvent,
            e = (i.i_role_id = e, ModelManager_1.ModelManager.BirthdayModel.IsRoleSelected(e)),
            e = (i.b_if_selected_role = e, ModelManager_1.ModelManager.BirthdayModel.GetBirthdayCount()),
            e = (i.i_birthday_count = e + 1, i.i_trigger_type = 1, BirthDayByYear_1.configBirthDayByYear
                .GetConfig(this.QI1.Year));
        i.bird_round_id = e.Id, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i)
    }
}
exports.BirthdaySelectConfirmView = BirthdaySelectConfirmView;
//# sourceMappingURL=BirthdaySelectConfirmView.js.map
