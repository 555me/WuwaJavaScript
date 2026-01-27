"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BirthdayModel = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    BirthDayByYear_1 = require("../../../Core/Define/ConfigQuery/BirthDayByYear"),
    RoleBirthdayAll_1 = require("../../../Core/Define/ConfigQuery/RoleBirthdayAll"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    BirthdayController_1 = require("./BirthdayController"),
    DEFAULT_YEAR = 2025,
    TWO_THOUSAND = 2e3;
class BirthdayModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.PI1 = !1, this.ResetYear = 0, this.xI1 = new Map, this.ThisBirthdayYear = 0, this.IsReceiveBirthdayReward = !1
    }
    IsDuringBirthday() {
        if (!this.PI1) return !1;
        var e = new Date(TimeUtil_1.TimeUtil.GetServerTimeStamp()).getFullYear(),
            t = (this.ThisBirthdayYear = e, BirthDayByYear_1.configBirthDayByYear.GetConfig(e).ValidDay + 1);
        let r = 0;
        if (e - 1 >= this.ResetYear) {
            var i = this.GetBirthdayDate(e - 1);
            if (0 <= (r = this.CalculateDayGapBetweenNow(i)) && r <= t) return this.ThisBirthdayYear = e - 1, !0
        }
        i = this.GetBirthdayDate(e);
        return 0 <= (r = this.CalculateDayGapBetweenNow(i)) && r <= t
    }
    GetBirthdayDate(e) {
        var t = ModelManager_1.ModelManager.PersonalModel.GetBirthday(),
            r = Math.floor(t / 100);
        let i = t % 100;
        return e % 4 == 0 && e % 100 != 0 || e % 400 == 0 || 2 === r && 29 === i && (i -= 1), new Date(e, r - 1, i)
    }
    CalculateDayGapBetweenNow(e) {
        return (TimeUtil_1.TimeUtil.GetServerTimeStamp() - e.getTime()) / TimeUtil_1.TimeUtil.InverseMillisecond / 86400
    }
    UpdateBirthdayInfo(e) {
        if (this.PI1 = e.WS1, EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncBirthdayResetState, this.PI1), e.WS1) {
            for (const r of e.fUs) this.xI1.set(r.$S1, r.RUs);
            var t = this.IsDuringBirthday();
            e.QS1 === this.ThisBirthdayYear && (this.IsReceiveBirthdayReward = !0), !this.IsReceiveBirthdayReward && t && BirthdayController_1.BirthdayController.TryOpenBirthdayView()
        }
    }
    GetRoleIdList() {
        var e = [],
            t = Array.from(RoleBirthdayAll_1.configRoleBirthdayAll.GetConfigList() ?? []);
        t.sort((e, t) => {
            var r, i, a = e.RoleId,
                o = t.RoleId,
                n = this.IsRoleSelected(a),
                h = this.IsRoleSelected(o);
            return n || h ? n ? 1 : -1 : (h = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(a), n = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(o), r = !h && 0 !== e.Priority, i = !n && 0 !== t.Priority, r && i ? t.Priority - e.Priority : r || i ? i ? 1 : -1 : h && n ? (t = h.GetFavorData().GetFavorLevel()) !== (e = n.GetFavorData().GetFavorLevel()) ? e - t : (r = h.GetFavorData().GetFavorExp()) !== (i = n.GetFavorData().GetFavorExp()) ? i - r : (e = h.GetRoleCreateTime(), n.GetRoleCreateTime() - e) : h || n ? n ? 1 : -1 : o - a)
        });
        for (const r of t) r && e.push(r.RoleId);
        return e
    }
    ResetBirthday() {
        this.PI1 = !0, EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncBirthdayResetState, this.PI1), this.IsDuringBirthday() && BirthdayController_1.BirthdayController.TryOpenBirthdayView()
    }
    IsRoleSelected(e) {
        for (var [, t] of this.xI1)
            if (e === t) return !0;
        return !1
    }
    GetBirthdayCount() {
        let e = 0;
        for (var [, t] of this.xI1) t && e++;
        return e
    }
    GetSelectedRoleId(e) {
        return this.xI1.get(e)
    }
    GetBirthdayRedDotState() {
        return !!ModelManager_1.ModelManager.FunctionModel.IsOpen(10084) && !this.PI1
    }
    GetBirthdayIsReset() {
        return this.PI1
    }
    SetIsReceiveBirthdayReward(e) {
        this.IsReceiveBirthdayReward = e
    }
    SetSelectedRole(e, t) {
        this.xI1.set(t, e)
    }
    GetLetterViewResource(e) {
        return e === DEFAULT_YEAR ? "" : "UiView_BirthdayLetter" + e % TWO_THOUSAND
    }
    GetRoleSelectViewResource(e) {
        return e === DEFAULT_YEAR ? "" : "UiView_BirthdayRole" + e % TWO_THOUSAND
    }
    GetSelectConfirmViewResource(e) {
        return e === DEFAULT_YEAR ? "" : "UiView_BirthdayConfirm" + e % TWO_THOUSAND
    }
    GetLetterViewBgm(e) {
        return CommonParamById_1.configCommonParamById.GetStringConfig("BirthdayLetterBGM20" + e % TWO_THOUSAND) ?? ""
    }
    GetLetterExitConfirmId(e) {
        return CommonParamById_1.configCommonParamById.GetIntConfig("BirthdayLetterExitConfirmId20" + e % TWO_THOUSAND) ?? 302
    }
    GetPlayTimeOffset() {
        return CommonParamById_1.configCommonParamById.GetFloatConfig("BirthdayTextPlayTimeOffset") ?? 0
    }
}
exports.BirthdayModel = BirthdayModel;
//# sourceMappingURL=BirthdayModel.js.map