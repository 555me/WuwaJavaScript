"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MailBindModel = void 0;
const CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ServerStorageUtil_1 = require("../../ServerStorage/ServerStorageUtil"),
    FeatureRestrictionTemplate_1 = require("../Common/FeatureRestrictionTemplate");
class MailBindModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.nil = !1, this.sil = !1, this.tEt = -0
    }
    UpdateByProtoMailBindInfo(e) {
        this.nil = e.$b_, this.sil = e.Wb_, this.tEt = MathUtils_1.MathUtils.LongToNumber(e.Qb_) / 1e3
    }
    GetIsBind() {
        return this.nil
    }
    GetIsReward() {
        return this.sil
    }
    GetCloseTime() {
        return this.tEt
    }
    GetState() {
        return this.sil ? 2 : this.nil ? 1 : 0
    }
    GetRemainTimeText(e) {
        var t, r = TimeUtil_1.TimeUtil.GetServerTime(),
            e = Math.max(e - r, 1),
            r = this.GetTimeTypeData(e);
        return 0 === r[0] ? ConfigManager_1.ConfigManager.TextConfig.GetTextById("NotEnoughOneHour") : (t =
            MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"), e = TimeUtil_1
            .TimeUtil.GetCountDownDataFormat2(e, r[0], r[1])
            .CountDownText ?? "", StringUtils_1.StringUtils.Format(t, e))
    }
    GetTimeTypeData(e) {
        return e > CommonDefine_1.SECOND_PER_DAY ? [3, 2] : e > CommonDefine_1.SECOND_PER_HOUR ? [2, 2] : [0, 0]
    }
    CheckMailBindRedDot() {
        var e;
        return !this.GetIsReward() && (!!this.GetIsBind() || !(e = this.GetNextShowRedDotTime()) || e <=
            TimeUtil_1.TimeUtil.GetServerTimeStamp())
    }
    CheckGlobalMailBindOpen() {
        return !!ControllerHolder_1.ControllerHolder.KuroSdkController.GetIfGlobalSdk() && !(
            FeatureRestrictionTemplate_1.FeatureRestrictionTemplate.TemplateForPioneerClient.Check() || this
            .GetIsReward() && TimeUtil_1.TimeUtil.GetServerTime() > this.GetCloseTime())
    }
    SetNextShowRedDotTime(e) {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_MailBindNextShowRedDotTime)
            .Set(e)
    }
    GetNextShowRedDotTime() {
        return ServerStorageUtil_1.ServerStorageUtil.OverrideLocalNumberToServerLong(LocalStorageDefine_1
                .ELocalStoragePlayerKey.MailBindNextShowRedDotTime, Protocol_1.Aki.Protocol.Wjg
                .Proto_MailBindNextShowRedDotTime), ModelManager_1.ModelManager.ServerStorageModel.Get(
                Protocol_1.Aki.Protocol.Wjg.Proto_MailBindNextShowRedDotTime)
            .Get()
    }
}
exports.MailBindModel = MailBindModel;
//# sourceMappingURL=MailBindModel.js.map
